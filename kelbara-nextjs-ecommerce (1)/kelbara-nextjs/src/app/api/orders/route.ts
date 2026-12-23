import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface OrderPayload {
  id: string;
  createdAt: string;
  orderType?: string;
  customerEmail?: string;
  address: {
    name: string;
    mobile: string;
    city: string;
    state: string;
    pincode: string;
    line1: string;
  };
  items: Array<{
    name: string;
    shade: { name: string } | string;
    quantity: number;
    price: number;
  }>;
  paymentMethod: string;
  couponCode?: string | null;
  influencerName?: string;
  orderSource?: string;
  subtotal: number;
  totalDiscount: number;
  total: number;
  status?: string;
}

export async function POST(req: Request) {
  let emailSent = false;
  let sheetSaved = false;

  try {
    const order = (await req.json()) as OrderPayload;

    const normalizedItems = (order.items || []).map((it) => ({
      name: it.name,
      shade: typeof it.shade === "string" ? it.shade : it.shade?.name || "Default",
      quantity: it.quantity,
      price: it.price,
    }));

    const isFreePr = order.orderType === "FREE PR GIFT" || order.total === 0;
    const sourceLabel = order.influencerName && order.influencerName !== "Direct"
      ? order.influencerName
      : order.orderSource || "Direct";

    // 1. Save to Google Sheet (Live Excel List + increment coupon UsedCount)
    const webhook = process.env.GOOGLE_SHEET_WEBHOOK_URL;
    if (webhook) {
      try {
        const res = await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "create_order",
            id: order.id,
            createdAt: order.createdAt || new Date().toISOString(),
            orderType: isFreePr ? "FREE PR GIFT" : "STANDARD",
            address: order.address,
            customerEmail: order.customerEmail || "",
            items: normalizedItems,
            paymentMethod: order.paymentMethod,
            couponCode: order.couponCode || "",
            influencerName: sourceLabel,
            orderSource: order.orderSource || "Direct",
            subtotal: order.subtotal,
            totalDiscount: order.totalDiscount,
            total: order.total,
            status: order.status || "Order Placed",
          }),
        });
        sheetSaved = res.ok;
      } catch (sheetErr) {
        console.error("Google Sheet webhook error:", sheetErr);
      }
    }

    // 2. Send SMTP Email via Gmail (nodemailer)
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const ownerEmail = process.env.OWNER_EMAIL || smtpUser;

    if (smtpUser && smtpPass && ownerEmail) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user: smtpUser, pass: smtpPass },
        });

        const itemsHtml = normalizedItems
          .map(
            (it) =>
              `<tr>
                <td style="padding:8px;border:1px solid #EAE6DF;">${it.name}</td>
                <td style="padding:8px;border:1px solid #EAE6DF;">${it.shade}</td>
                <td style="padding:8px;border:1px solid #EAE6DF;text-align:center;">${it.quantity}</td>
                <td style="padding:8px;border:1px solid #EAE6DF;text-align:right;">₹${it.price * it.quantity}</td>
              </tr>`
          )
          .join("");

        const subjectPrefix = isFreePr ? "[FREE PR ORDER - 100% OFF]" : "[NEW ORDER]";
        const htmlBody = `
          <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#111;border:1px solid #EAE6DF;">
            <div style="background:#000;color:#C9A97E;padding:18px 24px;letter-spacing:0.2em;font-size:18px;font-weight:bold;">
              KELBARA — ${isFreePr ? "FREE PR GIFT ORDER" : "NEW ORDER ALERT"}
            </div>
            <div style="padding:20px 24px;font-size:13px;line-height:1.6;">
              <p><strong>Order ID:</strong> ${order.id}</p>
              <p><strong>Order Type:</strong> ${isFreePr ? "FREE PR GIFT (100% OFF)" : "STANDARD"}</p>
              <p><strong>Influencer / Source:</strong> <span style="background:#FAF8F5;padding:2px 8px;border:1px solid #C9A97E;">${sourceLabel}</span></p>
              <p><strong>Coupon Code:</strong> ${order.couponCode || "None"}</p>
              <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
              <hr style="border:none;border-top:1px solid #EAE6DF;margin:16px 0;" />
              <p><strong>Customer:</strong> ${order.address.name} (${order.address.mobile})</p>
              <p><strong>Email:</strong> ${order.customerEmail || "Not provided"}</p>
              <p><strong>Shipping Address:</strong> ${order.address.line1}, ${order.address.city}, ${order.address.state} - ${order.address.pincode}</p>
              <table style="width:100%;border-collapse:collapse;margin-top:14px;font-size:12px;">
                <thead>
                  <tr style="background:#FAF8F5;">
                    <th style="padding:8px;border:1px solid #EAE6DF;text-align:left;">Product</th>
                    <th style="padding:8px;border:1px solid #EAE6DF;text-align:left;">Shade</th>
                    <th style="padding:8px;border:1px solid #EAE6DF;">Qty</th>
                    <th style="padding:8px;border:1px solid #EAE6DF;text-align:right;">Price</th>
                  </tr>
                </thead>
                <tbody>${itemsHtml}</tbody>
              </table>
              <div style="margin-top:16px;text-align:right;">
                <p style="margin:2px 0;">Subtotal: ₹${order.subtotal}</p>
                <p style="margin:2px 0;color:#2E7D32;">Total Discount: -₹${order.totalDiscount}</p>
                <p style="margin:6px 0;font-size:16px;font-weight:bold;">Total Payable: ₹${order.total}</p>
              </div>
            </div>
          </div>
        `;

        // Email to owner
        await transporter.sendMail({
          from: `"KELBARA Orders" <${smtpUser}>`,
          to: ownerEmail,
          subject: `${subjectPrefix} ${order.id} — ${sourceLabel} (₹${order.total})`,
          html: htmlBody,
        });

        // Optional confirmation email to customer
        if (order.customerEmail && order.customerEmail.includes("@")) {
          await transporter.sendMail({
            from: `"KELBARA Beauty" <${smtpUser}>`,
            to: order.customerEmail,
            subject: `Your KELBARA Order ${order.id} is Confirmed!`,
            html: htmlBody,
          });
        }

        emailSent = true;
      } catch (mailErr) {
        console.error("SMTP email error:", mailErr);
      }
    }

    return NextResponse.json({ ok: true, id: order.id, emailSent, sheetSaved });
  } catch (err) {
    console.error("Order API error:", err);
    return NextResponse.json({ ok: false, error: "Order logging failed." }, { status: 500 });
  }
}

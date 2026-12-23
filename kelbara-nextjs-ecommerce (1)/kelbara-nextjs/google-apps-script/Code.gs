/**
 * KELBARA — Google Sheets Orders & Influencer Coupon Backend
 * Setup:
 * 1. Create a new Google Sheet named "KELBARA Orders & Coupons".
 * 2. Go to Extensions -> Apps Script, replace Code.gs with this file, Save.
 * 3. Run setupSheets() once (or it runs automatically on first request).
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL into Vercel Environment Variable: GOOGLE_SHEET_WEBHOOK_URL
 */

function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var orders = ss.getSheetByName("Orders");
  if (!orders) {
    orders = ss.insertSheet("Orders");
    orders.appendRow([
      "Order ID",
      "Date",
      "Order Type",
      "Customer Name",
      "Mobile",
      "Email",
      "City",
      "State",
      "Pincode",
      "Address",
      "Products (Shade x Qty)",
      "Payment Method",
      "Coupon Code",
      "Influencer / Source",
      "Subtotal (₹)",
      "Discount (₹)",
      "Total (₹)",
      "Status"
    ]);
  }

  var coupons = ss.getSheetByName("Coupons");
  if (!coupons) {
    coupons = ss.insertSheet("Coupons");
    coupons.appendRow([
      "Code",
      "Type",
      "Value",
      "MinOrder",
      "Influencer",
      "Active",
      "MaxUses",
      "UsedCount"
    ]);
    // Sample coupons — edit or add rows anytime without touching website code!
    coupons.appendRow(["VANSHIKA100", "percent", 100, 0, "Vanshika", true, 1, 0]);
    coupons.appendRow(["VANSHIKA10", "percent", 10, 299, "Vanshika", true, 999, 0]);
    coupons.appendRow(["KELBARA5", "percent", 5, 0, "Store Offer", true, 9999, 0]);
    coupons.appendRow(["KELBARA10", "percent", 10, 899, "Store Offer", true, 9999, 0]);
    coupons.appendRow(["FIRST100", "flat", 100, 499, "Welcome Offer", true, 9999, 0]);
  }
}

function findCouponRow(sheet, code) {
  var values = sheet.getDataRange().getValues();
  var target = String(code || "").trim().toUpperCase();
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][0]).trim().toUpperCase() === target) {
      return { rowIndex: i + 1, row: values[i] };
    }
  }
  return null;
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  setupSheets();
  var action = (e && e.parameter && e.parameter.action) || "";
  if (action === "validate") {
    var code = String((e.parameter && e.parameter.code) || "").trim().toUpperCase();
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Coupons");
    var found = findCouponRow(sheet, code);
    if (!found) {
      return jsonOut({ valid: false, message: "Invalid coupon code." });
    }
    var r = found.row;
    var active = String(r[5]).toUpperCase() === "TRUE";
    var maxUses = Number(r[6] || 9999);
    var usedCount = Number(r[7] || 0);
    if (!active) {
      return jsonOut({ valid: false, message: "This coupon is no longer active." });
    }
    if (usedCount >= maxUses) {
      return jsonOut({ valid: false, message: "This coupon has already been used." });
    }
    return jsonOut({
      valid: true,
      coupon: {
        code: String(r[0]).trim().toUpperCase(),
        type: String(r[1]).trim().toLowerCase() === "flat" ? "flat" : "percent",
        value: Number(r[2] || 0),
        minOrder: Number(r[3] || 0),
        influencer: String(r[4] || "Direct"),
        maxUses: maxUses,
        usedCount: usedCount
      }
    });
  }
  return jsonOut({ ok: true, service: "KELBARA Orders & Coupons Webhook" });
}

function doPost(e) {
  setupSheets();
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var ordersSheet = ss.getSheetByName("Orders");
    var couponsSheet = ss.getSheetByName("Coupons");

    if (data.action === "create_order") {
      var productsText = (data.items || [])
        .map(function (it) {
          return it.name + " [" + it.shade + "] x" + it.quantity;
        })
        .join(" | ");

      ordersSheet.appendRow([
        data.id || "",
        data.createdAt || new Date().toISOString(),
        data.orderType || "STANDARD",
        (data.address && data.address.name) || "",
        (data.address && data.address.mobile) || "",
        data.customerEmail || "",
        (data.address && data.address.city) || "",
        (data.address && data.address.state) || "",
        (data.address && data.address.pincode) || "",
        (data.address && data.address.line1) || "",
        productsText,
        data.paymentMethod || "",
        data.couponCode || "",
        data.influencerName || data.orderSource || "Direct",
        Number(data.subtotal || 0),
        Number(data.totalDiscount || 0),
        Number(data.total || 0),
        data.status || "Order Placed"
      ]);

      // Increment coupon UsedCount so single-use 100% PR coupons lock automatically!
      if (data.couponCode) {
        var found = findCouponRow(couponsSheet, data.couponCode);
        if (found) {
          var currentUsed = Number(found.row[7] || 0);
          couponsSheet.getRange(found.rowIndex, 8).setValue(currentUsed + 1);
        }
      }

      return jsonOut({ ok: true, id: data.id });
    }

    return jsonOut({ ok: false, error: "Unknown action" });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

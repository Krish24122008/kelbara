# KELBARA — SMTP Email + Google Sheets Orders + 100% Influencer PR Coupons Setup

## Step 1: Google Sheet & Apps Script (2 mins)
1. Open [sheets.new](https://sheets.new) and name it **`KELBARA Orders & Coupons`**.
2. Click **Extensions → Apps Script**.
3. Delete default code and paste the full contents of **`google-apps-script/Code.gs`**.
4. Click **Save**, select function **`setupSheets`**, and click **Run** once (allow permissions).
   - Two tabs are created automatically: **`Orders`** and **`Coupons`**.
5. Click **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Copy the generated **Web App URL** (`https://script.google.com/macros/s/.../exec`).

## Step 2: Gmail 16-digit App Password (1 min)
1. Open [myaccount.google.com/security](https://myaccount.google.com/security).
2. Make sure **2-Step Verification** is **ON**.
3. Search **"App passwords"**, create one named **`KELBARA Store`**, and copy the **16-letter password**.

## Step 3: Add Environment Variables in Vercel (1 min)
In your existing **Vercel Project → Settings → Environment Variables**, add:
- `SMTP_USER` = your Gmail address
- `SMTP_PASS` = your 16-letter App Password
- `OWNER_EMAIL` = email where you want new order alerts
- `GOOGLE_SHEET_WEBHOOK_URL` = Web App URL from Step 1

## Step 4: Push Update to Existing GitHub Repo
Run inside your `kelbara-nextjs` folder:
```powershell
npm install
git add .
git commit -m "Add SMTP orders, Google Sheets sync, and 100% PR coupons"
git push
```
Vercel automatically updates your existing live site!

## How to Give an Influencer a 100% FREE PR Coupon
Open the **`Coupons`** tab in Google Sheets and add a row:
| Code | Type | Value | MinOrder | Influencer | Active | MaxUses | UsedCount |
|---|---|---|---|---|---|---|---|
| `PRIYA100` | `percent` | `100` | `0` | `Priya` | `TRUE` | `1` | `0` |

- Once Priya places her ₹0 order, **`UsedCount` automatically becomes `1`**, locking the code so nobody else can reuse it!
- Send her the code **`PRIYA100`** and tracking link: `https://kelbara-i8b5-two.vercel.app/?ref=priya`
- Check the **`Orders`** tab anytime (or download as Excel via **File → Download → Microsoft Excel (.xlsx)**).

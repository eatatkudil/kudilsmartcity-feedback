// ============================================================
//  KUDIL BIRIYANI — Feedback → Google Sheets
//  FINAL FIXED VERSION
//
//  REDEPLOY STEPS:
//  1. Replace ALL code with this → Save (Ctrl+S)
//  2. Deploy → Manage Deployments → ✏️ Edit
//  3. Version → "New version"
//  4. Click Deploy
// ============================================================

const SHEET_NAME = "Feedback";

const HEADERS = [
  "Timestamp",
  "Name",
  "Mobile",
  "Email",
  "Outlet",
  "Visit Date",
  "Order Type",
  "Items Ordered",
  "Biriyani Variant",
  "Rating — Taste",
  "Rating — Rice Quality",
  "Rating — Portion Size",
  "Rating — Service Speed",
  "Rating — Cleanliness",
  "Rating — Value for Money",
  "Rating — Packaging",
  "Rating — Overall",
  "Lunch Window",
  "Priorities",
  "Payment Method",
  "Loyalty Interest",
  "Subscription Interest",
  "What They Loved",
  "What to Improve",
  "Menu Additions",
  "Other Comments",
  "NPS Score"
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.openById("1e5uyPmb6-WJI3yPQY2Hn8-CcDm54AT-nVOzyDS3-9Pc");
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setBackground("#d94f1e");
    headerRange.setFontColor("#ffffff");
    headerRange.setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function appendRow(p) {
  const sheet = getOrCreateSheet();
  const row = [
    p.timestamp        || new Date().toLocaleString("en-IN", {timeZone: "Asia/Kolkata"}),
    p.name             || "",
    p.mobile           || "",
    p.email            || "",
    p.outlet           || "",
    p.visit_date       || "",
    p.order_type       || "",
    p.items_ordered    || "",
    p.biriyani_variant || "",
    p.rating_taste     || "",
    p.rating_rice      || "",
    p.rating_portion   || "",
    p.rating_speed     || "",
    p.rating_clean     || "",
    p.rating_value     || "",
    p.rating_packaging || "",
    p.rating_overall   || "",
    p.lunch_window     || "",
    p.priorities       || "",
    p.payment_method   || "",
    p.loyalty_interest || "",
    p.subscription     || "",
    p.loved            || "",
    p.improve          || "",
    p.menu_additions   || "",
    p.other_comments   || "",
    p.nps_score        || ""
  ];
  sheet.appendRow(row);
  sheet.autoResizeColumns(1, HEADERS.length);
}

// Handles GET requests (used by the form via ?params in URL)
function doGet(e) {
  try {
    appendRow(e.parameter);
    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handles POST requests as fallback
function doPost(e) {
  try {
    appendRow(e.parameter);
    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Run this manually to test your sheet setup
function testSetup() {
  appendRow({
    timestamp: new Date().toLocaleString("en-IN", {timeZone: "Asia/Kolkata"}),
    name: "Test Customer",
    mobile: "9999999999",
    outlet: "SmartCity",
    order_type: "Dine-In",
    biriyani_variant: "Chicken Biriyani",
    rating_overall: "Great",
    nps_score: "9",
    loved: "Test submission - setup working!"
  });
  Logger.log("✅ Test row added to sheet successfully!");
}

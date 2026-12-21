/**
 * Private Wedding RSVP Backend — Google Apps Script
 * =================================================
 * Paste this entire code into Extensions -> Apps Script
 * inside your private Google Sheet.
 *
 * Security & Privacy:
 * - Only accepts POST submissions (appends a row).
 * - Public visitors CANNOT read or list any responses.
 * - Only you (the Google Sheet owner) can view the sheet & live totals.
 */

const SHEET_NAME = "RSVP Responses";

function getOrSetupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  // Initialize summary dashboard + table headers if empty
  if (sheet.getLastRow() === 0) {
    // Row 1: Title
    sheet.getRange("A1:G1").merge()
      .setValue("Anika Jahan Shristy & Mir Nabil Mahmud — Private Wedding RSVP Tracker")
      .setFontWeight("bold")
      .setFontSize(13)
      .setBackground("#132A22")
      .setFontColor("#F3E2B3")
      .setHorizontalAlignment("center");

    // Row 2: Live Summary Labels
    const summaryLabels = [
      "Total Responses",
      "Confirmed Attending (Entries)",
      "TOTAL CONFIRMED GUESTS",
      "Not Sure Yet",
      "Unable to Attend",
      "Last Updated",
      ""
    ];
    sheet.getRange(2, 1, 1, 7).setValues([summaryLabels])
      .setFontWeight("bold")
      .setBackground("#FAF4E6")
      .setFontColor("#4D0F1B")
      .setHorizontalAlignment("center");

    // Row 3: Live Formulas
    sheet.getRange("A3").setFormula('=COUNTA(B6:B)');
    sheet.getRange("B3").setFormula('=COUNTIF(C6:C, "Attending")');
    sheet.getRange("C3").setFormula('=SUMIF(C6:C, "Attending", D6:D)');
    sheet.getRange("D3").setFormula('=COUNTIF(C6:C, "Maybe")');
    sheet.getRange("E3").setFormula('=COUNTIF(C6:C, "Not Attending")');
    sheet.getRange("F3").setFormula('=IF(COUNTA(A6:A)>0, INDEX(A6:A, COUNTA(A6:A)), "No entries yet")');

    sheet.getRange(3, 1, 1, 6)
      .setFontWeight("bold")
      .setFontSize(12)
      .setHorizontalAlignment("center")
      .setBackground("#F3E8D0");
    sheet.getRange("C3").setFontSize(14).setBackground("#D4AF37").setFontColor("#132A22");

    // Row 5: Column Headers
    const headers = [
      "Submitted At (Dhaka)",
      "Guest Name",
      "Attendance Status",
      "Total Guests",
      "Phone Number",
      "Group / Relation",
      "Duas & Wishes"
    ];
    sheet.getRange(5, 1, 1, headers.length).setValues([headers])
      .setFontWeight("bold")
      .setBackground("#4D0F1B")
      .setFontColor("#FFFFFF")
      .setHorizontalAlignment("center");

    sheet.setFrozenRows(5);
    sheet.setColumnWidths(1, 1, 175);
    sheet.setColumnWidths(2, 1, 200);
    sheet.setColumnWidths(3, 1, 150);
    sheet.setColumnWidths(4, 1, 110);
    sheet.setColumnWidths(5, 1, 150);
    sheet.setColumnWidths(6, 1, 150);
    sheet.setColumnWidths(7, 1, 360);
  }

  return sheet;
}

function doPost(e) {
  try {
    const sheet = getOrSetupSheet();
    let data = {};

    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      data = e.parameter;
    }

    const name = (data.name || "").toString().trim();
    const status = (data.status || "Attending").toString().trim();
    const guests = status === "Not Attending" ? 0 : Math.max(0, parseInt(data.guests, 10) || 1);
    const phone = (data.phone || "").toString().trim();
    const relation = (data.relation || "").toString().trim();
    const wishes = (data.wishes || "").toString().trim();

    if (!name) {
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: "Name is required" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const timestamp = Utilities.formatDate(
      new Date(),
      "Asia/Dhaka",
      "dd MMM yyyy, hh:mm a"
    );

    sheet.appendRow([timestamp, name, status, guests, phone, relation, wishes]);

    return ContentService.createTextOutput(
      JSON.stringify({ success: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// Intentionally returns no guest data if anyone visits the endpoint URL directly
function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "RSVP endpoint active" })
  ).setMimeType(ContentService.MimeType.JSON);
}

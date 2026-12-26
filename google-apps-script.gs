// Paste into Google Sheet > Extensions > Apps Script
const MY_EMAIL = "YOUR-EMAIL@gmail.com";

function doPost(e) {
  const p = e.parameter;
  if (!p.website) { // hidden field: only bots fill it
    const safe = v => /^[=+\-@]/.test(v || "") ? "'" + v : v; // block formulas
    SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
      .appendRow([new Date(), safe(p.name), safe(p.email), safe(p.message)]);
    MailApp.sendEmail(MY_EMAIL, "New website message",
      p.name + " (" + p.email + ")\n\n" + p.message);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

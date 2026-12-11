function doPost(e) {
  const lead = JSON.parse(e.postData.contents);
  const safe = (value) => (/^[=+\-@]/.test(value) ? "'" + value : value);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  sheet.appendRow([lead.consentAt, lead.name, lead.email, lead.phone, lead.course, lead.message].map(safe));
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

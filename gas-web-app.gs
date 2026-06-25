const SHEET_NAME = 'SleepRecords';

function buildJsonOutput(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function getTargetSpreadsheet(sheetId) {
  if (sheetId) {
    try {
      return SpreadsheetApp.openById(sheetId);
    } catch (error) {
      return SpreadsheetApp.getActiveSpreadsheet();
    }
  }
  return SpreadsheetApp.getActiveSpreadsheet();
}

function doGet(e) {
  const sheetId = (e.parameter && e.parameter.sheetId) || '';
  return buildJsonOutput(getAllRecords(sheetId));
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || '{}');
    const sheetId = payload.sheetId || (e.parameter && e.parameter.sheetId) || '';
    const sheet = getSheet(sheetId);
    sheet.appendRow([payload.startIso, payload.endIso, payload.durationHours]);
    return buildJsonOutput({ success: true, sheetId });
  } catch (error) {
    return buildJsonOutput({ success: false, error: error.message });
  }
}

function doOptions(e) {
  return buildJsonOutput({ success: true });
}

function getSheet(sheetId) {
  const ss = getTargetSpreadsheet(sheetId);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['startIso', 'endIso', 'durationHours']);
  }
  return sheet;
}

function getAllRecords(sheetId) {
  const sheet = getSheet(sheetId);
  const rows = sheet.getDataRange().getValues();
  if (rows.length <= 1) return [];
  return rows.slice(1).map(row => ({
    startIso: row[0],
    endIso: row[1],
    durationHours: Number(row[2])
  }));
}

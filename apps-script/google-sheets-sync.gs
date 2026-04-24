function syncCardVaultInventory() {
  const API_URL = 'https://YOUR-VERCEL-APP.vercel.app/api/export/inventory';
  const response = UrlFetchApp.fetch(API_URL);
  const data = JSON.parse(response.getContentText());
  const sheet = SpreadsheetApp.getActive().getSheetByName('Inventory') || SpreadsheetApp.getActive().insertSheet('Inventory');
  sheet.clear();
  sheet.appendRow(['SKU','Title','Raw Value','PSA10 Probability','Expected Profit','Decision']);
  data.cards.forEach(c => sheet.appendRow([c.sku,c.title,c.marketRaw,c.psa10Probability,c.expectedProfit,c.gradeDecision]));
}

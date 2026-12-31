const SECRET = 'AR-771d42d3b1dbd5651ed46e59'; // ye key app Settings mein dalni hai
function doPost(e) {
  const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  const q = JSON.parse(e.postData.contents);
  if (q.key !== SECRET) return out({ok: false});
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName('Entries');
    if (!sh) { sh = ss.insertSheet('Entries'); sh.appendRow(['Date','Sale','Profit %','Monthly rent','Monthly other','Runner %','Updated','Holiday']); sh.getRange('A:A').setNumberFormat('@'); }
    sh.getRange(1, 9, 1, 2).setValues([['Daily expense', 'Comment']]);
    style(sh, 10); sh.getRange('B:B').setNumberFormat('#,##0'); sh.getRange('D:E').setNumberFormat('#,##0'); sh.getRange('I:I').setNumberFormat('#,##0');
    const rows = sh.getDataRange().getDisplayValues().slice(1);
    if (q.action === 'restore') {
      const v = sh.getDataRange().getValues().slice(1);
      return out({ok: true, entries: v.map(r => ({date: String(r[0]), sale: +r[1], pct: +r[2], rent: +r[3], other: +r[4], rshare: +r[5], holiday: r[7] === 'Yes', extra: +r[8] || 0, note: String(r[9] || '')}))});
    }
    q.entries.forEach(x => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(x.date)) return;
      let i = rows.findIndex(r => r[0] === x.date);
      if (i < 0) { i = rows.length; rows.push([x.date]); }
      sh.getRange(i + 2, 1, 1, 10).setValues([[x.date, +x.sale, +x.pct, +x.rent, +x.other, +x.rshare, new Date(), x.holiday ? 'Yes' : '', +x.extra || 0, String(x.note || '').replace(/^[=+]/, "'$&")]]);
    });
    if (q.summary) summary(ss, q.summary);
    return out({ok: true});
  } finally { lock.releaseLock(); }
}
function style(sh, n) {
  sh.getRange(1, 1, 1, n).setFontWeight('bold').setBackground('#0b5d46').setFontColor('#ffffff'); sh.setFrozenRows(1);
}
// One row per cycle, plus a TOTAL row
function summary(ss, list) {
  const sh = ss.getSheetByName('Monthly Summary') || ss.insertSheet('Monthly Summary');
  const head = ['Cycle start','Cycle','Entry days','Holidays','Sale','Gross profit','Rent','Other','Daily expense','Net profit','Shop Manager','Investor'];
  const map = {};
  sh.getDataRange().getDisplayValues().slice(1).forEach((r, i) => { if (r[0] && r[0] !== 'TOTAL') map[r[0]] = sh.getRange(i + 2, 1, 1, 12).getValues()[0]; });
  list.forEach(r => map[r[0]] = r);
  const rows = Object.keys(map).sort().map(k => [k].concat(map[k].slice(1)));
  sh.clear(); sh.getRange('A:A').setNumberFormat('@');
  sh.getRange(1, 1, 1, 12).setValues([head]); style(sh, 12);
  if (!rows.length) return;
  sh.getRange(2, 1, rows.length, 12).setValues(rows);
  const t = rows.length + 2;
  sh.getRange(t, 1, 1, 2).setValues([['TOTAL', '']]);
  sh.getRange(t, 3, 1, 10).setFormulaR1C1('=SUM(R2C:R[-1]C)');
  sh.getRange(t, 1, 1, 12).setFontWeight('bold').setBackground('#fff3cd');
  sh.getRange(2, 5, rows.length + 1, 8).setNumberFormat('#,##0');
  sh.autoResizeColumns(1, 12);
}

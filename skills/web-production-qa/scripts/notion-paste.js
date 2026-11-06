// Paste into Claude in Chrome javascript_tool while the TITLE CELL of a database row is
// selected (blue outline, not editing). Replace __ROWS__ with an array of rows whose cells
// follow the visible column order of the view, left to right, starting at the title column.
// Notion reads text/html tables as a spreadsheet paste: it fills every column of the selected
// row and creates one new row per extra line. A plain-text paste lands whole in one cell, and
// a paste with no cell selected creates a loose table block on the page: undo it with cmd+z.
const rows = __ROWS__;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const html = '<meta charset="utf-8"><google-sheets-html-origin><table><tbody>' +
  rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
const dt = new DataTransfer();
dt.setData('text/plain', rows.map(r => r.join('\t')).join('\n'));
dt.setData('text/html', html);
document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
await new Promise(r => setTimeout(r, 4000));
({ looseTables: document.querySelectorAll('.notion-table-block').length, rowsInDom: document.querySelectorAll('.notion-table-view-row').length });

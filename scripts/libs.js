// Copia las librerías desde node_modules a www/lib para que la app funcione sin internet.
const fs = require('fs'), path = require('path');
const NM = path.join(__dirname, '..', 'node_modules'), OUT = path.join(__dirname, '..', 'www', 'lib');
const LISTA = [
  ['mammoth', 'mammoth/mammoth.browser.min.js'],
  ['xlsx', 'xlsx/dist/xlsx.full.min.js'],
  ['jszip', 'jszip/dist/jszip.min.js'],
  ['pdf', 'pdfjs-dist/build/pdf.min.js'],
  ['pdf.worker', 'pdfjs-dist/build/pdf.worker.min.js'],
  ['marked', 'marked/marked.min.js'],
  ['turndown', 'turndown/lib/turndown.browser.umd.js'],
  ['jspdf', 'jspdf/dist/jspdf.umd.min.js'],
  ['docx', 'docx/build/index.js']
];
fs.mkdirSync(OUT, { recursive: true });
let mal = 0;
for (const [n, rel] of LISTA) {
  const src = path.join(NM, rel);
  if (!fs.existsSync(src) || fs.statSync(src).size < 1000) { console.error('FALTA ' + rel); mal++; continue; }
  fs.copyFileSync(src, path.join(OUT, n + '.js'));
  console.log('ok', n, (fs.statSync(src).size / 1024) | 0, 'KB');
}
if (mal) process.exit(1);

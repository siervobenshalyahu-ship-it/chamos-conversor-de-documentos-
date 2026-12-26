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
  ['docx', 'docx/build/index.umd.js|docx/build/index.js|docx/build/index.cjs|docx/dist/index.umd.js|docx/build/index.min.js']
];
fs.mkdirSync(OUT, { recursive: true });
let mal = 0;
for (const [n, rel] of LISTA) {
  const src = rel.split('|').map(r => path.join(NM, r)).find(f => fs.existsSync(f) && fs.statSync(f).size > 1000);
  if (!src) {
    console.error('FALTA ' + rel);
    const raiz = path.join(NM, rel.split('/')[0]);
    const ver = (d, n) => { if (n > 2 || !fs.existsSync(d)) return; for (const e of fs.readdirSync(d)) { const f = path.join(d, e); console.error('  ' + path.relative(NM, f)); if (fs.statSync(f).isDirectory() && e !== 'node_modules') ver(f, n + 1); } };
    ver(raiz, 0); mal++; continue;
  }
  fs.copyFileSync(src, path.join(OUT, n + '.js'));
  console.log('ok', n, (fs.statSync(src).size / 1024) | 0, 'KB');
}
if (mal) process.exit(1);

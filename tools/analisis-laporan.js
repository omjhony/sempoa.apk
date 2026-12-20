/* Rangkum laporan latihan dari GitHub Issues berlabel "laporan".
   Pakai:  node tools/analisis-laporan.js            (ambil dari GitHub, repo publik)
           node tools/analisis-laporan.js issues.json (dari berkas, mis. hasil `gh api`)
   Isi Issues bisa ditulis siapa saja: semua angka divalidasi dan dibatasi, teks galat hanya dipakai sebagai label. */
const fs = require('fs');
const REPO = 'omjhony/sempoa.apk';
const num = (x, lo, hi) => (typeof x === 'number' && Number.isFinite(x) && x >= lo && x <= hi ? x : null);
function parse(body) {
  const m = (body || '').match(/```json\n([\s\S]*?)\n```/);
  try { return m ? JSON.parse(m[1]) : null; } catch (e) { return null; }
}
function analisis(issues) {
  const F = {}, G = {}; let laporan = 0, sesi = 0, ak = 0, tp = 0, kilat = 0;
  for (const i of issues) {
    const r = parse(i.body);
    const s = r && num(r.sesi, 1, 300), a = r && num(r.akurasi, 0, 100), t = r && num(r.tempo, 0, 60);
    if (s === null || a === null || t === null) continue;
    laporan++; sesi += s; ak += a * s; tp += t * s; kilat += num(r.kilat, 0, s) || 0;
    for (const x of Array.isArray(r.lemah) ? r.lemah.slice(0, 8) : []) {
      const n = num(x.n, 1, 10000), acc = num(x.akurasi, 0, 100), d = num(x.detik, 0, 60);
      if (!/^[LKBC][+-]\d$/.test(x.f) || n === null || acc === null || d === null) continue;
      const o = F[x.f] || (F[x.f] = { n: 0, a: 0, d: 0 }); o.n += n; o.a += acc * n; o.d += d * n;
    }
    for (const e of Array.isArray(r.galat) ? r.galat.slice(0, 5) : []) {
      const k = String(e).replace(/[^\x20-\x7E]/g, '').slice(0, 120); G[k] = (G[k] || 0) + 1;
    }
  }
  const rumusLemah = Object.entries(F)
    .map(([f, o]) => ({ rumus: f, soal: o.n, akurasi: +(o.a / o.n).toFixed(1), detik: +(o.d / o.n).toFixed(2) }))
    .sort((p, q) => (100 - q.akurasi) / 20 + q.detik - ((100 - p.akurasi) / 20 + p.detik)).slice(0, 10);
  return {
    laporan, diabaikan: issues.length - laporan, sesi, kilat,
    akurasi: sesi ? +(ak / sesi).toFixed(1) : 0, tempo: sesi ? +(tp / sesi).toFixed(2) : 0,
    rumusLemah, galatTeratas: Object.entries(G).sort((p, q) => q[1] - p[1]).slice(0, 10).map(([galat, jumlah]) => ({ galat, jumlah })),
  };
}
async function main() {
  const src = process.argv[2];
  const issues = src ? JSON.parse(fs.readFileSync(src, 'utf8'))
    : await (await fetch(`https://api.github.com/repos/${REPO}/issues?labels=laporan&state=all&per_page=100`)).json();
  console.log(JSON.stringify(analisis(Array.isArray(issues) ? issues : []), null, 2));
}
if (require.main === module) main(); else module.exports = { analisis };

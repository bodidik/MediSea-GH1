// Kullanım: node kitap/icindekiler-tazele.cjs <kitap.html> [--kontrol]
// İçindekilerdeki sayfa numaralarını bağın gittiği çapadan (id="ic-…") yeniden yazar.
// yeniden-numarala.cjs'ten SONRA çalışır. --kontrol: yazmaz, bayat ya da kırık bağ varsa 1 döner.
const fs = require('fs');
const [, , yol, bayrak] = process.argv;
const h = fs.readFileSync(yol, 'utf8');
const sayfa = {};
for (const m of h.matchAll(/<section data-s="(\d+)"[^>]*>([\s\S]*?)<\/section>/g))
  for (const c of m[2].matchAll(/ id="(ic-[\w-]+)"/g)) {
    if (sayfa[c[1]]) throw new Error('Çift çapa: ' + c[1]);
    sayfa[c[1]] = m[1];
  }
let bag = 0, degisen = 0;
const yeni = h.replace(/(<a class="ic-s" href="#)(ic-[\w-]+)(">)(\d*)(<\/a>)/g, (tum, a, id, b, eski, c) => {
  bag += 1;
  if (!sayfa[id]) throw new Error('Kırık bağ: ' + id);
  if (eski !== sayfa[id]) degisen += 1;
  return a + id + b + sayfa[id] + c;
});
if (!bag) throw new Error('İçindekiler bağı bulunamadı, dosya yazılmadı.');
console.log(`${bag} bağ, ${degisen} numara değişti`);
if (bayrak === '--kontrol') process.exit(degisen ? 1 : 0);
fs.writeFileSync(yol, yeni);

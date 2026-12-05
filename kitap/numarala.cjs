// Kullanım: node kitap/numarala.cjs <bolum.html> [--etiketle]
// --etiketle : her <section class="sayfa"> öğesine bugünkü sayfa numarasını data-s="N" olarak yazar
//              (yalnız etiketi olmayanlara; yeni eklenen sayfa etiketsiz kalır).
// varsayılan : sayfaları baştan numaralar — folyo <b>N</b>, içindekiler <em>N</em> ve metindeki
//              "s. N" / "s. N–M" göndermeleri eski (data-s) numaradan yeni numaraya çevrilir.
//              Eşlenemeyen gönderme varsa hiçbir şey yazmaz ve listeler.
const fs = require("fs");
const dosya = process.argv[2];
let h = fs.readFileSync(dosya, "utf8");
const parca = h.split(/(?=<section (?:data-s="\d+" )?class="sayfa)/);
const bas = parca.shift();
if (process.argv.includes("--etiketle")) {
  let n = 0;
  const yeni = parca.map((s, i) => /^<section[^>]*data-s=/.test(s) ? s : (n++, s.replace(/^<section /, `<section data-s="${i + 1}" `)));
  fs.writeFileSync(dosya, bas + yeni.join(""));
  console.log(`${n} sayfa etiketlendi`);
  process.exit(0);
}
const harita = {};
parca.forEach((s, i) => { const m = s.match(/^<section data-s="(\d+)"/); if (m) harita[m[1]] = i + 1; });
const cevir = (n) => harita[n];
let hata = [];
const yeni = parca.map((s, i) => {
  s = s.replace(/(<div class="folyo">[\s\S]*?<b>)\d+(<\/b>)/, `$1${i + 1}$2`);
  // çift sayfa solda, tek sayfa sağda; folyonun yeri de yana göre (solda numara önce)
  const yan = (i + 1) % 2 === 0 ? "sol" : "sag";
  s = s.replace(/^(<section[^>]*class="sayfa )(sol|sag)\b/, `$1${yan}`);
  s = s.replace(/<div class="folyo">(<span>[^<]*<\/span>)(<b>\d+<\/b>)<\/div>|<div class="folyo">(<b>\d+<\/b>)(<span>[^<]*<\/span>)<\/div>/, (m, sp1, b1, b2, sp2) => {
    const sp = sp1 || sp2, b = b1 || b2;
    return yan === "sol" ? `<div class="folyo">${b}${sp}</div>` : `<div class="folyo">${sp}${b}</div>`;
  });
  // sonra etiketi yeni numaraya çek: bir sonraki koşumda "s. N" bugünkü numaraya göre yazılmış olur
  s = s.replace(/^<section (?:data-s="\d+" )*/, `<section data-s="${i + 1}" `);
  return s;
}).join("");
let tum = (bas + yeni)
  .replace(/<em>(\d+)<\/em>/g, (m, n) => { const y = cevir(n); if (!y) { hata.push("içindekiler " + n); return m; } return `<em>${y}</em>`; })
  .replace(/s\. (\d+)(–(\d+))?/g, (m, a, _, b) => {
    const ya = cevir(a); const yb = b ? cevir(b) : null;
    if (!ya || (b && !yb)) { hata.push(m); return m; }
    return `s. ${ya}` + (b ? `–${yb}` : "");
  });
if (hata.length) { console.log("EŞLENEMEDİ:", hata.join(" | ")); process.exit(1); }
fs.writeFileSync(dosya, tum);
console.log(`${parca.length} sayfa numaralandı`);

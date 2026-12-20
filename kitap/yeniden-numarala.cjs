// Kullanım: node kitap/yeniden-numarala.cjs <kitap.html> [--kuru]
// Sayfaları baştan 1..N numaralar: data-s, sol/sag sınıfı (1 = sağ), folyo sırası.
// Şekil numaralarına ve "s. N" göndermelerine dokunmaz (yeni yapıda göndermeler bölüm numarasıyla yazılır).
const fs = require('fs');
const [, , yol, bayrak] = process.argv;
let h = fs.readFileSync(yol, 'utf8');
let n = 0, folyoSayisi = 0;
h = h.replace(/<section data-s="\d+" class="sayfa (sol|sag)([^"]*)">([\s\S]*?)<\/section>/g, (tum, _taraf, sinif, govde) => {
  n += 1;
  const taraf = n % 2 === 1 ? 'sag' : 'sol';
  govde = govde.replace(/<div class="folyo">(?:<b>\d+<\/b>)?(<span>[^<]*<\/span>)(?:<b>\d+<\/b>)?<\/div>/, (_f, span) => {
    folyoSayisi += 1;
    return taraf === 'sol' ? `<div class="folyo"><b>${n}</b>${span}</div>` : `<div class="folyo">${span}<b>${n}</b></div>`;
  });
  return `<section data-s="${n}" class="sayfa ${taraf}${sinif}">${govde}</section>`;
});
if (n === 0) throw new Error('Hiç sayfa bulunamadı — ayrıştırma bozuk, dosya yazılmadı.');
console.log(`${n} sayfa, ${folyoSayisi} folyo`);
if (bayrak !== '--kuru') fs.writeFileSync(yol, h);

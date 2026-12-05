#!/usr/bin/env node
/**
 * PREMIUM AMİRAL ÖLÇÜMÜ — rapor, KAPI DEĞİL (karar insanın).
 *
 * Kullanıcı kararı (5 Ara 2026): premium YDUS, 4 ayda sınava hazırlayan,
 * "buna bakmadan sınava girilmez" denen araç olacak. Bu betik ölçütün NESNEL
 * kısmını konu başına ölçer. Ölçemediği madde (soru elle kaynağa karşı
 * okundu mu) her sorunun `dogrulama` kaydından okunur; kayıt yoksa geçmiş
 * SAYILMAZ.
 *
 * SORU ÖLÇÜTÜ (her soru):
 *  S1 kaynak     `kaynak` alanı dolu
 *  S2 tarih      kaynakta yıl var (hangi kılavuz sürümüne göre yazıldığı belli)
 *  S3 şıklar     şıkların HEPSİ açıklanmış
 *  S4 tutarlılık doğru şıkkın açıklaması YANLIŞ demiyor, yanlış şıkların
 *                hiçbiri DOĞRU demiyor (açıklama ↔ cevap anahtarı)
 *  S5 doğrulama  `dogrulama: {tarih, kaynak}` var — soru kaynağın KENDİ
 *                metnine karşı elle okundu (bkz. Graves pilotu)
 *
 * KONU ÖLÇÜTÜ (quiz `topic` alanına göre toplanır):
 *  T1 soru sayısı   ≥ ESIK.soru
 *  T2 zorluk karışımı  hiçbir düzey ≥ ESIK.zorlukTavan değil (sınav karışık sorar)
 *  T3 harf dengesi  hiçbir doğru harf > ESIK.harfTavan değil
 *  T4 konu kaynağı  premium konu dosyasında kaynak/kaynakça bağı var
 *  Amiral adayı: T1–T4 geçer VE soruların hepsi S1–S5 geçer.
 *
 * SINIR: S4 açıklamanın baş sözcüğüne bakar (DOGRU/YANLIS); bilimsel
 * doğruluğu ÖLÇMEZ — o S5'in, yani insanın işi.
 *
 *   node scripts/premium-amiral-olcum.cjs            özet + konu tablosu
 *   node scripts/premium-amiral-olcum.cjs --konu graves-hastaligi   soru dökümü
 *   node scripts/premium-amiral-olcum.cjs --kok <dizin>
 *   node scripts/premium-amiral-olcum.cjs --negatif  tohumlu ağaçla kendini sınar
 */
const fs = require("fs");
const os = require("os");
const path = require("path");

const argv = process.argv.slice(2);
const arg = (ad) => {
  const i = argv.indexOf(ad);
  return i >= 0 ? argv[i + 1] : undefined;
};

const ESIK = { soru: 30, zorlukTavan: 0.7, harfTavan: 0.35 };

function yuru(d) {
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? yuru(path.join(d, e.name)) : e.name.endsWith(".json") ? [path.join(d, e.name)] : []
  );
}

const katla = (s) => String(s || "").trim().toLocaleUpperCase("tr").replace(/İ/g, "I").replace(/Ğ/g, "G").replace(/Ş/g, "S");

function soruOlc(s) {
  const kaynak = typeof s.kaynak === "string" ? s.kaynak : s.kaynak ? JSON.stringify(s.kaynak) : "";
  const harfler = Object.keys(s.secenekler || {});
  const ac = s.secenekAciklamalari || {};
  const S1 = kaynak.trim().length > 0;
  const S2 = /\b(19|20)\d{2}\b/.test(kaynak);
  const S3 = harfler.length > 0 && harfler.every((h) => String(ac[h] || "").trim().length > 10);
  let S4 = true;
  const celiski = [];
  // OLUMSUZ KÖK ("hangisi YANLIŞTIR / değildir / beklenmez"): şık açıklaması
  // İFADENİN doğruluğunu söyler, cevabı değil — etiketler ters beklenir.
  // Bunu görmeyen ilk sürüm 32 "çelişki"nin çoğunu yanlış pozitif verdi.
  const sonCumle = katla(s.metin).replace(/[*_]/g, "").split(/[.:\n]/).filter((x) => x.trim()).pop() || "";
  const olumsuz = /YANLIS(?!LIG)|HATALI(?!LIG)|DEGILDIR|BEKLENMEZ|OLAMAZ|YOKTUR|DISINDADIR/.test(sonCumle);
  const [cevapEtiket, digerEtiket] = olumsuz ? ["DOGRU", "YANLIS"] : ["YANLIS", "DOGRU"];
  for (const h of harfler) {
    const bas = katla(ac[h]).slice(0, 12);
    if (!bas) continue;
    // "DOĞRU (cevap)" / "bu DOĞRU CEVAP" ifadeleri kökten bağımsız cevabı işaretler
    const cevapIsareti = /CEVAP/.test(katla(ac[h]).slice(0, 40));
    if (h === s.dogru && !cevapIsareti && new RegExp("^" + cevapEtiket).test(bas)) { S4 = false; celiski.push(`${h} cevap ama "${cevapEtiket}" diyor`); }
    if (h !== s.dogru && new RegExp("^" + digerEtiket).test(bas)) { S4 = false; celiski.push(`${h} cevap değil ama "${digerEtiket}" diyor`); }
  }
  if (!harfler.includes(s.dogru)) { S4 = false; celiski.push(`cevap ${s.dogru} şıklarda yok`); }
  const d = s.dogrulama;
  const S5 = !!(d && d.tarih && d.kaynak);
  return { id: s.id, S1, S2, S3, S4, S5, celiski, zorluk: s.zorluk, dogru: s.dogru };
}

function olc(kok) {
  const pk = path.join(kok, "content", "premium", "ydus");
  const konular = {};
  const al = (b, t) => (konular[`${b}/${t}`] ||= { yol: `${b}/${t}`, sorular: [], konuKaynak: false, konuVar: false });
  for (const f of yuru(path.join(pk, "quizzes"))) {
    let j;
    try { j = JSON.parse(fs.readFileSync(f, "utf8")); } catch { continue; }
    const b = j.branch || path.basename(path.dirname(f));
    const t = j.topic || path.basename(f, ".json").replace(/-quiz-\d+$/, "");
    const k = al(b, t);
    for (const s of j.sorular || []) k.sorular.push({ ...soruOlc(s), set: path.basename(f, ".json") });
  }
  for (const f of yuru(path.join(pk, "topics"))) {
    let j;
    try { j = JSON.parse(fs.readFileSync(f, "utf8")); } catch { continue; }
    const b = path.basename(path.dirname(f));
    const k = al(b, path.basename(f, ".json"));
    k.konuVar = true;
    const m = j.meta || {};
    k.konuKaynak = !!(m.kaynakca || (Array.isArray(m.kaynaklar) && m.kaynaklar.length));
  }
  for (const k of Object.values(konular)) {
    const n = k.sorular.length;
    const say = (fn) => k.sorular.filter(fn).length;
    k.n = n;
    for (const x of ["S1", "S2", "S3", "S4", "S5"]) k[x] = say((s) => s[x]);
    const zor = {}, harf = {};
    for (const s of k.sorular) { zor[s.zorluk] = (zor[s.zorluk] || 0) + 1; harf[s.dogru] = (harf[s.dogru] || 0) + 1; }
    k.zorluk = zor;
    k.T1 = n >= ESIK.soru;
    k.T2 = n > 0 && Math.max(...Object.values(zor)) / n < ESIK.zorlukTavan;
    k.T3 = n > 0 && Math.max(...Object.values(harf)) / n <= ESIK.harfTavan;
    k.T4 = k.konuKaynak;
    k.aday = k.T1 && k.T2 && k.T3 && k.T4 && n > 0 && ["S1", "S2", "S3", "S4", "S5"].every((x) => k[x] === n);
  }
  return Object.values(konular).sort((a, b) => a.yol.localeCompare(b.yol));
}

function yaz(sonuc) {
  const t = sonuc.reduce((a, k) => {
    a.n += k.n;
    for (const x of ["S1", "S2", "S3", "S4", "S5"]) a[x] += k[x];
    return a;
  }, { n: 0, S1: 0, S2: 0, S3: 0, S4: 0, S5: 0 });
  const yuzde = (x) => `${t[x]}/${t.n} (%${t.n ? Math.round((100 * t[x]) / t.n) : 0})`;
  console.log(`PREMIUM AMİRAL ÖLÇÜMÜ — ${sonuc.length} konu, ${t.n} soru ölçüldü`);
  console.log(`  S1 kaynak ${yuzde("S1")} · S2 tarihli ${yuzde("S2")} · S3 şıklar ${yuzde("S3")}`);
  console.log(`  S4 tutarlı ${yuzde("S4")} · S5 elle doğrulandı ${yuzde("S5")}`);
  const g = (x) => sonuc.filter((k) => k[x]).length;
  console.log(`  T1 ≥${ESIK.soru} soru ${g("T1")} · T2 zorluk karışık ${g("T2")} · T3 harf dengeli ${g("T3")} · T4 konu kaynaklı ${g("T4")}`);
  console.log(`  amiral adayı: ${g("aday")} / ${sonuc.length}`);
  console.log("\nkonu                                         soru  S2  S3  S4  S5  T1 T2 T3 T4  zorluk");
  for (const k of sonuc) {
    const o = (b) => (b ? "✓" : "·");
    const z = Object.entries(k.zorluk).map(([a, b]) => `${a[0]}${b}`).join(" ");
    console.log(`${k.yol.padEnd(44)} ${String(k.n).padStart(4)} ${String(k.S2).padStart(3)} ${String(k.S3).padStart(3)} ${String(k.S4).padStart(3)} ${String(k.S5).padStart(3)}  ${o(k.T1)}  ${o(k.T2)}  ${o(k.T3)}  ${o(k.T4)}  ${z}`);
  }
  const cel = sonuc.flatMap((k) => k.sorular.filter((s) => !s.S4).map((s) => `${k.yol} ${s.set}#${s.id}: ${s.celiski.join("; ")}`));
  if (cel.length) { console.log(`\nS4 çelişkileri (${cel.length}):`); for (const c of cel) console.log("  " + c); }
}

function negatif() {
  const kok = fs.mkdtempSync(path.join(os.tmpdir(), "premium-amiral-"));
  try {
    const qd = path.join(kok, "content", "premium", "ydus", "quizzes", "test");
    const td = path.join(kok, "content", "premium", "ydus", "topics", "test");
    fs.mkdirSync(qd, { recursive: true });
    fs.mkdirSync(td, { recursive: true });
    const ac = (d) => Object.fromEntries("ABCDE".split("").map((h) => [h, (h === d ? "DOĞRU — " : "YANLIŞ — ") + "yeterince uzun açıklama"]));
    const iyi = (i, d, z) => ({ id: `s${i}`, secenekler: { A: 1, B: 1, C: 1, D: 1, E: 1 }, dogru: d, zorluk: z,
      kaynak: "ATA 2016", secenekAciklamalari: ac(d), dogrulama: { tarih: "2026-12-05", kaynak: "ATA 2016 s.1" } });
    const harf = "ABCDE", zor = ["kolay", "orta", "zor"];
    const temiz = Array.from({ length: 30 }, (_, i) => iyi(i, harf[i % 5], zor[i % 3]));
    fs.writeFileSync(path.join(qd, "temiz-quiz-1.json"), JSON.stringify({ branch: "test", topic: "temiz", sorular: temiz }));
    fs.writeFileSync(path.join(td, "temiz.json"), JSON.stringify({ meta: { kaynakca: "x" } }));
    const kirli = temiz.map((s) => ({ ...s }));
    kirli[0] = { ...kirli[0], kaynak: "" };                                   // S1, S2
    kirli[1] = { ...kirli[1], kaynak: "UpToDate" };                           // S2
    kirli[2] = { ...kirli[2], secenekAciklamalari: { C: "DOĞRU — uzun açıklama" } }; // S3 (dogru=C, tutarlı)
    kirli[3] = { ...kirli[3], secenekAciklamalari: ac("A"), dogru: "D" };       // S4 (iki yön)
    kirli[4] = { ...kirli[4], dogrulama: undefined };                          // S5
    // pozitif kontrol: olumsuz kök + ters etiket = TUTARLI (yanlış pozitif olmamalı)
    const ters = Object.fromEntries("ABCDE".split("").map((h) => [h, (h === "A" ? "YANLIŞ — " : "DOĞRU — ") + "ifade açıklaması"]));
    kirli[5] = { ...kirli[5], metin: "Aşağıdakilerden hangisi **YANLIŞTIR**?", dogru: "A", secenekAciklamalari: ters };
    fs.writeFileSync(path.join(qd, "kirli-quiz-1.json"), JSON.stringify({ branch: "test", topic: "kirli", sorular: kirli }));
    const tek = Array.from({ length: 10 }, (_, i) => ({ ...iyi(i, "A", "zor") }));
    fs.writeFileSync(path.join(qd, "tek-quiz-1.json"), JSON.stringify({ branch: "test", topic: "tek", sorular: tek }));
    const s = Object.fromEntries(olc(kok).map((k) => [k.yol.split("/")[1], k]));
    const bekle = [
      ["temiz aday", s.temiz.aday === true],
      ["kirli S1=29", s.kirli.S1 === 29],
      ["kirli S2=28", s.kirli.S2 === 28],
      ["kirli S3=29", s.kirli.S3 === 29],
      ["kirli S4=29", s.kirli.S4 === 29 && s.kirli.sorular[3].celiski.length === 2],
      ["kirli S5=29", s.kirli.S5 === 29],
      ["olumsuz kök ters etiket tutarlı", s.kirli.sorular[5].S4 === true],
      ["kirli aday değil", s.kirli.aday === false],
      ["kirli T4 (konu dosyası yok)", s.kirli.T4 === false],
      ["tek T1/T2/T3 düşer", !s.tek.T1 && !s.tek.T2 && !s.tek.T3],
    ];
    const dusen = bekle.filter(([, ok]) => !ok);
    for (const [ad, ok] of bekle) console.log(`${ok ? "OK   " : "DUSTU"} ${ad}`);
    if (dusen.length) { console.error("negatif kontrol DÜŞTÜ"); process.exit(1); }
    console.log("negatif kontrol: tüm tohumlar beklendiği gibi");
  } finally {
    fs.rmSync(kok, { recursive: true, force: true });
  }
}

if (argv.includes("--negatif")) negatif();
else {
  const sonuc = olc(arg("--kok") || path.join(__dirname, ".."));
  const konu = arg("--konu");
  if (konu) {
    for (const k of sonuc.filter((k) => k.yol.endsWith("/" + konu)))
      for (const s of k.sorular) console.log(`${s.set}#${s.id} ${s.zorluk} ${s.dogru} S1${+s.S1} S2${+s.S2} S3${+s.S3} S4${+s.S4} S5${+s.S5} ${s.celiski.join("; ")}`);
  } else yaz(sonuc);
}

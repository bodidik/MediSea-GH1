#!/usr/bin/env node
/**
 * AMİRAL ÖLÇÜMÜ — rapor, KAPI DEĞİL (karar insanın).
 *
 * Kullanıcı kararı (30 Kas 2026): amiral "global standartlarda en üst düzey"
 * sayfa demek; bugünkü nişanlar geçici etikettir ve yeniden derecelendirilecek.
 * Bu betik amiral ölçütünün NESNEL kısmını ölçer, her sayfa için hangi
 * kaynağın eksik olduğunu yazar. Ölçemediği iki madde (bağımsız doğrulama,
 * kullanıcı onayı) her satırda "ölçülmedi" olarak durur — geçmiş SAYILMAZ.
 *
 * ÖLÇÜT (eşikler aşağıda ESIK nesnesinde, tek kaynak):
 *  K1 Kaynak tabanı  kılavuz/uzlaşı ≥1 · ders kitabı ≥1 · UpToDate ≥1 ·
 *                    özgün yayın ≥2 · toplam ≥5 (sayfanın kendi meta.kaynaklar'ı;
 *                    kendi listesi boşsa ortak kaynakça "aile" bayrağıyla sayılır)
 *  K2 Kapsam/derinlik ANA konu (çocuğu olan ya da ebeveynsiz): şablon başlık
 *                    grupları ≥%80 ve kelime ≥3000. ALT konu: kelime ≥1500;
 *                    başlık kapsamı rakibin içindekilerine karşı ELLE ölçülür
 *                    (dar konuya hastalık şablonu dayatmak yanlış negatif üretir).
 *  K3 Atıf           ≥10 kelimelik madde/paragrafların ≤%5'i kaynaksız.
 *                    Özet kutuları (h4 + liste) ve "Akılda / Çalışma Tablosu /
 *                    Okurken Dikkat" bölümleri ölçülmez — bilerek sentezdir.
 *                    Ölçülen madde <10 ise "ölçülemedi" (geçmiş sayılmaz).
 *  K4 Fark           "Kaynaklar Arası Fark" VE "Çalışma Tablosu" bölümü var.
 *  K5 Güncellik      updatedAt ≤365 gün VE en yeni kılavuz ≤6 yaşında.
 *  K6 Bağımsız doğrulama · K7 kullanıcı onayı — ÖLÇÜLMEDİ.
 *
 * RÜTBE TABANI (kullanıcı kuralı, 26 Ara 2026): rütbe "okunacak bir bazal
 * seviye yakalandı" demektir. Teğmen dahil HİÇBİR rütbe şu ikisi olmadan
 * verilmez: (1) kullanıcının getirdiği kaynak, (2) ana konuda ≥1500, alt
 * konuda ≥1000 kelime metin. Şema metin sayılmaz. Betik kaynağın VARLIĞINI
 * ölçer; kaynağı kimin getirdiğine rütbe verilirken elle bakılır.
 *
 * SINIRLAR (rapora da basılır):
 *  - Kılavuz tanıma ADDAN yapılır (guideline, consensus, KDIGO, ESC…); adı
 *    kılavuz olduğunu söylemeyen kılavuz "özgün yayın" sayılır.
 *  - Atıf, parantez içinde yıl / UpToDate / Bölüm / kaynağın ilk sözcüğü
 *    aranarak tanınır; atfın DOĞRU kaynağa gittiğini ölçmez (o K6'nın işi).
 *
 * Kullanım:
 *   node scripts/amiral-olcum.cjs                    özet + sayfa tablosu
 *   node scripts/amiral-olcum.cjs --rapor <dosya.md> markdown rapor yaz
 *   node scripts/amiral-olcum.cjs --json <dosya>     ham ölçüm
 *   node scripts/amiral-olcum.cjs --nisan tegmen     başka nişanı ölç (varsayılan amiral; "hepsi" = nişanlı tümü)
 *   node scripts/amiral-olcum.cjs --kok <dizin>      başka bir ağaca yönlendir
 *   node scripts/amiral-olcum.cjs --negatif          tohumlu ağaçla kendini sınar
 */
const fs = require("fs");
const os = require("os");
const path = require("path");

const argv = process.argv.slice(2);
const arg = (ad) => {
  const i = argv.indexOf(ad);
  return i >= 0 ? argv[i + 1] : undefined;
};

const ESIK = {
  kilavuz: 1,
  kitap: 1,
  uptodate: 1,
  ozgun: 2,
  toplam: 5,
  anaKapsam: 0.8,
  anaKelime: 3000,
  altKelime: 1500,
  anaTaban: 1500,
  altTaban: 1000,
  kaynaksizOran: 0.05,
  atifMinOlcum: 10,
  maddeMinKelime: 10,
  gun: 365,
  kilavuzYas: 6,
};

// Kılavuz/uzlaşı belgesini ADDAN tanı. Kelime sınırı ELLE (ASCII \b Türkçede yanılır):
// ilk sürümde "ish " → "Turkish ", "clinical practice" → "best clinical practice" yanlış
// pozitif verdi (30 Kas). İfadeler ve kısaltmalar harf olmayan karakterle sınırlanır.
const KILAVUZ_IFADE = [
  "guideline", "guidelines", "kılavuz", "kılavuzu", "kılavuzları", "kilavuz", "consensus", "uzlaşı", "uzlaşı raporu",
  "position statement", "position paper", "scientific statement", "expert consensus",
  "recommendation", "recommendations", "practice parameter", "official american thoracic society",
  "official ats", "universal definition", "consensus statement", "clinical practice guideline",
  "kdigo", "easl", "aasld", "idsa", "esmo", "nccn", "esc", "acc/aha", "aha/acc", "temd",
  "eular", "kdoqi", "asco", "imwg", "ehra", "escmid", "surviving sepsis", "who classification",
  "endocrine society", "european thyroid association", "american thyroid association",
];
const HARF = "a-zçğıöşüâîû0-9";
const KILAVUZ_DESEN = new RegExp(
  `(^|[^${HARF}])(` +
    KILAVUZ_IFADE.map((s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")).join("|") +
    `)(?=$|[^${HARF}])`,
  "i"
);

function kaynakSinifla(k) {
  const ad = String(k.ad || "");
  const kucuk = " " + ad.toLocaleLowerCase("tr") + " ";
  if (k.tur === "uptodate" || /uptodate/i.test(ad)) return "uptodate";
  if (KILAVUZ_DESEN.test(kucuk)) return "kilavuz";
  if (k.tur === "kitap") return "kitap";
  return "ozgun";
}

function yilAl(k) {
  if (Number.isFinite(k.yil)) return k.yil;
  const m = String(k.ad || "").match(/(19|20)\d{2}/g);
  return m ? Math.max(...m.map(Number)) : undefined;
}

// --- tarih: uygulamanın kendi ayrıştırıcısıyla (lib/jsonld.tsx isoTarih) AYNI kural.
// TS dosyası Node 22'de require edilemiyor; AY tablosu oradan birebir kopyalı ve
// --negatif kendi kopyasını oradaki tabloyla karşılaştırıyor (iki gerçeklik nöbeti).
const AY_NO = {
  oca: 1, ocak: 1, jan: 1, sub: 2, şub: 2, subat: 2, şubat: 2, feb: 2, mar: 3, mart: 3,
  nis: 4, nisan: 4, apr: 4, may: 5, mayis: 5, mayıs: 5, haz: 6, haziran: 6, jun: 6,
  tem: 7, temmuz: 7, jul: 7, agu: 8, ağu: 8, agustos: 8, ağustos: 8, aug: 8,
  eyl: 9, eylul: 9, eylül: 9, sep: 9, eki: 10, ekim: 10, oct: 10,
  kas: 11, kasim: 11, kasım: 11, nov: 11, ara: 12, aralik: 12, aralık: 12, dec: 12,
};
function isoTarih(ham) {
  if (!ham) return undefined;
  const s = String(ham).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const m = s.match(/^(\d{1,2})\s+(\S+)\s+(\d{4})$/);
  if (!m) return undefined;
  const ay = AY_NO[m[2].toLocaleLowerCase("tr")];
  if (!ay) return undefined;
  const gun = Number(m[1]);
  if (gun < 1 || gun > 31) return undefined;
  return `${m[3]}-${String(ay).padStart(2, "0")}-${String(gun).padStart(2, "0")}`;
}

// --- HTML yardımcıları
const VARLIK = { "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };
const metne = (html) =>
  String(html || "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(lt|gt|amp|quot|#39|nbsp);/g, (v) => VARLIK[v])
    .replace(/\s+/g, " ")
    .trim();
const kelimeSay = (t) => (t ? t.split(/\s+/).filter(Boolean).length : 0);

// Özet kutusu: ÖZET adlı h4 başlığı ve hemen arkasındaki liste. Sentezdir, atıf beklenmez.
// Yalnız adı özet olan kutu elenir — glikopeptit gibi sayfalarda asıl metin renkli
// kutularda duruyor; bütün kutuları elemek 80 sayfayı "ölçülemedi"ye düşürüyordu (30 Kas).
const KUTU = /<h4[^>]*>\s*(?:[^<]*?)(?:klinikte|özet|ozet|akılda|akilda|pratik|inci|hatırla|hatirla|sınav|unutma|kısaca|kisaca)[^<]*<\/h4>\s*<(ul|ol)[^>]*>[\s\S]*?<\/\1>/gi;
const OLCULMEYEN_BOLUM = /akılda|akilda|çalışma tablosu|calisma tablosu|okurken dikkat/i;

function maddeler(html) {
  const temiz = String(html || "").replace(KUTU, " ").replace(/<table[\s\S]*?<\/table>/gi, " ");
  const cikti = [];
  const desen = /<(li|p)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m;
  while ((m = desen.exec(temiz))) {
    // iç içe liste varsa dış li'nin kendi metni ölçülür (iç li ayrıca yakalanır)
    const ic = m[2].replace(/<(ul|ol)[\s\S]*?<\/\1>/gi, " ");
    const t = metne(ic);
    if (kelimeSay(t) >= ESIK.maddeMinKelime) cikti.push(t);
  }
  return cikti;
}

function atifVarMi(t, belirtecler) {
  // cümle içi ad + numara/yıl biçimi: "Williams 15: …", "ESC 2021 önerir"
  const kucukT = t.toLocaleLowerCase("tr");
  if (belirtecler.some((b) => new RegExp(`(^|[\\s(\\[])${b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+\\d`).test(kucukT))) return true;
  // en dıştaki parantez gruplarını (bir düzey iç içe dahil) topla
  const gruplar = [
    ...(t.match(/\((?:[^()]|\([^()]*\))*\)/g) || []),
    ...(t.match(/\[[^\[\]]+\]/g) || []), // köşeli parantez biçimi: [UpToDate Perkovic]
  ];
  return gruplar.some((g) => {
    if (/(19|20)\d{2}/.test(g)) return true;
    if (/uptodate|bölüm|bolum|chapter|kılavuz|kilavuz|guideline|kaynaklar arası/i.test(g)) return true;
    const kucuk = g.toLocaleLowerCase("tr");
    return belirtecler.some((b) => kucuk.includes(b));
  });
}

function belirtecAl(kaynaklar) {
  const s = new Set();
  for (const k of kaynaklar) {
    const ad = String(k.ad || "");
    const ilk = ad.split(/[\s,.;:]+/)[0];
    if (ilk && ilk.length >= 3) s.add(ilk.toLocaleLowerCase("tr"));
    for (const kis of ad.match(/\b[A-ZÇĞİÖŞÜ]{2,}[0-9]*\b/g) || []) {
      if (kis.length >= 3) s.add(kis.toLocaleLowerCase("tr"));
    }
  }
  return [...s];
}

// Ana konu şablonu — başlık grupları (başlık metninde aranır, h3/h4 dahil).
const HASTALIK_SABLON = {
  epidemiyoloji: /epidemiyoloji|sıklık|insidans|prevalans|yaygınlık/i,
  "etiyoloji/patofizyoloji": /etiyoloji|patofizyoloji|patogenez|mekanizma|neden|fizyoloji/i,
  klinik: /klinik|bulgu|semptom|belirti|tablo|tutulum/i,
  tanı: /tanı|tani|değerlendirme|laboratuvar|görüntüleme|test/i,
  "ayırıcı tanı": /ayırıcı|ayirici|ayrım|ayırt/i,
  tedavi: /tedavi|yönetim|yaklaşım|ilaç/i,
  "prognoz/evreleme": /prognoz|seyir|evre|risk|sağkalım|sınıfla/i,
  izlem: /izlem|takip|izleme|tarama/i,
  "özel gruplar": /gebe|yaşlı|geriatri|böbrek|kbh|karaciğer|çocuk|özel (grup|durum|popülasyon)/i,
  komplikasyon: /komplikasyon|acil|kriz/i,
};
const ILAC_SABLON = {
  mekanizma: /mekanizma|farmakodinami|etki/i,
  farmakokinetik: /farmakokinetik|emilim|dağılım|atılım|metabolizma/i,
  endikasyon: /endikasyon|kullanım alanı|klinik kullanım|spektrum/i,
  "doz ve ayar": /doz/i,
  "yan etki": /yan etki|advers|toksisite|güvenlik/i,
  etkileşim: /etkileşim/i,
  kontrendikasyon: /kontrendikasyon|uyarı|dikkat/i,
  "özel gruplar": /gebe|yaşlı|böbrek|karaciğer|çocuk|özel/i,
  izlem: /izlem|takip|izleme|tdm|düzey/i,
  "kanıt/çalışmalar": /çalışma|kanıt|deneme|karşılaştırma/i,
};

function basliklar(j) {
  const b = [];
  for (const s of j.sections || []) {
    if (s.heading) b.push(s.heading);
    const html = s.html || "";
    for (const m of html.matchAll(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/gi)) b.push(metne(m[1]));
  }
  // Türkçe katlama: /izlem/i "İzlem"i TUTMAZ (İ → i JS'in i bayrağıyla inmez). 1 Ara'da
  // diüretiklerin "12. İzlem" başlığı eksik sayıldı. Desenler küçük harfli, başlık tr-küçültülür.
  return b.map((h) => h.toLocaleLowerCase("tr"));
}

function olc(kok, nisanSecim, simdi) {
  const konuKok = path.join(kok, "content", "canonical");
  const kcDosya = path.join(kok, "content", "kaynakca.json");
  const kaynakca = fs.existsSync(kcDosya) ? JSON.parse(fs.readFileSync(kcDosya, "utf8")) : {};
  const tum = [];
  for (const b of fs.readdirSync(konuKok, { withFileTypes: true })) {
    if (!b.isDirectory()) continue;
    for (const f of fs.readdirSync(path.join(konuKok, b.name))) {
      if (!f.endsWith(".json")) continue;
      let j;
      try {
        j = JSON.parse(fs.readFileSync(path.join(konuKok, b.name, f), "utf8"));
      } catch {
        continue;
      }
      tum.push({ brans: b.name, slug: f.replace(/\.json$/, ""), j });
    }
  }
  const cocukSahibi = new Set(tum.map((t) => `${t.brans}/${(t.j.meta || {}).parent || ""}`));

  const sonuc = [];
  for (const { brans, slug, j } of tum) {
    const meta = j.meta || {};
    const nisan = meta.nisan;
    if (nisanSecim === "hepsi" ? !nisan : nisan !== nisanSecim) continue;

    // K1
    let kaynaklar = Array.isArray(meta.kaynaklar) ? meta.kaynaklar : [];
    let aile = false;
    if (!kaynaklar.length && meta.kaynakca && kaynakca[meta.kaynakca]) {
      kaynaklar = kaynakca[meta.kaynakca].kaynaklar || [];
      aile = true;
    }
    const say = { kilavuz: 0, kitap: 0, uptodate: 0, ozgun: 0 };
    let kilavuzYil;
    for (const k of kaynaklar) {
      const s = kaynakSinifla(k);
      say[s]++;
      if (s === "kilavuz") {
        const y = yilAl(k);
        if (y && (!kilavuzYil || y > kilavuzYil)) kilavuzYil = y;
      }
    }
    const toplam = kaynaklar.length;
    const eksikKaynak = [];
    if (say.kilavuz < ESIK.kilavuz) eksikKaynak.push("kılavuz/uzlaşı");
    if (say.kitap < ESIK.kitap) eksikKaynak.push("ders kitabı");
    if (say.uptodate < ESIK.uptodate) eksikKaynak.push("UpToDate");
    if (say.ozgun < ESIK.ozgun) eksikKaynak.push(`özgün yayın (${say.ozgun}/${ESIK.ozgun})`);
    if (toplam < ESIK.toplam) eksikKaynak.push(`toplam (${toplam}/${ESIK.toplam})`);
    const K1 = eksikKaynak.length === 0;

    // K2
    const ana = !meta.parent || cocukSahibi.has(`${brans}/${slug}`);
    const tumMetin = (j.sections || []).map((s) => metne(s.html || s.text || "")).join(" ");
    const kelime = kelimeSay(tumMetin);
    const bas = basliklar(j);
    const ilacPuani = Object.values(ILAC_SABLON).filter((d) => bas.some((h) => d.test(h))).length;
    const hastalikPuani = Object.values(HASTALIK_SABLON).filter((d) => bas.some((h) => d.test(h))).length;
    const sablonAdi = ilacPuani > hastalikPuani ? "ilaç" : "hastalık";
    const sablon = sablonAdi === "ilaç" ? ILAC_SABLON : HASTALIK_SABLON;
    const eksikBaslik = Object.entries(sablon)
      .filter(([, d]) => !bas.some((h) => d.test(h)))
      .map(([ad]) => ad);
    const kapsam = 1 - eksikBaslik.length / Object.keys(sablon).length;
    const K2 = ana
      ? kapsam >= ESIK.anaKapsam && kelime >= ESIK.anaKelime
      : kelime >= ESIK.altKelime;

    // rütbe tabanı
    const tabanAlti = !toplam || kelime < (ana ? ESIK.anaTaban : ESIK.altTaban);

    // K3
    const belirtec = belirtecAl(kaynaklar);
    let olculen = 0;
    let kaynaksiz = 0;
    const ornek = [];
    for (const s of j.sections || []) {
      if (OLCULMEYEN_BOLUM.test(s.heading || "")) continue;
      for (const t of maddeler(s.html || s.text || "")) {
        olculen++;
        if (!atifVarMi(t, belirtec)) {
          kaynaksiz++;
          if (ornek.length < 3) ornek.push(t.slice(0, 140));
        }
      }
    }
    const oran = olculen ? kaynaksiz / olculen : undefined;
    const K3 = olculen >= ESIK.atifMinOlcum ? oran <= ESIK.kaynaksizOran : null;

    // K4
    const headingler = (j.sections || []).map((s) => s.heading || "");
    // Depoda fark bölümü ÜÇ adla yazılıyor: "Kaynaklar Arası Fark" (144), "Kılavuzlar
    // Arası Fark" (50), "Kılavuzlar ve Kaynaklar Arası Fark" (5). Yalnız ilkini arayan
    // ölçüt 55 sayfada K4'ü haksız düşürüyordu (2 Ara, asetazolamidde ölçüldü).
    const FARK = /(kaynaklar|kılavuzlar|kilavuzlar)[^<]{0,24}arası fark/i;
    const fark = headingler.some((h) => FARK.test(h)) || FARK.test(tumMetin);
    const tablo = headingler.some((h) => /çalışma tablosu/i.test(h));
    const K4 = fark && tablo;

    // K5
    const iso = isoTarih(meta.updatedAt);
    const gun = iso ? Math.floor((simdi - Date.parse(iso + "T00:00:00Z")) / 864e5) : undefined;
    const yil = new Date(simdi).getUTCFullYear();
    const K5 =
      gun !== undefined && gun <= ESIK.gun && kilavuzYil !== undefined && yil - kilavuzYil <= ESIK.kilavuzYas;

    const kriter = { K1, K2, K3, K4, K5 };
    const gecen = Object.values(kriter).filter((v) => v === true).length;
    sonuc.push({
      yol: `${brans}/${slug}`,
      nisan,
      tip: ana ? "ana" : "alt",
      sablon: sablonAdi,
      kelime,
      tabanAlti,
      kaynak: { ...say, toplam, aile },
      kilavuzYil,
      eksikKaynak,
      kapsam: Math.round(kapsam * 100),
      eksikBaslik: ana ? eksikBaslik : [],
      atif: { olculen, kaynaksiz, oran: oran === undefined ? null : Math.round(oran * 1000) / 10, ornek },
      fark,
      tablo,
      updatedAt: meta.updatedAt || null,
      gun: gun === undefined ? null : gun,
      kriter,
      gecen,
    });
  }
  sonuc.sort((a, b) => a.gecen - b.gecen || a.yol.localeCompare(b.yol, "tr"));
  return sonuc;
}

const isaret = (v) => (v === true ? "✓" : v === false ? "✗" : "?");

function ozet(sonuc) {
  const dag = [0, 0, 0, 0, 0, 0];
  for (const s of sonuc) dag[s.gecen]++;
  const kr = ["K1", "K2", "K3", "K4", "K5"].map((k) => {
    const g = sonuc.filter((s) => s.kriter[k] === true).length;
    const o = sonuc.filter((s) => s.kriter[k] === null).length;
    return `${k} ${g}/${sonuc.length}${o ? ` (ölçülemedi ${o})` : ""}`;
  });
  const eksik = {};
  for (const s of sonuc) for (const e of s.eksikKaynak) {
    const ad = e.replace(/ \(.*\)$/, "");
    eksik[ad] = (eksik[ad] || 0) + 1;
  }
  return { dag, kr, eksik };
}

function markdown(sonuc, nisanSecim) {
  const { dag, kr, eksik } = ozet(sonuc);
  const L = [];
  L.push(`# Amiral ölçümü — ${new Date().toISOString().slice(0, 10)}`);
  L.push("");
  L.push(`Ölçülen sayfa: **${sonuc.length}** (nişan: ${nisanSecim}). Kapı değil, rapor. K6 (bağımsız doğrulama) ve K7 (kullanıcı onayı) **ölçülmedi** — hiçbir sayfa 7/7 değildir.`);
  L.push("");
  L.push("## Dağılım (geçilen nesnel kriter, 5 üzerinden)");
  L.push("");
  L.push("| geçen | sayfa |");
  L.push("|---|---|");
  for (let i = 5; i >= 0; i--) L.push(`| ${i}/5 | ${dag[i]} |`);
  L.push("");
  L.push("Kriter başına: " + kr.join(" · "));
  L.push("");
  L.push("Eksik kaynak türü (sayfa sayısı): " + Object.entries(eksik).map(([k, v]) => `${k} ${v}`).join(" · "));
  L.push("");
  L.push("## Eşikler");
  L.push("");
  L.push("```");
  L.push(JSON.stringify(ESIK));
  L.push("```");
  L.push("");
  L.push("## Sayfalar (en zayıftan)");
  L.push("");
  L.push("| sayfa | tip | kelime | Kılv/Kitap/UTD/Özgün | kılv. yılı | kaynaksız madde | K1 | K2 | K3 | K4 | K5 | eksik |");
  L.push("|---|---|---|---|---|---|---|---|---|---|---|---|");
  for (const s of sonuc) {
    const k = s.kaynak;
    const eks = [
      ...s.eksikKaynak,
      ...(s.eksikBaslik.length ? [`başlık: ${s.eksikBaslik.join(", ")}`] : []),
      ...(!s.fark ? ["fark bölümü"] : []),
      ...(!s.tablo ? ["çalışma tablosu"] : []),
    ].join("; ");
    L.push(
      `| ${s.yol} | ${s.tip}/${s.sablon} | ${s.kelime} | ${k.kilavuz}/${k.kitap}/${k.uptodate}/${k.ozgun}${k.aile ? " (aile)" : ""} | ${s.kilavuzYil || "—"} | ${s.atif.kaynaksiz}/${s.atif.olculen} | ${isaret(s.kriter.K1)} | ${isaret(s.kriter.K2)} | ${isaret(s.kriter.K3)} | ${isaret(s.kriter.K4)} | ${isaret(s.kriter.K5)} | ${eks || "—"} |`
    );
  }
  L.push("");
  L.push("## Ölçütün sınırları");
  L.push("");
  L.push("- Kılavuz adından tanınır; adı kılavuz demeyen kılavuz \"özgün\" sayılır.");
  L.push("- Atıf varlığı ölçülür, DOĞRULUĞU değil (K6).");
  L.push("- Alt konuda başlık kapsamı ölçülmez — rakibin içindekilerine karşı elle yapılır.");
  L.push("- Kelime eşiği derinliğin vekilidir, kendisi değil.");
  return L.join("\n") + "\n";
}

// ---------------- negatif kontrol
function negatif() {
  const hatalar = [];
  const bekle = (kosul, mesaj) => {
    if (!kosul) hatalar.push(mesaj);
  };

  // 0) tarih tablosu uygulamanınkiyle aynı mı (iki gerçeklik nöbeti)
  const jsonld = fs.readFileSync(path.join(__dirname, "..", "lib", "jsonld.tsx"), "utf8");
  const blok = (jsonld.match(/const AY_NO[^{]*\{([\s\S]*?)\};/) || [])[1] || "";
  const uyg = {};
  for (const m of blok.matchAll(/([a-zçğıöşü_]+):\s*(\d+)/g)) if (!m[1].endsWith("_")) uyg[m[1]] = Number(m[2]);
  bekle(Object.keys(uyg).length > 30, `jsonld AY_NO okunamadı (${Object.keys(uyg).length} anahtar)`);
  for (const [k, v] of Object.entries(uyg)) bekle(AY_NO[k] === v, `AY_NO ayrıştı: ${k}`);
  for (const [k, v] of Object.entries(AY_NO)) bekle(uyg[k] === v, `AY_NO fazlası: ${k}`);

  const kok = fs.mkdtempSync(path.join(os.tmpdir(), "amiral-olcum-"));
  try {
    const d = path.join(kok, "content", "canonical", "test");
    fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(path.join(kok, "content", "kaynakca.json"), "{}");
    const atifli = (n) =>
      Array.from({ length: n }, (_, i) => `<li>Bu madde klinik bir iddia taşıyan yeterince uzun bir cümledir ve numarası ${i} olarak yazılmıştır (Braunwald 13, Bölüm 57).</li>`).join("");
    const atifsiz = (n) =>
      Array.from({ length: n }, (_, i) => `<li>Bu madde klinik bir iddia taşıyan yeterince uzun bir cümledir ama kaynağı yoktur numara ${i}.</li>`).join("");
    const dolgu = "<p>" + "kelime ".repeat(3200) + "(Braunwald 2026)</p>";
    const iyiKaynak = [
      { ad: "2023 ESC Guidelines for cardiomyopathies. Eur Heart J 2023", yil: 2023, tur: "makale" },
      { ad: "Braunwald's Heart Disease, 13. baskı, Bölüm 57", yil: 2026, tur: "kitap" },
      { ad: "Colucci WS. Cardiogenic shock. UpToDate", yil: 2026, tur: "uptodate" },
      { ad: "Maurer MS. Tafamidis treatment. N Engl J Med 2018", yil: 2018, tur: "makale" },
      { ad: "Gillmore JD. Acoramidis. N Engl J Med 2024", yil: 2024, tur: "makale" },
    ];
    const bugunTr = (() => {
      const t = new Date();
      const ay = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"][t.getMonth()];
      return `${t.getDate()} ${ay} ${t.getFullYear()}`;
    })();
    const bolumler = (atifHtml) => [
      { heading: "Epidemiyoloji", html: atifHtml },
      { heading: "Patofizyoloji", html: dolgu },
      { heading: "Klinik Bulgular", html: "<p>x</p>" },
      { heading: "Tanı", html: "<p>x</p>" },
      { heading: "Ayırıcı Tanı", html: "<p>x</p>" },
      { heading: "Tedavi", html: "<p>x</p>" },
      { heading: "Prognoz", html: "<p>x</p>" },
      { heading: "12. İzlem", html: "<p>x</p>" },
      { heading: "Gebelik ve Yaşlı", html: "<p>x</p>" },
      { heading: "Komplikasyonlar", html: "<p>x</p>" },
      { heading: "🎯 Pratikte Akılda Kalacaklar", html: `<ul>${atifsiz(20)}</ul>` },
      { heading: "Çalışma Tablosu", html: "<table><tr><td>a</td></tr></table>" },
      { heading: "Kaynaklar Arası Fark", html: "<p>fark</p>" },
    ];
    const yaz = (ad, meta, sections) =>
      fs.writeFileSync(path.join(d, ad + ".json"), JSON.stringify({ meta: { nisan: "amiral", ...meta }, sections }));

    yaz("iyi", { updatedAt: bugunTr, kaynaklar: iyiKaynak }, bolumler(`<ul>${atifli(19)}</ul><div><h4>Klinikte</h4><ul>${atifsiz(8)}</ul></div>`));
    yaz("atifsiz", { updatedAt: bugunTr, kaynaklar: iyiKaynak }, bolumler(`<ul>${atifli(15)}${atifsiz(5)}</ul>`));
    // içerik kutusu (adı özet değil) ÖLÇÜLÜR; köşeli parantez atıfı tanınır
    yaz("kutu-icerik", { updatedAt: bugunTr, kaynaklar: iyiKaynak }, bolumler(`<div><h4>Ortak hedef</h4><ul>${atifsiz(4)}</ul></div><ul>${atifli(10).replace(/\(Braunwald 13, Bölüm 57\)/g, "[UpToDate Colucci]")}</ul>`));
    yaz("tek-kaynak", { updatedAt: bugunTr, kaynaklar: [iyiKaynak[1]] }, bolumler(`<ul>${atifli(20)}</ul>`));
    yaz("eski", { updatedAt: "1 Oca 2020", kaynaklar: iyiKaynak.map((k) => (k.tur === "makale" && /Guideline/.test(k.ad) ? { ...k, ad: "2012 ESC Guidelines", yil: 2012 } : k)) }, bolumler(`<ul>${atifli(20)}</ul>`));
    yaz("farksiz", { updatedAt: bugunTr, kaynaklar: iyiKaynak }, bolumler(`<ul>${atifli(20)}</ul>`).filter((s) => !/Fark/.test(s.heading)));
    // fark bölümünün öteki iki adı da tanınmalı (depoda 50 + 5 sayfa)
    yaz("fark-kilavuz", { updatedAt: bugunTr, kaynaklar: iyiKaynak }, bolumler(`<ul>${atifli(20)}</ul>`).map((s) => (/Fark/.test(s.heading) ? { ...s, heading: "Kılavuzlar Arası Fark" } : s)));
    yaz("fark-ikisi", { updatedAt: bugunTr, kaynaklar: iyiKaynak }, bolumler(`<ul>${atifli(20)}</ul>`).map((s) => (/Fark/.test(s.heading) ? { ...s, heading: "Kılavuzlar ve Kaynaklar Arası Fark" } : s)));
    yaz("kisa", { updatedAt: bugunTr, kaynaklar: iyiKaynak }, [{ heading: "Tanı", html: `<ul>${atifli(3)}</ul>` }]);
    yaz("kaynaksiz-uzun", { updatedAt: bugunTr }, bolumler(`<ul>${atifli(20)}</ul>`));
    yaz("tegmen-sayfa", { nisan: "tegmen", updatedAt: bugunTr, kaynaklar: iyiKaynak }, bolumler(`<ul>${atifli(20)}</ul>`));

    const s = Object.fromEntries(olc(kok, "amiral", Date.now()).map((x) => [x.yol.split("/")[1], x]));
    const ki = s["kutu-icerik"];
    bekle(ki && ki.atif.olculen === 15 && ki.atif.kaynaksiz === 4, `kutu-icerik: içerik kutusu ölçülmeli, köşeli atıf tanınmalı (${ki && JSON.stringify(ki.atif)})`);
    bekle(Object.keys(s).length === 10, `amiral sayısı 10 olmalı: ${Object.keys(s).length} (teğmen ayıklanmalı)`);
    const i = s.iyi;
    bekle(i && i.gecen === 5, `iyi 5/5 olmalı: ${i && JSON.stringify(i.kriter)} eksik=${i && i.eksikKaynak} baslik=${i && i.eksikBaslik}`);
    // 19 atıflı madde + Patofizyoloji'deki atıflı dolgu paragrafı = 20; kutudaki 8 ve Akılda'daki 20 atıfsız ölçülmemeli
    bekle(i && !i.eksikBaslik.includes("izlem"), `'12. İzlem' başlığı tanınmalı (Türkçe İ katlaması): eksik=${i && i.eksikBaslik}`);
    bekle(i && i.atif.olculen === 20 && i.atif.kaynaksiz === 0, `iyi: özet kutusu ve Akılda bölümü ölçülmemeli (${i && JSON.stringify(i.atif)})`);
    bekle(s.atifsiz && s.atifsiz.kriter.K3 === false && s.atifsiz.atif.kaynaksiz === 5, `atifsiz K3 düşmeli (${s.atifsiz && JSON.stringify(s.atifsiz.atif)})`);
    bekle(s["tek-kaynak"] && s["tek-kaynak"].kriter.K1 === false, "tek kaynak K1 düşmeli");
    bekle(s.eski && s.eski.kriter.K5 === false && s.eski.kilavuzYil === 2012, `eski K5 düşmeli (${s.eski && s.eski.gun} gün, kılavuz ${s.eski && s.eski.kilavuzYil})`);
    bekle(s.farksiz && s.farksiz.kriter.K4 === false, "fark bölümsüz K4 düşmeli");
    bekle(s["fark-kilavuz"] && s["fark-kilavuz"].fark === true, "'Kılavuzlar Arası Fark' tanınmalı");
    bekle(s["fark-ikisi"] && s["fark-ikisi"].fark === true, "'Kılavuzlar ve Kaynaklar Arası Fark' tanınmalı");
    bekle(s.kisa && s.kisa.kriter.K3 === null && s.kisa.kriter.K2 === false, `kısa: K3 ölçülemedi, K2 düşmeli (${s.kisa && JSON.stringify(s.kisa.kriter)})`);
    bekle(s.kisa && s.kisa.tabanAlti === true, "kısa sayfa rütbe tabanının altında sayılmalı");
    bekle(s.iyi && s.iyi.tabanAlti === false, "iyi sayfa rütbe tabanının altında SAYILMAMALI");
    bekle(s["kaynaksiz-uzun"] && s["kaynaksiz-uzun"].tabanAlti === true, "kaynaksız uzun sayfa rütbe tabanının altında sayılmalı");
    bekle(atifVarMi("Braunwald 13: kardiyojenik şokta laktat yükselir ve bu cümle uzundur", ["braunwald"]), "cümle başı 'Ad 13:' atıf sayılmalı");
    bekle(!atifVarMi("Braunwald okulunun yaklaşımı burada kaynak göstermeden anlatılıyor", ["braunwald"]), "numarasız ad geçişi atıf sayılmamalı");
    bekle(kaynakSinifla({ ad: "KDIGO 2024 Clinical Practice Guideline for CKD", tur: "makale" }) === "kilavuz", "KDIGO kılavuz sayılmalı");
    bekle(kaynakSinifla({ ad: "Zuhur SS. External Validation of the GREAT Score in Turkish Patients with Graves Disease", tur: "makale" }) === "ozgun", "'Turkish' kılavuz sayılmamalı (ish)");
    bekle(kaynakSinifla({ ad: "Heidari S. Linezolid pharmacokinetics: a systematic review for the best clinical practice", tur: "makale" }) === "ozgun", "'best clinical practice' kılavuz sayılmamalı");
    bekle(kaynakSinifla({ ad: "Kahaly GJ. 2018 European Thyroid Association Guideline for Graves hyperthyroidism", tur: "makale" }) === "kilavuz", "ETA kılavuzu tanınmalı");
    bekle(kaynakSinifla({ ad: "Wiviott SD. Prasugrel versus clopidogrel. N Engl J Med 2007", tur: "makale" }) === "ozgun", "RCT özgün sayılmalı");
  } finally {
    fs.rmSync(kok, { recursive: true, force: true });
  }
  if (hatalar.length) {
    console.error("NEGATİF KONTROL DÜŞTÜ:\n  " + hatalar.join("\n  "));
    process.exit(1);
  }
  console.log("negatif kontrol: tüm tohumlar beklendiği gibi (tarih tablosu uygulamayla aynı)");
}

if (argv.includes("--negatif")) {
  negatif();
} else {
  const kok = arg("--kok") || path.join(__dirname, "..");
  const nisanSecim = arg("--nisan") || "amiral";
  const sonuc = olc(kok, nisanSecim, Date.now());
  if (!sonuc.length) {
    // ayrıştırmaya dayanan ölçüm boş sonucu meşru saymaz
    console.error(`HİÇ SAYFA ÖLÇÜLMEDİ (nişan: ${nisanSecim}, kök: ${kok}) — ayrıştırma bozuk olabilir`);
    process.exit(1);
  }
  const { dag, kr, eksik } = ozet(sonuc);
  console.log(`ölçülen sayfa: ${sonuc.length} (nişan: ${nisanSecim})`);
  console.log("geçilen nesnel kriter (5/5 → 0/5): " + [5, 4, 3, 2, 1, 0].map((n) => `${n}:${dag[n]}`).join("  "));
  console.log(kr.join(" · "));
  console.log("eksik kaynak türü: " + Object.entries(eksik).map(([k, v]) => `${k} ${v}`).join(" · "));
  console.log("K6 bağımsız doğrulama · K7 kullanıcı onayı: ÖLÇÜLMEDİ");
  const alt = sonuc.filter((x) => x.tabanAlti);
  console.log(`rütbe tabanının altında: ${alt.length}` + alt.map((x) => `\n  ${x.yol} (${x.nisan}, ${x.kelime} kelime, ${x.kaynak.toplam} kaynak)`).join(""));
  const r = arg("--rapor");
  if (r) {
    fs.writeFileSync(r, markdown(sonuc, nisanSecim));
    console.log("rapor: " + r);
  }
  const js = arg("--json");
  if (js) {
    fs.writeFileSync(js, JSON.stringify(sonuc, null, 1));
    console.log("json: " + js);
  }
}

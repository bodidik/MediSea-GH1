//"C:\Users\hucig\Medknowledge\web\app\(site)\topics\[slug]\[topicSlug]\page.tsx"
import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import YoneticiDuzenleyici from "@/components/topics/YoneticiDuzenleyici";
import { JsonLd, konuSemasi, kirintiSemasi, isoTarih } from "@/lib/jsonld";
import { tarihYazisi } from "@/app/lib/tarih";
import { slugCoz } from "@/lib/slug";
import { basliklariDuzenle, bolumKimlikleri } from "@/app/lib/baslik";
import { tabloKaydir } from "@/app/lib/tablo";
import KaydirDurumu from "@/app/components/KaydirDurumu";
import BasaDon from "@/app/components/BasaDon";
import OkumaGezgini from "@/app/components/OkumaGezgini";
import SekilOynat from "@/app/components/SekilOynat";
import { sekilKaydir } from "@/app/lib/sekil";
import RotaCizgisi from "@/app/components/RotaCizgisi";
import { DalgaCizgisi, DumenSimgesi } from "@/app/components/DenizSusu";
import { gorunurlukRozeti } from "@/app/lib/gorunurluk";
import { premiumBransSlug } from "@/lib/premium-brans";
import { kisaltmaAc } from "@/app/lib/kisaltma";
import { kavsakBagla } from "@/app/lib/kavsak";
import { getSpecialty } from "@/app/lib/specialties";
import ilgiliIndex from "@/content/ilgili-index.json";
import aracKonuIndex from "@/content/arac-konu.json";
import { ebeveynleriCoz } from "@/lib/slug-eslestir";
import { htmlKapat } from "@/lib/icerik-html";
import { kaynaklariAl, kaynakcaAl } from "@/lib/kaynaklar";
import KaynakListesi from "@/app/components/KaynakListesi";
import KaynakcaBlogu from "@/app/components/KaynakcaBlogu";
import PdfIndir from "@/app/components/PdfIndir";
import AmiralNisani from "@/app/components/AmiralNisani";
import { hazirlaniyorMu } from "@/lib/hazirlaniyor";

/**
 * force-dynamic KALDIRILDI, yerine ISR.
 *
 * Konu içeriği dosya sisteminden geliyor ve yalnızca dağıtımda ya da yönetici
 * düzenlemesiyle değişiyor; her istekte yeniden üretmenin karşılığı yok.
 * Dinamikken 411 konu sayfasının hiçbiri CDN'e girmiyordu (x-vercel-cache hep
 * MISS). Sayfa hızı arama sıralamasına giren bir etken, üstelik açık taraf
 * huninin girişi.
 *
 * Düzenleme sonrası anında tazeleme için /api/revalidate ucu zaten var
 * (REVALIDATE_SECRET ile korunuyor); süre dolmasını beklemeye gerek yok.
 *
 * Sayfanın oturuma bağlı hiçbir parçası kalmadı: yönetici düzenleyicisi
 * istemcide yetki sorup kendini gösteriyor.
 */
export const revalidate = 3600;

/**
 * Yalnızca `revalidate` vermek yetmedi: dinamik segment derlemede önceden
 * üretilmediği sürece Vercel sayfayı CDN'e almıyor, ölçümde x-vercel-cache
 * hep MISS kalıyordu. Görünür konular derlemede üretiliyor.
 *
 * Gizli konular listeye alınmıyor — sayfaları hâlâ adresle açılabilir, sadece
 * ilk istekte üretilirler (dynamicParams varsayılanı). Aynı şekilde sonradan
 * eklenen bir konu da derlemeyi beklemez.
 */
export async function generateStaticParams() {
  const cikti: { slug: string; topicSlug: string }[] = [];
  try {
    const kok = path.join(process.cwd(), "content", "canonical");
    for (const brans of fs
      .readdirSync(kok, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)) {
      const dizin = path.join(kok, brans);
      for (const dosya of fs.readdirSync(dizin).filter((f) => f.endsWith(".json"))) {
        try {
          const veri = JSON.parse(fs.readFileSync(path.join(dizin, dosya), "utf-8"));
          if (veri?.meta?.hidden === true) continue;
          cikti.push({ slug: brans, topicSlug: dosya.replace(/\.json$/, "") });
        } catch {
          // Bozuk dosya derlemeyi düşürmesin; o sayfa istek anında üretilir.
        }
      }
    }
  } catch {
    // İçerik okunamazsa hiçbir sayfa önceden üretilmez, hepsi istek anında.
  }
  return cikti;
}

function konuOku(slug: string, topicSlug: string): any | null {
  try {
    const yol = path.join(process.cwd(), "content", "canonical", slug, `${topicSlug}.json`);
    return JSON.parse(fs.readFileSync(yol, "utf-8"));
  } catch {
    return null;
  }
}

/** HTML'i düz metne indirger; arama sonucunda görünecek özet buradan çıkıyor. */
/**
 * Arama sonucunda görünecek özeti çıkarır.
 *
 * Uyarı/künye bölümleri ATLANIR. Ölçüldü: 11 konu sayfası arama sonucunda
 * birebir aynı açıklamayı gösteriyordu ve o açıklama konuyu değil, sayfanın
 * taslak olduğunu anlatan uyarıyı içeriyordu ("⚠️ Klinik Uyarı: Bu modül…").
 * Yani o sayfalar Google'da kendilerini tıbbi konuyla değil, taslak
 * uyarısıyla tanıtıyordu — hem birbirinin kopyası hem de yanlış vaat.
 *
 * Bölümün KENDİSİNE dokunulmuyor; sayfada olduğu gibi duruyor. Yalnızca
 * özet üretiminden çıkarılıyor.
 */
function uyariBolumuMu(bolum: any): boolean {
  const baslik = String(bolum?.heading ?? bolum?.title ?? "");
  // 🤖 ile başlayan bölümler taslak künyesi; ⚠️ olanlar klinik uyarı kartı.
  return /^\s*(🤖|⚠️|⚠)/u.test(baslik);
}

/**
 * HTML VARLIKLARINI ÇÖZ — bir dönem hepsi BOŞLUKLA değiştiriliyordu.
 *
 * `&[a-z]+;` → " " kuralı iki şeyi birden bozuyordu: karakteri siliyor
 * (`&ge;` → " ", yani "kalsiyum ≥ 12" → "kalsiyum   12") ve kelimeyi
 * ikiye bölüyordu (`hasta&apos;nın` → "hasta nın"). Sayısal varlıklar
 * (`&#60;`) ise hiç ele alınmıyordu.
 *
 * İçerikte ölçüldü: **1195 adlı, 10 sayısal** varlık — en sıkları
 * `&apos;` 263 · `&quot;` 208 · `&lt;` 167 · `&ge;` 161.
 *
 * Gövde `dangerouslySetInnerHTML` ile basıldığı için EKRANDA doğru
 * görünüyordu; kusur yalnızca buradan üretilen meta açıklamada — yani
 * arama sonucunda görünen metinde.
 *
 * Tanınmayan adlı varlık BOŞLUKLA değil KALDIRILARAK atılıyor: boşluk
 * kelimeyi ikiye bölüyor, kaldırma en fazla bir karakter eksiltiyor.
 */
const VARLIK: Record<string, string> = {
  apos: "'", quot: '"', amp: "&", lt: "<", gt: ">", nbsp: " ",
  ge: "≥", le: "≤", plusmn: "±", times: "×", cong: "≅", plus: "+",
  percnt: "%", deg: "°", micro: "µ", mu: "μ",
  alpha: "α", beta: "β", gamma: "γ", kappa: "κ",
  bull: "•", middot: "·", rarr: "→", ndash: "–", mdash: "—",
};

function varlikCoz(s: string): string {
  return s
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-zA-Z]+);/g, (_, ad) => VARLIK[ad.toLowerCase()] ?? "");
}

function ozetCikar(veri: any, sinir = 155): string {
  const hazir = veri?.summary || veri?.meta?.summary;
  const kaynak =
    hazir ||
    (Array.isArray(veri?.sections)
      ? veri.sections
          .filter((s: any) => !uyariBolumuMu(s))
          .map((s: any) => s?.text || s?.html || "")
          .join(" ")
      : "");

  /*
   * SIRA ÖNEMLİ: önce ETİKET, sonra VARLIK.
   *
   * Ters sırada `&lt;` önce "<" olur ve etiket süzgeci ondan sonraki metni
   * yer. İçerikte 167 `&lt;` ve 139 `&gt;` var, yani bu kuramsal değil.
   */
  const duz = varlikCoz(String(kaynak).replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    /*
     * ETİKET BOŞLUKLA DEĞİŞTİRİLİYOR ve noktalamadan önce boşluk bırakıyor.
     *
     * Ölçüldü (canlı, 25 konu): açıklamaların **5'i** böyleydi —
     * "Primer Adrenal Yetmezlik (Addison Hastalığı) , adrenal korteksin…"
     * Kaynak `<strong>…</strong>, adrenal` ve süzgeç etiketin yerine boşluk
     * koyuyor. Arama sonucunda görünen metin bu.
     *
     * Yalnızca Türkçede ÖNÜNE boşluk almayan işaretler düzeltiliyor; `%`
     * bilerek DIŞARIDA (Türkçede sayıdan önce gelir: "%20").
     */
    .replace(/\s+([,.;:!?)])/g, "$1")
    .replace(/(\()\s+/g, "$1")
    .trim();

  if (duz.length <= sinir) return duz;
  // Kelimenin ortasında kesme: son boşluktan kırp.
  const kirpik = duz.slice(0, sinir);
  return kirpik.slice(0, kirpik.lastIndexOf(" ")).trimEnd() + "…";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; topicSlug: string }>;
}): Promise<Metadata> {
  // Parametre yüzde-kodlu geliyor; dosya adına çevrilmeden okunamaz (lib/slug.ts).
  const { slug: hamSlug, topicSlug: hamKonu } = await params;
  const slug = slugCoz(hamSlug);
  const topicSlug = slugCoz(hamKonu);
  const veri = konuOku(slug, topicSlug);

  if (!veri) return { title: "Konu bulunamadı", robots: { index: false, follow: false } };

  const baslik = veri.title || topicSlug.replace(/-/g, " ");
  const aciklama = hazirlaniyorMu(veri) ? "" : ozetCikar(veri);
  const yol = `/topics/${slug}/${topicSlug}`;

  /**
   * GİZLİ KONU ARAMA MOTORUNA KAPALI — iki mekanizma aynı niyeti taşımalı.
   *
   * `meta.hidden` bugüne kadar ÜÇ yerde uygulanıyordu: site haritası,
   * `generateStaticParams` ve branş listeleri. Dördüncü yerde — robots
   * meta'sında — UYGULANMIYORDU.
   *
   * ÖLÇÜLDÜ (canlı, değişiklikten önce): 46 gizli konunun sayfaları
   * `index, follow` ile ve TAM GÖVDEYLE basılıyordu
   * (`feokromositoma-ve-paraganglioma` 45 KB, `hipertiroidi-ve-graves-
   * hastaligi` 20 KB). Kıyas: `/guidelines` haritadan çıkarılmış VE
   * `noindex, follow` — deponun kendi emsali.
   *
   * "Nasıl bulunur ki" savunması ölçümle çürüdü: GÖRÜNÜR bir konunun
   * içeriğinden gizli bir konuya bağlantı VAR
   * (`subklinik-tiroid-hastaliklari` -> `hipertiroidi-ve-graves-hastaligi`),
   * yani taranabilir bir yol açık.
   *
   * Bedeli ÇİFT İÇERİK: gizli başlıklarla görünür başlıklar arasında 14
   * örtüşme ölçüldü (`adrenal-medulla-hastaliklari` [gizli] ~
   * `adrenal-bez-hastaliklari` / `adrenal-korteks-hastaliklari`). Yani
   * yayımlanmamış sayfalar kanonik sayfalarla yarışıyordu.
   *
   * `follow` bilerek korunuyor (`/guidelines` de öyle): sayfa dizine
   * girmiyor ama içindeki bağlantılar izlenmeye devam ediyor. Sayfa
   * 404'e ÇEVRİLMİYOR — adresle erişim bilinçli bir karar (bkz.
   * `generateStaticParams` notu) ve paylaşılmış bağlantılar kırılmamalı.
   */
  // Hazırlanıyor konusu: taslak metin özete de, arama motoruna da sızmasın.
  const hazirlaniyor = hazirlaniyorMu(veri);
  const gizli = veri?.meta?.hidden === true || hazirlaniyor;

  return {
    title: baslik,
    description: aciklama || undefined,
    keywords: Array.isArray(veri?.meta?.tags) ? veri.meta.tags : undefined,
    /**
     * KOŞULLU YAYILIM ŞART — `robots: undefined` yazmak MİRASI SİLİYOR.
     *
     * İlk denemede `robots: gizli ? {...} : undefined` yazıldı ve A/B ölçümü
     * yakaladı: değişiklikten ÖNCE görünür konu sayfasında robots meta'sı
     * VARDI (kök düzenden gelen `index, follow`), SONRA hiç yoktu.
     * Next, anahtarı `undefined` değerle görünce "miras al" değil "bu alanı
     * kaldır" diye yorumluyor.
     *
     * Davranışsal etkisi küçüktü (meta yoksa tarayıcı zaten indeksler) ama
     * niyet edilmemiş bir değişiklikti. Anahtar artık YALNIZCA gizli konuda
     * ekleniyor; görünür konular kökün varsayılanını miras almaya devam
     * ediyor.
     */
    ...(gizli ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: yol },
    openGraph: {
      type: "article",
      title: baslik,
      description: aciklama || undefined,
      url: yol,
    },
  };
}

export default async function TopicDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string; topicSlug: string }> 
}) {
  const { slug: hamSlug, topicSlug: hamKonu } = await params;
  const slug = slugCoz(hamSlug);
  const topicSlug = slugCoz(hamKonu);
  const branchDir = path.join(process.cwd(), "content", "canonical", slug);
  const filePath = path.join(branchDir, `${topicSlug}.json`);

  if (!fs.existsSync(filePath)) return notFound();

  // 1. Ana Dosyayı Oku
  // Bozuk TEK bir içerik dosyası bütün rotayı 500'e düşürmemeli. Ayrıştırma
  // düşerse sayfa ayakta kalır: künye, alt başlıklar ve kenar çubuğu çalışmaya
  // devam eder, içerik yerine dürüst bir hata kartı gösterilir.
  let rawData: any = {};
  let okumaHatasi: string | null = null;
  try {
    rawData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch (e) {
    okumaHatasi = e instanceof Error ? e.message : String(e);
    console.error(`[konu] ${slug}/${topicSlug}.json ayrıştırılamadı:`, okumaHatasi);
  }

  /**
   * Kısaltmalar ilk kullanımda açılımıyla veriliyor (app/lib/kisaltma.ts).
   *
   * Küme burada kuruluyor ve ÖZETTEN başlayıp bölümlere taşınıyor, çünkü
   * "ilk kullanım" okuma sırasına göre olmalı: sayfada özet bölümlerin
   * ÜSTÜNDE basılıyor. Küme bölüm başına kurulsaydı aynı açılım her blokta
   * tekrar çıkardı.
   *
   * Başlık (`title`) bilerek DIŞARIDA: sayfa başlığını yeniden yazmak
   * künyeyi, sekme adını ve paylaşım kartını da değiştirirdi.
   */
  const gorulenKisaltmalar = new Set<string>();

  /** Kavşak terimi bağları (app/lib/kavsak.ts) — aynı "sayfa başına ilk geçiş" kuralı, hedef bazında. */
  const gorulenKavsaklar = new Set<string>();

  /**
   * Tablo bölgelerinin adları SAYFA ömrü boyunca benzersiz olmalı: aynı ad
   * iki landmark'a verilirse ekran okuyucu ikisini ayırt edemiyor. Küme
   * bölüm bölüm dolduğu için `gorulenKisaltmalar` gibi burada tutuluyor.
   */
  const kullanilanTabloAdlari = new Set<string>();

  // Taslak gövde gösterilmez; özet ve bölümler boş, yerine kart (lib/hazirlaniyor.ts).
  const hazirlaniyor = hazirlaniyorMu(rawData);

  const topicItem = {
    slug: topicSlug,
    branch: slug,
    title: rawData.title || topicSlug.replace(/-/g, " "),
    summary: hazirlaniyor ? "" : kisaltmaAc(rawData.summary || rawData.meta?.summary || "", gorulenKisaltmalar),
    parent: rawData.meta?.parent || null,
    sections: !hazirlaniyor && Array.isArray(rawData.sections)
      ? rawData.sections.map((s: any) => ({
          heading: s.heading || s.title || "Başlıksız Blok",
          // basliklariDuzenle: icerik HTML'i h4 ile basliyor ama bolum
          // basligi h2 -- araya h3 girmedigi icin 240 konuda 907 duzey
          // atlamasi olusuyordu (bkz. app/lib/baslik.ts).
          // tabloKaydir: icerikteki tablolar klavyeyle kaydirilamiyordu;
          // sarmalayicisi olmayan 14 tablo ise okuma kartinda KIRPILIYOR
          // ve kolonlari hicbir girdi kipiyle ulasilamiyordu
          // (bkz. app/lib/tablo.ts). Yalnizca NITELIK ekliyor, metni
          // degistirmiyor -- vurgu ofsetleri bu yuzden kaymiyor.
          html: tabloKaydir(
            basliklariDuzenle(
              // htmlKapat: kapatılmamış biçim etiketi kabın DIŞINA sızmasın
              // (gerekçe ve ölçüm lib/icerik-html.ts). Metni değiştirmez.
              kavsakBagla(
                kisaltmaAc(sekilKaydir(htmlKapat(s.text || s.html || "")), gorulenKisaltmalar),
                gorulenKavsaklar,
                `${slug}/${topicSlug}`
              )
            ),
            {
              bolumBasligi: s.heading || s.title || "",
              kullanilanAdlar: kullanilanTabloAdlari
            }
          ),
          visibility: s.visibility || "V"
        }))
      : []
  };

  /**
   * SAYFA İÇİ GEZİNME — uzun konularda.
   *
   * ÖLÇÜLDÜ (canlı, 390px genişlik, en uzun konu): belge yüksekliği
   * 26 803px = **31.8 ekran**, 15 `h2` + 17 `h3`, sayfa içi çapa **SIFIR** ve
   * başlıkların hiçbirinde `id` YOK. "Tedavi" bölümünü arayan okuyucu 30 ekran
   * kaydırmak zorundaydı; bir bölüme bağlantı vermek ya da yer imi koymak
   * imkânsızdı. (`TableOfContents.tsx` depoda duruyor ama ölü kod — sıfır içe
   * aktaran, belgede kayıtlı.)
   *
   * Kimlikler HER konuda basılıyor: nitelik eklemek `textContent`i
   * DEĞİŞTİRMEZ, yani bedava ve derin bağlantıyı her yerde açıyor.
   *
   * İÇİNDEKİLER ise eşiğe bağlı. Eşik veriden seçildi, uydurulmadı:
   *
   *   >=4 bölüm         366 konu   -- çoğunluk, kısa konuda gürültü olur
   *   >=6000 karakter    50 konu   -- ~7+ ekran, kaydırma gerçekten acıtıyor
   *   ikisi birden       50 konu   (%12)
   *
   * ⚠ İÇİNDEKİLER `[data-readable]` KONTEYNERİNİN DIŞINDA duruyor ve bu
   * ZORUNLU: vurgular konteyner metnindeki KARAKTER OFSETİYLE saklanıyor.
   * İçeri konsaydı ondan sonraki bütün ofsetler kayardı ve deponun kuralı
   * gereği "ofset çözülüyor ama metin tutmuyor" olan vurgular SİLİNİR —
   * yani kullanıcıların kayıtlı vurguları sessizce yok olurdu.
   */
  const bolumKimligi = bolumKimlikleri(topicItem.sections.map((s) => s.heading));
  const govdeUzunlugu = topicItem.sections
    .map((s) => s.html.replace(/<[^>]*>/g, " "))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim().length;
  const icindekilerGoster = topicItem.sections.length >= 4 && govdeUzunlugu >= 6000;

  /* Okuma süresi — gövde metninin kelime sayısından (dakikada 200 kelime).
     Tahmindir, "≈" ile basılır; gövdesi olmayan sayfada hiç basılmaz. */
  const kelimeSayisi = topicItem.sections
    .map((s) => s.html.replace(/<[^>]*>/g, " "))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  const okumaDakikasi = kelimeSayisi >= 100 ? Math.max(1, Math.round(kelimeSayisi / 200)) : 0;

  /* Premium tanıtım şeridinin hedefi — dosyadan doğrulanıyor, açık branş
     slug'ından türetilmiyor (bkz. premiumBransSlug: 24 sayfa 404 veriyordu). */
  const premiumBrans = premiumBransSlug(slug);
  const premiumHedef = premiumBrans ? `/tr/premium/ydus/${premiumBrans}` : "/tr/premium/ydus";

  // 2. OTOMATİK AĞAÇ YAPISI (Çocuklar ve Torunlar)
  const allFiles = fs.readdirSync(branchDir).filter(f => f.endsWith(".json"));
  
  // Önce klasördeki tüm dosyaların künyesini çıkar
  const allTopics = allFiles.map(file => {
    try {
      const content = JSON.parse(fs.readFileSync(path.join(branchDir, file), "utf-8"));
      return { 
        slug: file.replace(".json", ""), 
        title: content.title, 
        hamParent: content.meta?.parent ?? null,
        parentler: [] as string[],
        hidden: content.meta?.hidden || false,
        order: content.meta?.order || 99
      };
    } catch (e) { return null; }
  }).filter(Boolean) as {slug: string, title: string, hamParent: unknown, parentler: string[], hidden: boolean, order: number}[];

  // Ebeveyn referansındaki yazım sapmasını onar — branş sayfasıyla AYNI
  // onarım. İkisi farklı davranırsa bir konu branş sayfasında bir başlığın
  // altında görünüp o başlığın kendi sayfasında görünmez; ölçümde tam olarak
  // bu oluyordu (akromegali, "Ön-" ve "on-" farkı yüzünden).
  const tumSluglar = new Set(allTopics.map(t => t.slug));
  for (const t of allTopics) t.parentler = ebeveynleriCoz(t.hamParent, tumSluglar, t.slug);

  type KonuKunyesi = (typeof allTopics)[number];
  const konuSirasi = (a: KonuKunyesi, b: KonuKunyesi) =>
    a.order - b.order ||
    a.title.localeCompare(b.title, "tr", { sensitivity: "base" }) ||
    (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0);

  // Doğrudan çocukları bul ve sıraya (order) göre diz
  const childTopics = allTopics
    .filter(t => t.parentler.includes(topicSlug) && !t.hidden)
    /* BERABERLİK BOZUCU ŞART — yoksa sıra `readdirSync`e düşer ve PLATFORMA
       BAĞLI olur. Ölçüldü: journal-club'da iki konu da `order: 2` ve
       Linux (Vercel) ile Windows (yerel) FARKLI sıra üretiyordu. Bu, CI'ı
       97 koşum kırmış olan sınıfın ta kendisi (bkz. CLAUDE.md). Branş
       sayfası zaten başlığa göre kırıyordu; buna slug da eklendi, çünkü
       `sensitivity: "base"` iki başlığı eşit sayabiliyor. */
    .sort(konuSirasi);

  // Her çocuğun KENDİ çocuğu var mı diye bak (dinamik: parent-child grafiğinden çıkarılır)
  // - Kendi çocuğu OLAN bir alt konu = "hub" (menü) -> Menü ızgarasında gösterilir, tıklanınca kendi menüsünü/içeriğini açar
  // - Kendi çocuğu OLMAYAN bir alt konu = "kılcal" (leaf) -> İleri Okuma listesinde gösterilir
  const childrenWithDepth = childTopics.map(child => ({
    ...child,
    hasOwnChildren: allTopics.some(t => t.parentler.includes(child.slug) && !t.hidden)
  }));

  const hubChildren = childrenWithDepth.filter(c => c.hasOwnChildren);
  const leafChildren = childrenWithDepth.filter(c => !c.hasOwnChildren);

  const bransAdi = getSpecialty(slug)?.title || slug;

  /**
   * ATA ZİNCİRİ — kırıntı yolunun eksik halkası.
   *
   * Ölçüldü: 410 görünür konunun 310'u görünür bir ebeveynin altında
   * duruyor (181'inde İKİ ya da daha fazla ata var) ama kırıntı yolu
   * branştan doğrudan konuya atlıyordu. Okuyucu `addison` sayfasında üç
   * kat yukarıdaki "Adrenal Yetmezlik" hub'ının varlığını hiçbir yerden
   * göremiyor ve ona çıkamıyordu: hiyerarşi tek yönlüydü — aşağı
   * bağlanıyor, yukarı bağlanmıyordu.
   *
   * GİZLİ ATADA DURULUR: gizli konular listelerden ve site haritasından
   * çıkarılmış, `noindex` taşıyor; görünür bir sayfadan oraya bağlanmak
   * o kararı delerdi.
   */
  const atalar: { slug: string; title: string }[] = [];
  {
    const slugHarita = new Map(allTopics.map((t) => [t.slug, t]));
    const gorulen = new Set<string>([topicSlug]);
    // ÇOK EBEVEYNLİDE TEK BİR ZİNCİR izlenir: bir konunun tek kanonik
    // kırıntı yolu olmalı. İki zinciri birden yürüseydik aynı sayfa iki
    // farklı atayla görünür ve JSON-LD şeması da (görünen yolla AYNI
    // diziden üretildiği için) çelişirdi.
    //
    // Zincir İLK GÖRÜNÜR ebeveynden gider, körü körüne `parentler[0]`dan
    // değil: birincil ebeveyn GİZLİYSE `[0]`da durmak, görünür bir ikinci
    // ebeveyn varken kırıntıyı boş bırakırdı — oysa konu o hub'ın çocuk
    // listesinde görünüyor. Tek ebeveynli konularda ikisi AYNI şeydir
    // (tek aday ya görünür ya değil), yani bugünkü davranış değişmiyor.
    let cur = slugHarita.get(topicSlug);
    while (cur?.parentler.length) {
      const e = cur.parentler
        .map((x) => slugHarita.get(x))
        .find((k) => k && !k.hidden && !gorulen.has(k.slug));
      // gorulen: ölçümde döngü YOK ama veri içerikten geliyor; sonsuz
      // döngüyü veriye bırakmıyoruz (süzgeç yukarıda, burada son kontrol).
      if (!e) break;
      atalar.unshift({ slug: e.slug, title: e.title });
      gorulen.add(e.slug);
      cur = e;
    }
  }

  /**
   * Görünen kırıntı yolu ile JSON-LD şeması AYNI diziden üretilir.
   *
   * YALNIZCA EN YAKIN ATA gösteriliyor ve bu ÖLÇÜMLE seçildi. 375px'te,
   * üç atası olan bir konuda (addison) kırıntı yüksekliği:
   *
   *   ata yok (eski hâli) : 55px  · h1 224px'te
   *   YALNIZ EBEVEYN      : 91px  · h1 260px'te   <- seçilen
   *   en yakın iki ata    : 126px · h1 295px'te
   *   tam zincir          : 162px · h1 331px'te
   *
   * Tam zincir 107px'e mal oluyor ve başlığı ilk ekranın %40'ına itiyor.
   * Ebeveyn tek başına eksik olan YETENEĞİ (yukarı çıkmak) veriyor;
   * üstelik her sayfa KENDİ ebeveynini gösterdiği için hiyerarşi tek tek
   * yürünebiliyor — zinciri her sayfada tekrarlamak fazlalık olurdu.
   */
  /* ÖNCEKİ / SONRAKİ — aynı ebeveynin çocukları arasında, ebeveyn sayfasının
     listelediği SIRAYLA (aynı `konuSirasi`). Üst düzey konuda basılmaz: onların
     sırasını branş İçindekiler'i belirliyor, burada ikinci bir sıra uydurmak
     iki gerçeklik olurdu. */
  const enYakinAta = atalar[atalar.length - 1];
  const kardesler = enYakinAta
    ? allTopics.filter((t) => t.parentler.includes(enYakinAta.slug) && !t.hidden).sort(konuSirasi)
    : [];
  const kardesSirasi = kardesler.findIndex((t) => t.slug === topicSlug);
  const oncekiKonu = kardesSirasi > 0 ? kardesler[kardesSirasi - 1] : null;
  const sonrakiKonu =
    kardesSirasi >= 0 && kardesSirasi < kardesler.length - 1 ? kardesler[kardesSirasi + 1] : null;

  const kirintiAdimlari = [
    { ad: "MediSea", yol: "/" },
    { ad: "Kütüphane", yol: "/topics" },
    { ad: bransAdi, yol: `/topics/${slug}` },
    ...atalar.slice(-1).map((a) => ({ ad: a.title, yol: `/topics/${slug}/${a.slug}` })),
    { ad: topicItem.title, yol: `/topics/${slug}/${topicSlug}` },
  ];

  // İlgili konular: etiket akrabalığından önceden üretiliyor
  // (scripts/ilgili-index.cjs). Ebeveyn ve çocuklar dizinde zaten elenmiş
  // olduğu için burada tekrar bağlantı çıkmaz.
  /** Bu konuyla ilgili klinik araçlar (üretilmiş indeks — bkz. arac-konu-index.cjs). */
  const ilgiliAraclar =
    ((aracKonuIndex as { konuArac?: Record<string, { slug: string; name: string }[]> })
      .konuArac?.[`${slug}/${topicSlug}`]) ?? [];

  const ilgililer =
    (ilgiliIndex as Record<string, { brans: string; slug: string; baslik: string }[]>)[
      `${slug}/${topicSlug}`
    ] ?? [];

  /**
   * GÖRÜNÜR AD ÇAKIŞMASI — aynı adlı iki bağlantı, farklı hedef.
   *
   * Bağlantının görünür adı `başlık` + (branş farklıysa) branş etiketi.
   * İki kayıt bu adı PAYLAŞIYORSA kullanıcı onları ayırt edemiyor ve
   * ekran okuyucuda AYNI ADLI iki bağlantı farklı yere gidiyor.
   *
   * Ölçüldü (canlı, 408 ilgili listesi): çakışma 4 listede — hepsi
   * hematolojide ve kökleri SENDE-KALANLAR listesindeki içerik kayıtları
   * (MDS başlıklı iki dosya, iki ayrı "Demir Eksikliği" slug). İÇERİĞE
   * DOKUNULMUYOR; ayrım sunum tarafında slug ile veriliyor.
   *
   * ÇAPRAZ BRANŞ vakası zaten ayrışıyor (branş etiketi basılıyor), o
   * yüzden burada yakalanmıyor ve görünümü DEĞİŞMİYOR.
   */
  const ilgiliGorunurAd = (k: { baslik: string; brans: string }) =>
    k.baslik + (k.brans !== slug ? "|" + k.brans : "");
  const ilgiliAdSayaci = new Map<string, number>();
  for (const k of ilgililer) {
    const ad = ilgiliGorunurAd(k);
    ilgiliAdSayaci.set(ad, (ilgiliAdSayaci.get(ad) ?? 0) + 1);
  }
  const ilgiliAdCakisiyor = (k: { baslik: string; brans: string }) =>
    (ilgiliAdSayaci.get(ilgiliGorunurAd(k)) ?? 0) > 1;

  const kaynaklar = kaynaklariAl(rawData?.meta);
  const kaynakca = kaynakcaAl(rawData?.meta);

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 font-sans">
      <JsonLd
        veri={konuSemasi({
          baslik: topicItem.title,
          aciklama: hazirlaniyor ? "" : ozetCikar(rawData),
          yol: `/topics/${slug}/${topicSlug}`,
          guncelleme: rawData?.meta?.updatedAt,
          etiketler: Array.isArray(rawData?.meta?.tags) ? rawData.meta.tags : undefined,
          kaynaklar: [...kaynaklar, ...(kaynakca?.kaynaklar ?? [])],
        })}
      />
      <JsonLd
        /* İlk adım "MediSea" — hem görünen yolla hem branş sayfasıyla
           aynı kök. Ölçüldü: branş sayfasının şeması Kütüphane'den,
           görüneni MediSea'den başlıyordu; iki sayfa türü de artık
           "MediSea / Kütüphane / …" izini paylaşıyor. */
        veri={kirintiSemasi(kirintiAdimlari)}
      />
      <div className="max-w-[1400px] mx-auto">

        {/* Kırıntı yolu bir GEZİNME landmark'ı: kardeş branş şeridi
            (`aria-label="Branşlar"`) zaten öyle. Düz bir <div> ekran
            okuyucuda "kırıntı yolu" diye duyurulmuyor ve listelenmiyordu. */}
        <nav aria-label="Kırıntı yolu" className="mb-8">
          {/* py-1.5: bağlantılar mobilde 16px yüksekliğindeydi, yani dokunma
              hedefi WCAG asgarisinin (24px) altında.
              flex-wrap: uzun konu başlıkları 375px'te sayfayı yatay
              kaydırtıyordu (ölçüldü: scrollWidth 406). */}
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] font-semibold text-slate-500">
            {kirintiAdimlari.map((a, i) => {
              const son = i === kirintiAdimlari.length - 1;
              return (
                <li key={a.yol} className="flex items-center gap-x-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {son ? (
                    <span className="text-blue-900" aria-current="page">{a.ad}</span>
                  ) : (
                    <Link href={a.yol} className="py-1.5 hover:text-blue-600 transition-colors">
                      {a.ad}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Ana Izgara */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* --- SOL KOLON: İÇERİK --- */}
          {/* OKUMA SÜTUNU 12'de 7 — bir dönem 8'di.
              Gövde 14px'e inince satır 93 → 107 karaktere çıkmıştı; rahat
              okuma aralığı 45–75. Sütun bir kademe darlatılarak satır geri
              çekiliyor, ekrandaki metin miktarı yine 16px dönemininkinden
              fazla kalıyor. Serbest kalan sütun kenar çubuğuna geçti (4 → 5),
              yoksa ızgarada boşluk kalırdı. */}
          {/* 1024–1279 (yatay tablet) 8/4, üstü 7/5: 7/5 orada okuma kabını 453px'e
              indiriyor, şema yazısı 8px'e düşüyordu (ölçüldü). */}
          <div className="lg:col-span-8 xl:col-span-7 space-y-8">
            {/* mt-0 — DOLGU NE DIYORSA O OLSUN. globals.css h1/h2/h3'e 24px
                ust marj veriyor; o marj bu kutunun ICINE sizip py-2 ilanini
                yalanliyordu. Olculdu (375px, canli, YEDI konuda da AYNI):
                ust bosluk 32px, alt 8px — aksan cubugu icerigine gore 4 kat
                asimetrik ve okuma govdesi 24px asagi itilmis. Ayni sizinti
                asagidaki iki kart basliginda da var (32 ilan / 56 gercek). */}
            <div>
              {/* break-words: başlık büyük ve tıbbi terimler uzun. Ölçüldü —
                  H1'in KUTUSU 296px (sınır içinde) ama scrollWidth 353, yani
                  metin kutuyu taşıyor ve SAYFAYI yatay kaydırıyordu. Öge
                  kutularını tarayan ölçüm bunu göremez; ölçüt öge başına
                  scrollWidth > clientWidth. 137 konudan 26'sı bu yüzden
                  kayıyordu (7-62px, kayma başlık uzunluğuyla artıyor). */}
              {/* MOBİLDE 28px. Bir dönem her breakpoint'te 36px'ti ve
                  Türkçe tıbbi başlıklar UZUN: 423 görünür konunun ortancası
                  46 karakter, %90'lık dilim 71, en uzunu 110. Ölçüldü (375px,
                  canlı) — 36px'te 44 karakterlik başlık 5 satır/180px, 73
                  karakterlik 7 satır/252px, 110 karakterlik 10 satır/360px;
                  yani en uzun başlık görünümün %44'ünü yiyordu ve okunabilir
                  gövde 1.5 ekran aşağıda başlıyordu. 28px aynı başlıkları
                  3/5/8 satıra indiriyor (84/140/224px). 26 ve 24px daha az ek
                  kazanç verip başlığı daha çok küçültüyor, o yüzden seçilmedi.
                  sm ve üstünde 36px'e, md'de 48px'e dönüyor — masaüstü
                  görünümü DEĞİŞMEDİ. */}
              {/* SAKİN BAŞLIK (15 Kas 2026, kullanıcı kararı): normal harf, dik
                  serif. Büyük harf + italik + bant bu sayfadan kalktı; bant
                  kuralı `h1.uppercase.italic`e bağlı olduğu için kendiliğinden
                  düşüyor. Boyut basamakları yukarıdaki ölçümle aynı. */}
              <h1 className="text-[28px] sm:text-4xl md:text-[2.75rem] font-bold text-blue-950 tracking-tight leading-[1.15] mt-0 mb-3 break-words hyphens-auto [text-wrap:balance]">
                {topicItem.title}
              </h1>
              {/* TARİH UYDURULMAZ. Burada bir dönem `|| "06 MAR 2026"`
                  yedeği vardı ve `meta.updatedAt` taşımayan 4 görünür konu
                  CANLIDA o uydurma tarihi basıyordu (ölçüldü: lenfomalar,
                  nhl-genel, riedel-tiroiditi, hematolojik-maligniteler).
                  Aynı ilkenin site haritası tarafı `app/sitemap.ts`te
                  kayıtlı: tarih bilinmiyorsa alan HİÇ basılmıyor —
                  uydurma bir tazelik sinyali vermektense sinyal vermemek
                  doğru. `isoTarih()` de ayrıştıramadığında undefined döner. */}
              {/*
                YUKARIDAKİ İLKE UYGULANIYOR — bir dönem YALNIZCA YAZILIYDI.
                Kapı `updatedAt` DOLU MU diye bakıyordu, `isoTarih()` hiç
                çağrılmıyordu ve ham dize basılıyordu.

                Bedeli ölçüldü: 410 görünür konunun 29'u Türkçe sayfada
                İNGİLİZCE ay adı gösteriyordu ("Güncelleme: 10 Jun 2026").
                Kaynağı `toLocaleDateString('tr-TR', …)` — çıktısı çalışma
                ortamının ICU verisine bağlı; dar ICU'da Türkçe adlar
                İngilizceye düşüyor.

                `isoTarih` iki biçimi de ayrıştırıyor (`AY_NO` Türkçe kısa/
                uzun ve İngilizce kısaltmaları kapsıyor), `tarihYazisi` de
                tek biçimde Türkçe basıyor. Öğlen saati bilerek: ISO gün
                UTC gece yarısı olarak ayrıştırılıyor ve saat dilimi günü
                bir geri kaydırabilir.
              */}
              {(() => {
                const iso = isoTarih(rawData.meta?.updatedAt);
                const yazi = tarihYazisi(iso ? `${iso}T12:00:00` : null, {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                });
                const sure = okumaDakikasi > 0 ? `≈ ${okumaDakikasi} dk okuma` : "";
                if (!yazi && !sure) return null;
                return (
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] font-medium text-slate-600">
                    {yazi && <span>{`Güncelleme: ${yazi}`}</span>}
                    {yazi && sure && <span aria-hidden="true">·</span>}
                    {sure && <span>{sure}</span>}
                  </div>
                );
              })()}
              <AmiralNisani
                iso={isoTarih(rawData.meta?.updatedAt)}
                amiral={rawData.meta?.nisan === "amiral"}
                tegmen={rawData.meta?.nisan === "tegmen"}
                nisan={rawData.meta?.nisan}
                sunucuAni={Date.now()}
              />
              <PdfIndir baslik={topicItem.title} />
            </div>

            {/* Alt Başlıklar Menüsü (Hub Çocukları) — konuyu bulana kadar menü açılmaya devam eder */}
            {hubChildren.length > 0 && (
              <div className="overflow-hidden bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between gap-3 border-l-4 border-sky-400 bg-sky-50 px-5 py-3.5 md:px-6">
                  <h2 className="font-sans mt-0 mb-0 text-base font-bold text-blue-950">
                    Alt Başlıklar
                  </h2>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold text-blue-900 ring-1 ring-sky-200">
                    {hubChildren.length} kategori
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 border-t border-sky-100 p-4 md:p-5">
                  {hubChildren.map(child => (
                    <Link
                      key={child.slug}
                      href={`/topics/${slug}/${child.slug}`}
                      className="group flex h-full items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 transition hover:border-sky-300 hover:bg-sky-50"
                    >
                      <div className="flex items-baseline gap-2">
                        <span aria-hidden="true" className="text-sky-500">›</span>
                        <h3 className="mt-0 mb-0 font-serif text-[15px] font-bold leading-snug text-blue-950 group-hover:text-blue-700">
                          {child.title}
                        </h3>
                      </div>
                      {/* Hover ile beliren her şeyin focus karşılığı olmalı: yoksa klavyeyle
                          gezen kullanıcı kartın tıklanabilir olduğunu gösteren tek işareti
                          hiç görmüyor. Ok süsleme olduğu için aria-hidden. */}
                      <div className="text-blue-900 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
                        <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* İÇİNDEKİLER — `[data-readable]` KONTEYNERİNİN DIŞINDA.
                Gerekçesi yukarıda `icindekilerGoster` başlığında: içeri
                konsaydı vurguların karakter ofsetleri kayar ve kayıtlı
                vurgular silinirdi. */}
            {icindekilerGoster && (
              <nav
                aria-labelledby="icindekiler-basligi"
                data-baskida-goster
                className="mb-5 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8"
              >
                <h2
                  id="icindekiler-basligi"
                  className="font-sans mt-0 text-base font-bold text-blue-950 mb-3 flex items-center gap-1.5"
                >
                  <DumenSimgesi className="h-4 w-4 shrink-0 text-blue-900" />
                  Bu sayfada
                </h2>
                <ol className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                  {topicItem.sections.map((section: any, idx: number) => (
                    <li key={idx} className="flex gap-2 text-sm leading-snug">
                      <span aria-hidden="true" className="text-sky-600/70 font-black tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <a
                        href={`#${bolumKimligi[idx]}`}
                        className="text-blue-800 hover:text-blue-950 hover:underline py-[3px]"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Tablo kaplarina "devami var" durumu yazar (maskeyi globals.css cizer).
                Olculdu: 375px'te 14 kabin 13'u tasiyor ve hicbir gorsel ipucu yoktu. */}
            <KaydirDurumu />
            <BasaDon />
            <OkumaGezgini
              bolumler={topicItem.sections.map((s: any, i: number) => ({
                id: bolumKimligi[i],
                baslik: s.heading,
              }))}
            />
            <SekilOynat />
            <RotaCizgisi />

            {/* data-readable: ReadingTools bu konteyner içindeki seçimleri
                vurgulanabilir kabul eder (yönetici editörü hariç tutulur)

                DOLGU TELEFONDA SATIRI 32 KARAKTERE DÜŞÜRÜYORDU. Ölçüldü
                (canlı, gerçek satır kırılımları sayılarak):

                  375px  dolgu 32 -> 32 karakter/satır, belge 29918px
                         dolgu 20 -> 36 karakter,       belge 27457 (-%8.2)
                  320px  dolgu 32 -> 24 karakter,       belge 38337px
                         dolgu 20 -> 28 karakter,       belge 33977 (-%11.4)

                Türkçe tıbbi metinde 24 karakter satır başına ~3 kelime
                demek. `sm` (640px) ve üstünde dolgu DEĞİŞMİYOR; kazanç
                tümüyle telefonda. 16px de ölçüldü (37 / 29 karakter,
                -%9.7 / -%14.1) ama 40px köşe yarıçapının içine giriyor. */}
            {/* SATIR UZUNLUĞU SABİTLENDİ — max-w-[70ch].
                Sütunu 12'de 7'ye indirmek yetmedi: satır 1280px'te 91,
                1440px'te 105 karakterdi, çünkü sınırlayan şey oran değil dış
                kabın 1400px'i. Üst genişlik satırı ekran genişliğinden
                BAĞIMSIZ kılıyor.

                DEĞER ÖLÇÜMLE SEÇİLDİ, `ch` KULLANILMADI — iki kez yanılttı:

                1. `ch` "0" karakterinin genişliği, düz metnin ortalama
                   karakteri ondan DAR. Ölçüldü (14px): 1ch = 8.8px,
                   ortalama karakter = 6.6px → `70ch` 70 değil **93**
                   karakter veriyordu.
                2. `ch` YAZI BOYUTUNA bağlı. Kısıt karttan sütuna taşınınca
                   `ch` sütunun 16px'iyle hesaplandı (kartın 14px'iyle
                   değil) ve satır 69'dan 79'a çıktı.

                Bu yüzden değer sabit: 70 karakter × 6.6px = 462px metin,
                + 96px dolgu (`box-sizing: border-box` dolguyu da kapsıyor)
                ≈ **35rem**.

                ÜST GENİŞLİK KARTTA DEĞİL SÜTUNDA: yalnızca okuma kartına
                verilince kart, aynı sütundaki kardeşlerinden ("Alt
                Başlıklar", "Bu Sayfada") dar kalıyor ve kenarları
                hizalanmıyordu.

                KIRILMA `sm:` (640px) — YAZI KURALIYLA AYNI NOKTA. Bir tur
                `lg:` denendi ve ölçüm kusuru gösterdi: 768px tablette yazı
                zaten 14px'e inmiş ama üst genişlik henüz devrede değildi,
                satır **94 karakter** çıkıyordu — küçük yazı + uzun satır,
                en kötü bileşim. `globals.css`teki 14px kuralı 641px'ten
                başlıyor; ikisi ayrışırsa bu kusur geri gelir. */}
            <div data-readable className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden p-5 sm:p-8 md:p-12 space-y-10">
              {/* Ziyaretçiye görünen hata kartı.
                  Eskiden site SAHİBİNE yazılmıştı: dosya yolu, "geçerli bir
                  JSON değil", "düzenleyici de kapalı" ve ham ayrıştırıcı
                  mesajı. Google'dan gelen bir okuyucu için hiçbiri anlamlı
                  değil, üstelik burası açık taraf — huninin ortası.
                  Teknik ayrıntı zaten sunucu günlüğüne yazılıyor (yukarıdaki
                  console.error), yani buradan kaldırmak tanı gücünü
                  azaltmıyor. */}
              {okumaHatasi && (
                <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-6">
                  <h2 className="text-base font-black text-amber-900 uppercase tracking-wide mb-2">
                    Bu konu şu an görüntülenemiyor
                  </h2>
                  <p className="text-sm text-amber-900/80 font-medium leading-relaxed mb-4">
                    İçerikte bir sorun var ve metni gösteremiyoruz. Sorun bize iletildi.
                    Bu arada aynı branştaki diğer başlıklara göz atabilirsin.
                  </p>
                  <Link
                    href={`/topics/${slug}`}
                    className="inline-block rounded-full bg-amber-900 px-5 py-2.5 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-amber-800"
                  >
                    {bransAdi} başlıklarına dön
                  </Link>
                </div>
              )}

              {hazirlaniyor && (
                <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-6">
                  <h2 className="text-base font-black text-blue-900 uppercase tracking-wide mb-2">
                    Bu konu hazırlanıyor
                  </h2>
                  <p className="text-sm text-slate-700 font-medium leading-relaxed mb-4">
                    Metni kaynaklarıyla birlikte yeniden yazıyoruz; hazır olduğunda bu sayfada yayımlanacak.
                    Bu arada aynı branştaki diğer başlıklara göz atabilirsin.
                  </p>
                  <Link
                    href={`/topics/${slug}`}
                    className="inline-block rounded-full bg-blue-900 px-5 py-2.5 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-blue-800"
                  >
                    {bransAdi} başlıklarına dön
                  </Link>
                </div>
              )}

              {topicItem.summary && (
                <div className="text-lg text-slate-700 font-medium leading-relaxed bg-blue-50/40 p-6 rounded-3xl border-l-4 border-blue-300">
                  <span className="text-[13px] font-bold text-blue-900 block mb-2">Hızlı Özet</span>
                  <div className="whitespace-pre-wrap">{topicItem.summary}</div>
                </div>
              )}

              {topicItem.sections.length > 0 && (
                <div className="space-y-12">
                  {topicItem.sections.map((section: any, idx: number) => (
                    <section key={idx} className="relative group">
                      {section.visibility !== 'V' && (
                        <span className="absolute -top-4 right-0 text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded bg-amber-100 text-amber-800">
                          {/* Eşleme `app/lib/gorunurluk.ts`te tek kaynakta:
                              yönetim editörü de aynı sözlükten etiketleniyor.
                              Eskiden burada satır içi yazılıydı ve editör
                              çıplak harf gösterdiği için operatör hangi kodun
                              hangi rozeti bastığını göremiyordu. */}
                          {gorunurlukRozeti(section.visibility)}
                        </span>
                      )}
                      {/**
                       * `tabIndex={-1}` — içindekiler bağlantısının hedefi
                       * ODAKLANABİLİR olmalı. Belgede kayıtlı kural:
                       * odaklanabilir olmayan bir ögeye atlandığında tarayıcı
                       * görünümü kaydırır ama odağı taşımaz.
                       *
                       * ÖLÇÜLDÜ (canlı, eklemeden önce): içindekiler
                       * bağlantısına tıklandığında sayfa kayıyor ama odak
                       * **BODY'ye** düşüyordu — yani ekran okuyucu varış
                       * noktasını duyurmuyor ve klavye kullanıcısı nerede
                       * olduğunu bilmiyordu.
                       *
                       * `focus:outline-none`: başlık bir gezinme hedefi,
                       * etkileşimli bir denetim değil; halka görsel gürültü
                       * olurdu. Yapışkan başlığın altına hizalamayı artık
                       * `html { scroll-padding-top: 96px }` yapıyor (bkz.
                       * globals.css); buradaki ögeye özgü kural ONUNLA TOPLANIP
                       * 192px'e çıkacağı için kaldırıldı.
                       */}
                      <h2
                        id={bolumKimligi[idx]}
                        tabIndex={-1}
                        className="focus:outline-none text-2xl font-bold tracking-tight text-blue-950 mb-2 flex items-center gap-3"
                      >
                        {/*
                          Süsleme: ekran okuyucu bunu "kare" diye okuyup her
                          bölüm başlığının önüne gürültü koyuyordu. `aria-hidden`
                          hem o gürültüyü kaldırıyor hem de kontrast kuralının
                          kapsamından çıkarıyor (ölçüldü: 1.42 — ama işaret
                          bilgi taşımadığı için doğru çare renk değil, gizlemek).
                        */}
                        <span className="text-blue-200" aria-hidden="true">#</span>{section.heading}
                      </h2>
                      {/* Dalga ayracı — eski düz alt çizginin yerine. Metin
                          düğümü TAŞIMIYOR (yalnız çizim), yani okuma kabındaki
                          vurguların karakter ofsetleri kaymaz. */}
                      <DalgaCizgisi className="mb-5 text-sky-200" />
                      {/* `ms-olcu` — ÖLÇÜ BLOKTA, KAPTA DEĞİL.
                          Üst genişlik bir dönem SÜTUNA veriliyordu (35rem);
                          satır 70 karakterde kalıyordu ama ŞEMA ve TABLO da
                          o 560px'e sıkışıyordu. Ölçüldü (1440px): ızgara
                          hücresi 792px, sütun 560px — sağında 232px BOŞ
                          duruyordu ve 1344px'lik bir ASCII şemanın yalnızca
                          %33'ü görünüyordu.
                          Şimdi kap hücrenin tamamını kullanıyor, ölçü ise
                          metin bloklarına veriliyor (globals.css) — satır
                          yine 70 karakter, geniş bloklar serbest. */}
                      <div
                        className="ms-olcu text-slate-600 leading-relaxed [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-2 [&>strong]:text-blue-950 [&>strong]:font-black"
                        dangerouslySetInnerHTML={{ __html: section.html }}
                      />
                    </section>
                  ))}
                </div>
              )}
            </div>

            {/* KAYNAKLAR — `meta.kaynaklar` (şema ve gerekçe `lib/kaynaklar.ts`).
                `[data-readable]` DIŞINDA: içindekiler ile aynı gerekçe, okuma
                konteynerine eklenen her öge kayıtlı vurguların ofsetini
                kaydırabilir. Kaynak yoksa blok HİÇ çizilmez — "kaynak yok"
                yazısı 500 sayfaya aynı gürültüyü basardı. */}
            {(kaynaklar.length > 0 || kaynakca) && (
              <section
                aria-labelledby="kaynaklar-basligi"
                className="mt-5 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8"
              >
                <h2
                  id="kaynaklar-basligi"
                  className="font-sans mt-0 text-base font-bold text-blue-950 mb-3"
                >
                  Kaynaklar
                </h2>
                {kaynaklar.length > 0 && <KaynakListesi kaynaklar={kaynaklar} />}
                {kaynakca && <KaynakcaBlogu kaynakca={kaynakca} ayrac={kaynaklar.length > 0} />}
              </section>
            )}

            {/* İçerik Editörü — YALNIZCA YÖNETİCİYE. Kapı istemcide kuruluyor
                (bkz. YoneticiDuzenleyici): sunucuda oturuma göre farklı HTML
                üretmek sayfayı önbelleğe alınamaz hâle getirirdi.
                Dosya ayrıştırılamadıysa GÖSTERİLMEZ: editör elindeki `item`'ı
                geri yazar, o da boş olduğu için kaydetmek diskteki asıl içeriği
                silerdi. */}
            {(oncekiKonu || sonrakiKonu) && (
              <nav aria-label="Konu sırası" data-baskida-gizle className="grid gap-3 sm:grid-cols-2">
                {oncekiKonu ? (
                  <Link
                    href={`/topics/${slug}/${oncekiKonu.slug}`}
                    className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition hover:border-sky-300 hover:bg-sky-50"
                  >
                    <span className="block text-[13px] font-medium text-slate-600">
                      <span aria-hidden="true">← </span>Önceki
                    </span>
                    <span className="mt-1 block font-serif text-[15px] font-bold leading-snug text-blue-950 group-hover:text-blue-700">
                      {oncekiKonu.title}
                    </span>
                  </Link>
                ) : (
                  <span className="hidden sm:block" />
                )}
                {sonrakiKonu && (
                  <Link
                    href={`/topics/${slug}/${sonrakiKonu.slug}`}
                    className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 text-right shadow-sm transition hover:border-sky-300 hover:bg-sky-50"
                  >
                    <span className="block text-[13px] font-medium text-slate-600">
                      Sonraki<span aria-hidden="true"> →</span>
                    </span>
                    <span className="mt-1 block font-serif text-[15px] font-bold leading-snug text-blue-950 group-hover:text-blue-700">
                      {sonrakiKonu.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}

            {/*
              Düzenleyiciye HAM dosya gider, ekrana basılan hâl değil.
              topicItem render dönüşümlerinden geçmiş (kısaltma açılımı,
              kavşak bağı, tablo sarmalayıcı, başlık düzeyi); onu verince her
              kayıt dönüşümü dosyaya gömüyor, sonraki render bir kat daha
              ekliyordu: 15 Ara'da üç kayıtta "glomerüler filtrasyon hızı
              (glomerüler filtrasyon hızı (glomerüler filtrasyon hızı (GFR)))"
              oldu (kbh-potasyum-diyet, c0642cc3..99eb6226).
            */}
            {!okumaHatasi && (
              <YoneticiDuzenleyici
                item={{
                  ...topicItem,
                  summary: rawData.summary || "",
                  sections: Array.isArray(rawData.sections) ? rawData.sections : [],
                }}
              />
            )}
          </div>

          {/* --- SAĞ KOLON: DİNAMİK SİDEBAR --- */}
          <div className="lg:col-span-4 xl:col-span-5">
            
            <div className="sticky top-32 space-y-8">
              
              {/* İleri Okuma: SADECE kılcal (kendi çocuğu olmayan) alt konular */}
              {leafChildren.length > 0 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  {/* h2, h3 DEĞİL: "Alt Başlıklar" ve içerik bölümleri de h2.
                      h3 kalınca taslakta bu bölüm son klinik bölümün ALT
                      başlığı gibi görünüyordu — düzey atlaması yok ama
                      yuvalama yanlıştı. Görünüm değişmiyor: globals.css
                      h1,h2,h3'e aynı kuralı veriyor (ölçüldü, mt 24px). */}
                  <h2 className="font-sans text-base font-bold text-blue-950 border-b border-slate-100 mt-0 pb-3 mb-3 flex items-center gap-2">
                    <span aria-hidden="true" className="text-base leading-none">⛵</span>
                    İleri Okuma
                  </h2>

                  <ul className="space-y-1.5">
                    {leafChildren.map(child => (
                      <li key={child.slug}>
                        <Link
                          href={`/topics/${slug}/${child.slug}`}
                          className="group flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-blue-700"
                        >
                          {/* Süsleme oku — bağlantının adı yanındaki başlık. */}
                          <span className="text-blue-300 group-hover:text-blue-500 mt-0.5" aria-hidden="true">↳</span>
                          <span className="leading-tight">{child.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                </div>
              )}

              {/* İLGİLİ HESAPLAYICILAR — huninin ters yönü.
                  Konu metni aracın adını geçiriyorsa ya da konu başlığı
                  `content/arac-kavram.json`daki bir kavramı taşıyorsa araç
                  buraya çıkar; bağ konu başına elle tutulmaz,
                  `scripts/arac-konu-index.cjs` okur. */}
              {ilgiliAraclar.length > 0 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <h2 className="font-sans text-base font-bold text-blue-950 border-b border-slate-100 mt-0 pb-3 mb-3 flex items-center gap-2">
                    <span aria-hidden="true" className="text-base leading-none">🧭</span>
                    İlgili Hesaplayıcılar
                  </h2>
                  {/* py-2.5: `py-1` ile dokunma hedefi 30px kalıyordu —
                      asgari 24px'in üstünde ama tercih edilen 44'ün altında
                      VE kardeş bloklardan ("İleri Okuma", "İlgili Konular")
                      kısa; onlar 43px. Ölçülüp hizalandı. */}
                  <ul className="space-y-1">
                    {ilgiliAraclar.map((a) => (
                      <li key={a.slug}>
                        <Link
                          href={`/tools/${a.slug}`}
                          className="group flex items-start gap-3 py-2.5 text-sm font-bold text-slate-700 hover:text-emerald-700 transition-colors"
                        >
                          <span className="text-emerald-300 group-hover:text-emerald-500 mt-0.5" aria-hidden="true">→</span>
                          <span className="leading-tight">{a.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* İlgili Konular — etiket akrabalığından, branş sınırı gözetmeden */}
              {ilgililer.length > 0 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <h2 className="font-sans text-base font-bold text-blue-950 border-b border-slate-100 mt-0 pb-3 mb-3 flex items-center gap-2">
                    <span aria-hidden="true" className="text-base leading-none">🪢</span>
                    İlgili Konular
                  </h2>

                  <ul className="space-y-4">
                    {ilgililer.map((k) => (
                      <li key={`${k.brans}/${k.slug}`}>
                        <Link
                          href={`/topics/${k.brans}/${k.slug}`}
                          className="group flex items-start gap-3 py-1 text-sm font-bold text-slate-700 hover:text-blue-700 transition-colors"
                        >
                          {/* Süsleme oku — bağlantının adı yanındaki başlık. */}
                          <span className="text-blue-300 group-hover:text-blue-500 mt-0.5" aria-hidden="true">→</span>
                          <span className="leading-tight">
                            {k.baslik}
                            {k.brans !== slug && (
                              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                                {getSpecialty(k.brans)?.title || k.brans}
                              </span>
                            )}
                            {ilgiliAdCakisiyor(k) && (
                              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                                {k.slug}
                              </span>
                            )}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/**
                * YDUS-Premium tanıtımı.
                *
                * Bağlantı bir dönem `/tr/premium/ydus/${slug}` diye AÇIK branş
                * slug'ıyla kuruluyordu. İki taraf aynı kümeyi taşımıyor (açık 13,
                * premium 9 branş; "gogus" premium tarafta "gogus-hastaliklari")
                * ve canlıda ölçüldü: **24 konu sayfası 404 veren bir bağlantı**
                * gösteriyordu. Hedef artık dosyadan doğrulanıyor.
                *
                * Karşılığı olmayan branşta kart KALDIRILMIYOR, premium ana
                * sayfasına gidiyor ve metin branşa özgü iddiada BULUNMUYOR —
                * çıkmaz bir bağlantı ile sessizce kaybolan bir dönüşüm yüzeyi
                * arasındaki üçüncü yol.
                */}
              <Link href={premiumHedef} data-baskida-gizle className="block bg-gradient-to-br from-blue-950 to-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl text-white relative overflow-hidden group hover:shadow-2xl hover:-translate-y-1 transition-all">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all"></div>

                <span className="text-[13px] font-bold text-amber-400 block">
                  MediSea Premium
                </span>

                {/* Başlık ham slug'dan DEĞİL branş künyesinden geliyor:
                    "klinik-nutrisyon" -> "KLİNİK NUTRİSYON" yazıyordu,
                    doğrusu "KLİNİK NÜTRİSYON". */}
                {/* h3, h4 DEĞİL: komşu bölümler h2'ye çıkınca h4 kalması
                    h2 -> h4 ATLAMASI üretiyordu. `mt-4` şart — globals.css
                    h4'e 1rem, h3'e 1.5rem üst boşluk veriyor; sınıf olmadan
                    tanıtım kartının başlığı 16px'ten 24px'e kayardı. */}
                <h3 className="font-serif text-xl font-bold leading-tight mb-3 mt-3">
                  {premiumBrans ? `YDUS ${getSpecialty(slug).title}` : "YDUS Hazırlık"}
                </h3>

                <p className="text-sm text-blue-200 font-medium mb-6 leading-relaxed">
                  {premiumBrans
                    ? "Bu branşla ilgili çıkmış tüm YDUS soruları ve çözümlü vaka analizleri Premium abonelere özel."
                    : "Çıkmış YDUS soruları, çözümlü vaka analizleri ve klinik inciler Premium abonelere özel. Bu branşın modülü henüz hazırlanıyor."}
                </p>

                <div className="inline-block bg-amber-500 text-slate-900 text-sm font-bold px-5 py-2.5 rounded-full group-hover:bg-white transition-colors">
                  İncele →
                </div>
              </Link>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
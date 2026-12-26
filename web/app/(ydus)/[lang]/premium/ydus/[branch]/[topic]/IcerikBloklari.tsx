/**
 * Premium konu gövdesinin blok işleyicileri.
 *
 * Sayfadan ayrıldılar çünkü konu sayfası içeriği basmadan önce AccessGate'ten
 * geçiyor; blok işleyicileri onun içinde kaldığı sürece render edilen gövdeyi
 * ölçmenin (yazı boyutu, kontrast, dar ekranda taşma) yolu yoktu. Ayrıca
 * sayfa 600 satırdı ve bu kısım kapı/nav mantığıyla hiçbir şey paylaşmıyor.
 *
 * Boyutlar SATIR İÇİ verildiği için `globals.css` sonundaki okuma tabanı
 * buraya ulaşmaz — değerler burada elle korunmak zorunda (bkz. CLAUDE.md,
 * "Satır içi stil bu tabanların hiçbirine uymaz").
 */

import { kalinIsle } from '@/app/lib/metin';
import { bolumKimlikleri } from '@/app/lib/baslik';

/**
 * Satır İKİ ŞEKİLDE yazılmış olabilir.
 *
 * Tip yalnızca `{ metin }` nesnesini biliyordu; veri ise bazı yerlerde DÜZ
 * DİZE taşıyor. Render `satir.metin` okuduğu için dize satırlarda `undefined`
 * çıkıyor, `kalinIsle(undefined)` de sessizce boş dönüyordu — yani satır
 * ekranda BOŞ bir `<p>` olarak çiziliyordu.
 *
 * Ölçüldü: 346 metin satırının **48'i** dize ve toplam **14 154 karakter**
 * klinik metin ücretli sayfalarda hiç görünmüyordu —
 * `endokrinoloji/feokromositoma` 45 satır, `romatoloji/harrison-22-secme-sorular` 3.
 *
 * Ne `lint` ne `typecheck` ne `build` görebilir: premium sayfalar dinamik
 * (auth okuyor), yani derlemede hiç render edilmiyorlar; tip de veriyi
 * denetlemiyor, yalnızca İDDİA ediyor.
 *
 * İçerik dosyasına DOKUNULMADI — bu depoda içerik kullanıcının sorumluluğu
 * ve aynı karar `VakaEngine`in `aciklamalar` takma adında ve quiz künyesinde
 * de verilmişti: okuyucu iki şekli de kabul eder.
 */
export type MetinSatir = string | { yil?: string; metin: string };
export type TabloSatir = { renk?: 'kirmizi' | 'yesil' | 'sari' | 'mavi'; hucreler: string[] };

export type IcerikBlok =
  | { tip: 'metin'; baslik?: string; satirlar: MetinSatir[] }
  | { tip: 'tablo'; baslik?: string; kolonlar: string[]; satirlar: TabloSatir[] }
  /**
   * `baslik` TİPTE YOKTU ve render de onu görmüyordu — veri onu taşıdığı hâlde.
   *
   * ÖLÇÜLDÜ: 41 premium konuda 174 bilgi kutusu var, 6'sı `baslik` taşıyor ve
   * ALTISI DA EKRANA HİÇ BASILMIYORDU. Kutu yalnızca türünün genel etiketini
   * ("Uyarı", "Ek bilgi", "Pratik") gösterip doğrudan gövdeye giriyordu.
   *
   * Kayıp gerçek: altı başlığın hiçbiri gövde metninde tekrarlanmıyor
   * (tek tek ölçüldü). Kaybolanlar arasında
   * "Adım 3 — Beta-Blokörde Hayati Kural: Önce Alfa!" ve
   * "Rebound Hipoglisemi: Hayatı Tehdit Eden Komplikasyon" gibi klinik olarak
   * en sivri satırlar vardı; okuyucu kutunun NE HAKKINDA olduğunu göremiyordu.
   *
   * Bu, deponun "ilan ile gerçek ayrışıyor" sınıfının içerik tarafındaki hâli:
   * veri bir alan beyan ediyor, render onu yok sayıyor ve hiçbir kapı görmüyor
   * — üstelik tip tanımı alanı hiç bilmediği için `tsc` de sessiz kalıyordu.
   */
  | { tip: 'bilgi_kutusu'; tur: 'ek_bilgi' | 'uyari' | 'pratik'; baslik?: string; metin: string }
  /**
   * "TEMD ne diyor?" — ilgili bölümün hemen ardına konan ulusal kılavuz özeti.
   * `baslik` alanı BİLEREK yok, onun yerine `konu` var: `bolumBasliklari`
   * yalnız `baslik` okuyor, yani kutular İçindekiler'e girmiyor. Her bölümün
   * yanında bir "TEMD" satırı listeyi ikiye katlardı.
   * `sayfa` kılavuzun BASILI sayfa numarası; `fark` uluslararası kılavuzdan
   * ayrılan ya da Türkiye koşullarına özgü (onay, bulunabilirlik, yerel norm) maddeyi işaretler.
   */
  | { tip: 'temd'; konu?: string; kaynak: string; maddeler: TemdMadde[]; notlar?: string[] }
  /**
   * Açık sayfalardaki mekanizma şemaları — SVG KOPYALANMAZ, aynı dosyaya bağlanır.
   * `baslik` bilerek yok (temd ile aynı gerekçe): şekil İçindekiler'e girmez.
   * `en`/`boy` SVG'nin viewBox'ı; yüklenirken sayfa zıplamasın diye.
   */
  | { tip: 'sekil'; src: string; en: number; boy: number; alt: string; aciklama: string };

export type TemdMadde = { metin: string; sayfa?: string; kanit?: string; fark?: boolean };

const KUTU_STILLLERI = {
  ek_bilgi: {
    arka: '#f0f7ff',
    kenar: '#90b8e0',
    solKenar: '#1a3a6b',
    etiketRenk: '#1a3a6b',
    etiket: 'Ek bilgi',
  },
  uyari: {
    arka: '#fffdf0',
    kenar: '#e8d070',
    solKenar: '#c8960a',
    etiketRenk: '#7a5800',
    etiket: 'Uyarı',
  },
  pratik: {
    arka: '#f0fbf5',
    kenar: '#80c898',
    solKenar: '#1a6640',
    etiketRenk: '#1a6640',
    etiket: 'Pratik not',
  },
};

const TABLO_SATIR_RENKLERI: Record<string, { arka: string; metin: string }> = {
  kirmizi: { arka: '#fff5f5', metin: '#8b1a1a' },
  yesil:   { arka: '#f5fff8', metin: '#1a5c2e' },
  sari:    { arka: '#fffef0', metin: '#7a5800' },
  mavi:    { arka: '#f0f7ff', metin: '#1a3a6b' },
};

const BLOK_BASLIK: React.CSSProperties = {
  fontSize: '16px',
  fontWeight: 600,
  color: '#1a3a6b',
  marginBottom: '0.6rem',
  paddingBottom: '0.3rem',
  borderBottom: '0.5px solid #d0e4f5',
};

function MetinBlok({ blok, id }: { blok: Extract<IcerikBlok, { tip: 'metin' }>; id?: string }) {
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      {blok.baslik && <h3 id={id} style={BLOK_BASLIK}>{blok.baslik}</h3>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {blok.satirlar.map((ham, i) => {
          // Düz dize de gelebiliyor (bkz. MetinSatir); tek şekle indiriliyor.
          const satir = typeof ham === 'string' ? { metin: ham, yil: undefined } : ham;
          return (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
            {satir.yil && (
              <span style={{
                fontSize: '11px',
                fontWeight: 600,
                background: '#fff6f0',
                color: '#a03000',
                border: '0.5px solid #e8b090',
                borderRadius: '4px',
                padding: '3px 7px',
                whiteSpace: 'nowrap',
                marginTop: '2px',
                flexShrink: 0,
              }}>
                {satir.yil}
              </span>
            )}
            {/* SATIR UZUNLUĞU — yalnızca DÜZ METİN sınırlanır.
                Ölçüldü: premium okuma kabı 968px (maxWidth 1000 + 16px yan
                dolgu) ve gövde 15px `system-ui`; ortalama karakter 6.66px →
                satır **145 karakter**. Rahat aralık 45–75, açık taraf 70.

                Kabı daraltmak çare DEĞİL: aynı kapta 200 tablo ve 200 liste
                bloğu var, onlar genişliğe muhtaç. Bu yüzden sınır yalnızca
                bu paragrafta.

                Değer ölçümden: 70 × 6.66px = 466px ≈ 29rem. Açık taraftaki
                35rem BURAYA UYMAZ — orada `max-width` 96px'lik kart dolgusunu
                da kapsıyordu, bu paragrafın dolgusu yok. `ch` kullanılmadı:
                "0" karakteri düz metnin ortalamasından geniş ve `ch` yazı
                boyutuna bağlı (ikisi de bu depoda ölçülüp kayda geçti). */}
            <p style={{ fontSize: '15px', lineHeight: 1.7, margin: 0, color: '#1a2a3a', maxWidth: '29rem' }}>
              {kalinIsle(satir.metin)}
            </p>
          </div>
          );
        })}
      </div>
    </div>
  );
}

function TabloBlok({ blok, id }: { blok: Extract<IcerikBlok, { tip: 'tablo' }>; id?: string }) {
  /**
   * Sarmalayıcı `overflow: hidden` idi ve tablo `width: 100%` taşıyordu:
   * telefonda kolonlar okunmaz genişliğe sıkışıyordu (4 kolonlu bir tabloda
   * hücre başına ~78px). Artık dar ekranda tablo kendi genişliğini koruyup
   * yatay kayıyor; kaydırma sayfa gövdesine değil bu kutuya ait.
   */
  const enAzKolonGenisligi = 110;
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      {blok.baslik && <h3 id={id} style={BLOK_BASLIK}>{blok.baslik}</h3>}
      {/*
        Kaydirilan kabin KLAVYEYLE de kaydirilabilmesi icin odaklanabilir
        olmasi gerekiyor: icinde odaklanabilir hicbir oge yok, yani Tab ile
        buraya gelinemiyordu ve kirpilan kolonlar erisilemez kaliyordu.
        Acik taraftaki ayni kusur `app/lib/tablo.ts` ile kapatildi.

        AD SABIT OLAMAZ: 40 premium konunun 36'sinda 2+ tablo var (194 blok)
        ve hepsi ayni adi tasiyordu -- ayni rolu paylasan landmark'lar ayirt
        edilebilir ad ister. Blok basligi ZATEN gorunur bir <h3 id> olarak
        basiliyor (194/194 dolu, sayfa ici cakisma 0), o yuzden ad
        `aria-labelledby` ile ORADAN aliniyor: metin kopyalanmiyor, iki
        gerceklik olusmuyor. Baslik yoksa genel etikete dusuluyor.
      */}
      <div
        data-tablo-kaydir
        tabIndex={0}
        role="region"
        {...(id && blok.baslik
          ? { 'aria-labelledby': id }
          : { 'aria-label': 'Tablo (yatay kaydırılabilir)' })}
        style={{
          border: '0.5px solid #b8cfe8',
          borderRadius: '8px',
          overflowX: 'auto',
          overflowY: 'hidden',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <table style={{
          width: '100%',
          minWidth: `${blok.kolonlar.length * enAzKolonGenisligi}px`,
          borderCollapse: 'collapse',
          fontSize: '14px',
        }}>
          <thead>
            <tr style={{ background: '#f0f7ff' }}>
              {blok.kolonlar.map((kolon, i) => (
                <th key={i} style={{
                  padding: '8px 12px',
                  textAlign: 'left',
                  fontWeight: 600,
                  color: '#1a3a6b',
                  fontSize: '12px',
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.04em',
                  borderBottom: '0.5px solid #b8cfe8',
                }}>
                  {kolon}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {blok.satirlar.map((satir, i) => {
              const renkStil = satir.renk ? TABLO_SATIR_RENKLERI[satir.renk] : null;
              return (
                <tr key={i} style={{
                  background: renkStil ? renkStil.arka : (i % 2 === 0 ? '#fff' : '#fafcff'),
                  borderBottom: '0.5px solid #e8f0f8',
                }}>
                  {satir.hucreler.map((hucre, j) => (
                    <td key={j} style={{
                      padding: '8px 12px',
                      verticalAlign: 'top',
                      color: (j === 0 && renkStil) ? renkStil.metin : '#1a2a3a',
                      fontWeight: j === 0 ? 500 : 400,
                      lineHeight: 1.5,
                    }}>
                      {kalinIsle(hucre)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BilgiKutusu({ blok, id }: { blok: Extract<IcerikBlok, { tip: 'bilgi_kutusu' }>; id?: string }) {
  const stil = KUTU_STILLLERI[blok.tur];
  return (
    <div style={{
      background: stil.arka,
      border: `0.5px solid ${stil.kenar}`,
      borderLeft: `3px solid ${stil.solKenar}`,
      borderRadius: '0 8px 8px 0',
      padding: '0.8rem 1rem',
      marginBottom: '1rem',
      /* Bilgi kutusu da DÜZ METİN taşıyor; sınır konmayınca ölçüldü:
         932px genişlikte **136 karakter**. Sınır KUTUYA veriliyor, içindeki
         paragrafa değil — kutunun kendi çerçevesi metni sarmalı, yoksa
         968px'lik renkli bir bant içinde metin solda yarım kalırdı.
         Değer: 466px metin + 32px yan dolgu ≈ 31rem (`MetinBlok`ta dolgu
         olmadığı için orada 29rem). */
      maxWidth: '31rem',
    }}>
      <div style={{
        fontSize: '11px',
        fontWeight: 700,
        textTransform: 'uppercase' as const,
        letterSpacing: '0.1em',
        color: stil.etiketRenk,
        marginBottom: '4px',
      }}>
        {stil.etiket}
      </div>
      {/* Kutunun KENDİ başlığı — tür etiketi ("Uyarı") onun yerine geçmez:
          biri kutunun cinsini, öteki konusunu söylüyor.
          Renk `etiketRenk`ten geliyor, `solKenar`dan DEĞİL. İlk denemede sol
          kenar tonu kullanılmıştı ve ölçüm yakaladı: uyarı kutusunda
          #c8960a / #fffdf0 = 2.63 — eşiğin (4.5) altında. `solKenar` bir
          ÇİZGİ rengi, `etiketRenk` ise metin için seçilmiş.
          Ölçüldü: ek bilgi 10.45 · uyarı 6.38 · pratik 6.57. */}
      {blok.baslik && (
        <h3 id={id} style={{
          fontSize: '15px',
          fontWeight: 700,
          lineHeight: 1.35,
          color: stil.etiketRenk,
          margin: '0 0 5px',
        }}>
          {blok.baslik}
        </h3>
      )}
      <p style={{ fontSize: '15px', lineHeight: 1.6, margin: 0, color: '#1a2a3a' }}>
        {kalinIsle(blok.metin)}
      </p>
    </div>
  );
}

/* Renkler bilgi kutularının mavi/sarı/yeşil ailesinden BİLEREK ayrı: kılavuz
   sesi gövde metninden ve "Uyarı"/"Pratik not"tan bir bakışta ayrılsın.
   Metin renkleri #fdf7f4 zeminde: #7f1d1d 9.9 · #1a2a3a 14.2 · #6b4a3a 7.6 */
const TEMD = {
  arka: '#fdf7f4',
  kenar: '#e8c4b4',
  vurgu: '#7f1d1d',
  ikincil: '#6b4a3a',
};

const ROZET: React.CSSProperties = {
  fontSize: '11px',
  fontWeight: 600,
  borderRadius: '4px',
  padding: '1px 6px',
  whiteSpace: 'nowrap',
};

function TemdKutusu({ blok }: { blok: Extract<IcerikBlok, { tip: 'temd' }> }) {
  return (
    <aside
      aria-label={`TEMD ne diyor${blok.konu ? `: ${blok.konu}` : ''}`}
      style={{
        background: TEMD.arka,
        border: `1px solid ${TEMD.kenar}`,
        borderLeft: `5px solid ${TEMD.vurgu}`,
        borderRadius: '0 10px 10px 0',
        padding: '0.85rem 1rem 0.75rem',
        margin: '0.25rem 0 1.5rem',
        maxWidth: '36rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
        <span style={{
          background: TEMD.vurgu,
          color: '#fff',
          fontSize: '11px',
          fontWeight: 800,
          letterSpacing: '0.12em',
          padding: '3px 8px',
          borderRadius: '4px',
        }}>
          TEMD
        </span>
        <span style={{ fontSize: '15px', fontWeight: 700, color: TEMD.vurgu }}>
          ne diyor?{blok.konu ? ` — ${blok.konu}` : ''}
        </span>
      </div>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {blok.maddeler.map((m, i) => (
          <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <span aria-hidden="true" style={{ color: TEMD.vurgu, fontWeight: 800, lineHeight: 1.6 }}>§</span>
            <p style={{ fontSize: '15px', lineHeight: 1.6, margin: 0, color: '#1a2a3a' }}>
              {m.fark && (
                <span style={{ ...ROZET, background: TEMD.vurgu, color: '#fff', marginRight: '6px' }}>
                  Türkiye farkı
                </span>
              )}
              {kalinIsle(m.metin)}
              {(m.kanit || m.sayfa) && (
                <span style={{ fontSize: '12px', color: TEMD.ikincil, whiteSpace: 'nowrap' }}>
                  {' (' + [m.kanit ? `${m.kanit} kanıt` : '', m.sayfa ? `s. ${m.sayfa}` : ''].filter(Boolean).join(' · ') + ')'}
                </span>
              )}
            </p>
          </li>
        ))}
      </ul>
      {/* Dip not: kılavuzun KENDİ İÇİNDE iki farklı değer verdiği yerler. Madde
          tek değeri seçtiğinde öteki burada görünür kalsın — okuyucu kılavuzu
          açıp öbür sayfayı görünce "yanlış aktarılmış" sanmasın. */}
      {blok.notlar && blok.notlar.length > 0 && (
        <div style={{ marginTop: '0.65rem', fontSize: '13px', lineHeight: 1.55, color: TEMD.ikincil }}>
          <div style={{ fontWeight: 700, color: TEMD.vurgu, marginBottom: '2px' }}>Kılavuz içi tutarsızlık</div>
          {blok.notlar.map((n, i) => (
            <p key={i} style={{ margin: '2px 0 0' }}>
              <span aria-hidden="true">* </span>{kalinIsle(n)}
            </p>
          ))}
        </div>
      )}
      <div style={{ fontSize: '12px', color: TEMD.ikincil, marginTop: '0.6rem', paddingTop: '0.4rem', borderTop: `1px dashed ${TEMD.kenar}` }}>
        Kaynak: {blok.kaynak}
      </div>
    </aside>
  );
}

function SekilBlok({ blok }: { blok: Extract<IcerikBlok, { tip: 'sekil' }> }) {
  return (
    <figure style={{ margin: '0.25rem 0 1.5rem', maxWidth: '36rem' }}>
      <a href={blok.src} target="_blank" rel="noopener" style={{ display: 'block' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- statik SVG, optimizasyon gerekmez */}
        <img src={blok.src} width={blok.en} height={blok.boy} alt={blok.alt} loading="lazy"
          style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '8px', border: '0.5px solid #b8cfe8', background: '#fff' }} />
      </a>
      <figcaption style={{ fontSize: '14px', lineHeight: 1.5, color: '#4a5a6a', marginTop: '0.4rem' }}>
        {blok.aciklama} Büyütmek için şekle dokunun.
      </figcaption>
    </figure>
  );
}

/**
 * Bölüm başlıkları ve KARARLI kimlikleri — içindekiler ile render AYNI
 * kaynaktan besleniyor.
 *
 * İçindekiler `[data-readable]` konteynerinin DIŞINDA (sayfa dosyasında),
 * başlıklar İÇİNDE render ediliyor. İki yerde ayrı ayrı id üretilseydi
 * kaçınılmaz olarak ayrışırlardı — bu depoda tur tur avlanan sınıf.
 * Bu yüzden ikisi de bu tek fonksiyonu çağırıyor.
 *
 * Kimlik üreteci açık taraftaki konu sayfasıyla ORTAK (`app/lib/baslik.ts`),
 * yani Türkçe katlaması ve çakışma ekleri tek yerde.
 */
export function bolumBasliklari(bloklar: IcerikBlok[]): { id: string; baslik: string }[] {
  const basliklar = bloklar.map((b) => ('baslik' in b && b.baslik ? b.baslik : ''));
  const kimlikler = bolumKimlikleri(basliklar);
  return bloklar
    .map((b, i) => ({ id: kimlikler[i], baslik: basliklar[i] }))
    .filter((x) => x.baslik);
}

export default function IcerikRenderer({ bloklar }: { bloklar: IcerikBlok[] }) {
  /* Kimlikler BÜTÜN blok listesinden üretiliyor (başlıksızlar dahil), yani
     indeksler `bolumBasliklari` ile birebir aynı sırayı taşıyor. */
  const kimlikler = bolumKimlikleri(
    bloklar.map((b) => ('baslik' in b && b.baslik ? b.baslik : ''))
  );
  return (
    <>
      {bloklar.map((blok, i) => {
        const id = 'baslik' in blok && blok.baslik ? kimlikler[i] : undefined;
        if (blok.tip === 'metin')        return <MetinBlok key={i} blok={blok} id={id} />;
        if (blok.tip === 'tablo')        return <TabloBlok key={i} blok={blok} id={id} />;
        if (blok.tip === 'bilgi_kutusu') return <BilgiKutusu key={i} blok={blok} id={id} />;
        if (blok.tip === 'temd')         return <TemdKutusu key={i} blok={blok} />;
        if (blok.tip === 'sekil')        return <SekilBlok key={i} blok={blok} />;
        return null;
      })}
    </>
  );
}

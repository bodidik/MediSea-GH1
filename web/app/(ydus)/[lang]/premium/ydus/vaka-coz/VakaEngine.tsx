'use client';

import { useState, useCallback, useEffect } from 'react';
import { kalinIsle, duzMetin } from '@/app/lib/metin';
import { useSonucuGoster, useSoruKlavyesi, useGecisteBasaDon } from '@/app/lib/soru-akisi';
import { useUser } from '@/app/(ydus)/context/UserContext';
import { xpKimligi } from '@/app/lib/xp';
import { premiumGunIsle } from '@/app/lib/premium-gun';
import KaydirDurumu from '@/app/components/KaydirDurumu';

/* ──────────────────── TYPES ──────────────────── */
interface Adim {
  adim: number;
  baslik: string;
  klinik_bilgi: string;
  /**
   * İSTEĞE BAĞLI — klinik bilginin görseli (EKG, görüntü). `src` site içi
   * yol (/images/...), `alt` görseli GÖREMEYEN okura aynı bilgiyi verir:
   * bulguyu tarif eder, yorumu (tanıyı) söylemez — cevap sorudadır.
   * Varlığı ve alt metni soru-denetim CI'da sınar.
   */
  gorsel?: { src: string; alt: string; aciklama?: string };
  soru: string;
  /**
   * İSTEĞE BAĞLI — AÇIK UÇLU ADIM (13 Eyl 2026). Şık da doğru cevap da
   * yoksa adım soru–yanıt biçiminde çalışır: "Yanıtı gör" düğmesi
   * `aciklama_detay`ı açar, puanlama yok. Board vakaları (ör. Harrison GPA)
   * şıksız geliyor; şık uydurmak içeriğe ekleme yapmak olurdu.
   */
  secenekler?: Record<string, string>;
  dogru?: string;
  /**
   * İSTEĞE BAĞLI — tip bir dönem zorunlu diyordu ve YALANDI.
   *
   * Ölçüldü: 11 vaka dosyasının 5'i (gogus-hastaliklari/sarkoidoz, tkp,
   * vip-1..3 — 35 adımın 12'si) bu iki alanı hiç taşımıyor; yerine
   * yalnızca `secenekAciklamalari` var. JSON `any` olarak okunduğu için
   * TypeScript bunu göremiyordu.
   *
   * Sonuç çökme değildi (`kalinIsle` boş girdiyi karşılıyor) ama sonuç
   * kutusu BAŞLIKLI ve GÖVDESİ BOŞ basılıyordu: boş `<p>` kendi
   * `marginBottom`ını koruduğu için ücretli yüzeyde açıklamasız bir
   * boşluk kalıyordu.
   */
  aciklama_kisa?: string;
  aciklama_detay?: string;
  /**
   * İSTEĞE BAĞLI — tip bir dönem zorunlu diyordu ve YALANDI; bu kez bedeli
   * boş bir kutu değil ÇÖKME oldu.
   *
   * Ölçüldü: `gogus-hastaliklari/sarkoidoz-vaka-1` dört adımının dördünde de
   * bu alan YOK — yerine aynı şekli taşıyan `aciklamalar` var. Render
   * korumasız `Object.entries(adim.secenekAciklamalari)` çağırdığı için şık
   * tıklanınca TypeError fırlıyor ve hata sınırı 'BU SAYFA AÇILAMADI'
   * basıyordu: ücretli bir vakanın TAMAMI kullanılamaz durumdaydı.
   *
   * İçerik dosyasına DOKUNULMADI; okuma tarafı iki adı da kabul ediyor —
   * aynı vakadaki `meta` düzleştirmesiyle aynı karar.
   */
  secenekAciklamalari?: Record<string, string>;
  /** `secenekAciklamalari` ile BİREBİR aynı şekil; 4 adımda bu adla duruyor. */
  aciklamalar?: Record<string, string>;
  sonraki_bilgi?: string;
}

interface VakaVeri {
  id: string;
  baslik: string;
  branch: string;
  topic?: string;
  zorluk?: string;
  sure_dk?: number;
  adimlar: Adim[];
}

interface Props {
  veri: VakaVeri;
  lang: string;
  branch: string;
  /** Adresteki vaka kimliği — XP kimliği bundan (dosyanın iç `id` alanı tutarsız). */
  vakaId: string;
  /** Vaka bitince önerilen adımlar (sunucu hesaplar — page.tsx → vakaSonrasi). */
  sonra?: { href: string; etiket: string }[];
}

/* ──────────────────── HELPERS ──────────────────── */
const ZORLUK_RENK: Record<string, { bg: string; color: string }> = {
  kolay: { bg: '#f0fbf5', color: '#1a6640' },
  orta:  { bg: '#fffdf0', color: '#7a5800' },
  zor:   { bg: '#fff0f0', color: '#a01f1f' },
};

/* Çok satırlı metni, \n ile bölünmüş paragraflar + kalın satırlar olarak render eder */
function KlinikMetin({ metin }: { metin: string }) {
  const satirlar = metin.split('\n');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {satirlar.map((satir, i) => {
        if (!satir.trim()) return <div key={i} style={{ height: '4px' }} />;
        const kalinMi = satir.startsWith('—') || satir.includes(':') && satir.indexOf(':') < 25;
        return (
          <p key={i} style={{
            fontSize: '15px', lineHeight: 1.7, color: '#1a2a3a',
            fontWeight: kalinMi ? 600 : 400, margin: 0,
          }}>
            {kalinIsle(satir)}
          </p>
        );
      })}
    </div>
  );
}

/* ──────────────────── ADIM BİLEŞENİ ──────────────────── */
function AdimKarti({
  adim,
  adimNo,
  toplamAdim,
  onNext,
  isLast,
  onBitti,
  sonra = [],
}: {
  adim: Adim;
  adimNo: number;
  toplamAdim: number;
  onNext: () => void;
  isLast: boolean;
  sonra?: { href: string; etiket: string }[];
  /** Vaka bittiğinde bir kez çağrılır (puan). */
  onBitti: () => void;
}) {
  const [secim, setSecim] = useState<string | null>(null);
  const [yanitAcik, setYanitAcik] = useState(false);
  const [sonrakiAcik, setSonrakiAcik] = useState(false);

  /* Açık uçlu adım: şık yok → "cevap verildi" = yanıt açıldı; doğru/yanlış yok. */
  const acikUclu = !adim.secenekler || Object.keys(adim.secenekler).length === 0;
  const cevapVerildi = acikUclu ? yanitAcik : secim !== null;
  const dogruMu = !acikUclu && secim === adim.dogru;
  /* Vaka BİTTİ sayılır: son adım cevaplandı VE okunacak bir "vaka sonu"
     metni kalmadı (ya açıldı ya da hiç yok). Aşağıdaki bayrak ve sesli
     duyuru AYNI koşuldan besleniyor — iki gerçeklik olmasın. */
  const vakaBitti = isLast && cevapVerildi && (sonrakiAcik || !adim.sonraki_bilgi);
  // Bayrak ve duyuruyla AYNI koşul: "Vaka tamamlandı" görünen an puan da yazılır.
  useEffect(() => {
    if (vakaBitti) onBitti();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vakaBitti]);
  /* Şık açıklamaları iki addan biriyle gelebiliyor; hiç gelmeyebilir de.
     Korumasız okuma bir vakayı ÇÖKERTİYORDU (bkz. Adim tipindeki not). */
  const sikAciklamalari = adim.secenekAciklamalari ?? adim.aciklamalar;

  const secenek = useCallback((harf: string) => {
    if (cevapVerildi) return;
    setSecim(harf);
  }, [cevapVerildi]);

  /* Soru motoruyla ORTAK akış (app/lib/soru-akisi.ts) — ölçüldü: cevaptan
     sonra sonuç başlığı görünür alanın 713/768. pikselindeydi, klavye yoktu.
     Enter / → o an ekrandaki "ileri" düğmesinin işini yapar: açık uçlu adımda
     yanıtı açar, sonra klinik seyri, sonra sonraki adıma geçer. */
  const sonucRef = useSonucuGoster<HTMLDivElement>(cevapVerildi);
  useSoruKlavyesi({
    harfler: Object.keys(adim.secenekler ?? {}),
    secilebilir: !cevapVerildi && !acikUclu,
    sec: secenek,
    ileri: !cevapVerildi
      ? (acikUclu ? () => setYanitAcik(true) : null)
      : adim.sonraki_bilgi && !sonrakiAcik
        ? () => setSonrakiAcik(true)
        : !isLast ? onNext : null,
  });

  function secenekStil(harf: string): React.CSSProperties {
    const base: React.CSSProperties = {
      display: 'flex', alignItems: 'flex-start', gap: '12px',
      padding: '11px 14px', borderRadius: '10px', border: '0.5px solid',
      cursor: cevapVerildi ? 'default' : 'pointer',
      textAlign: 'left', width: '100%', marginBottom: '7px',
      transition: 'all .15s', background: '#fff',
      borderColor: '#d0e4f5',
    };
    if (!cevapVerildi) return base;
    if (harf === adim.dogru) return { ...base, background: '#f0fbf5', borderColor: '#80c898', borderWidth: '1.5px' };
    if (harf === secim)    return { ...base, background: '#fff0f0', borderColor: '#e08080', borderWidth: '1.5px' };
    /* SAYDAMLIK KALDIRILDI — ölçümle. Cevaptan sonra dokunulmayan şıklara
       `opacity` konuyordu ve altındaki metni eziyordu: şık metni 3.05, harf
       rozeti 2.02 kontrasta düşüyordu (VakaEngine'de 2.67 ve 1.86). Renkler
       zaten iyiydi; kusuru kapsayıcı saydamlığı üretiyordu.

       Bu bir ÖĞRENME yüzeyi: cevaptan sonra çeldiricileri okumak işin ta
       kendisi. Ayrım zaten başka kanallarda var — doğru şık yeşil, seçilen
       yanlış şık kırmızı zeminli ve ikisi de ✓/✗ rozeti taşıyor. Dokunulmayan
       şık düz beyaz kalıyor; saydamlık ayırt ediciliğe hiçbir şey eklemiyordu.

       Not: `saydamlik-denetim.cjs` bunu GÖREMEZ — className değil satır içi
       stil. Satır içi stil kullanan yüzeylerde renk ve saydamlık elle
       ölçülmeli. */
    return { ...base, background: '#fbfcfe', borderColor: '#e8f0f8' };
  }

  function harfDairesi(harf: string): React.CSSProperties {
    const base: React.CSSProperties = {
      width: '27px', height: '27px', borderRadius: '50%', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '11px', fontWeight: 700,
    };
    if (!cevapVerildi) return { ...base, background: '#f0f7ff', color: '#1a3a6b', border: '0.5px solid #b8cfe8' };
    if (harf === adim.dogru) return { ...base, background: '#1a6640', color: '#fff' };
    if (harf === secim)      return { ...base, background: '#a01f1f', color: '#fff' };
    return { ...base, background: '#f0f0f0', color: '#666' };
  }

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', color: '#1a2a3a' }}>

      {/* KLİNİK BİLGİ KUTUSU */}
      {/* SATIR UZUNLUĞU — beşinci okuma yüzeyi. Ölçüldü (1440px, adım
          cevaplandıktan sonra): dokuz metin ögesi 634–691px'te **99–109
          karakter**. Rahat aralık 45–75; açık konu 70 · premium konu 67 ·
          inciler 71 · quiz 72.

          Sınır METİN KUTULARINA veriliyor, dış kaba değil: aynı kap şık
          DÜĞMELERİNİ de taşıyor ve onlar kontrol, metin bloğu değil —
          quiz motorunda da aynı sınır çizildi.

          Değer: 466px metin + ~38px yan dolgu ≈ 32rem. */}
      {/* data-readable — KİMLİK ADIM VERİSİNDEN, sıradan DEĞİL.
          Vaka motoru adımları AYNI YOLDA gösteriyor (`?branch=&id=` sorguda,
          `sayfaKimligi` onu zaten anahtara katıyor), yani sayfa içi kimliğin
          ayırması gereken tek şey ADIM. Sıra numarası kullanılsaydı bir adım
          eklendiğinde bütün vurgular bir adım kayardı — belgede kayıtlı
          "seçim/konum kimlikle saklanır" kuralı.

          Ölçüldü (11 dosya · 35 adım): `adim` alanı 35/35'te var ve dosya
          içinde tekrarsız. `baslik` kimlik OLAMAZ — 35 adımın 17'sinde boş. */}
      <div data-readable={`vaka:adim-${adim.adim}:klinik`} style={{
        background: '#f5f9ff', border: '0.5px solid #b8cfe8',
        borderLeft: '3px solid #1a3a6b', borderRadius: '0 10px 10px 0',
        padding: '1rem 1.2rem', marginBottom: '1.2rem', maxWidth: '32rem',
      }}>
        <div style={{ fontSize: '10px', fontWeight: 700, color: '#1a3a6b', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '.5rem' }}>
          Klinik Bilgi
        </div>
        <KlinikMetin metin={adim.klinik_bilgi} />
        {adim.gorsel && (
          <figure style={{ margin: '.9rem 0 0' }}>
            {/* width=640: çizimler 640 birim; telefonda küçülmeyip yana kayması
                bu niteliğe bağlı (globals.css, "TELEFONDA ŞEMA"). */}
            <KaydirDurumu />
            <a href={adim.gorsel.src} target="_blank" rel="noopener" style={{ display: 'block' }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- statik SVG, optimizasyon gerekmez */}
              <img src={adim.gorsel.src} alt={adim.gorsel.alt} loading="lazy"
                width={adim.gorsel.src.endsWith('.svg') ? 640 : undefined}
                style={{ width: '100%', height: 'auto', borderRadius: '8px', border: '0.5px solid #b8cfe8', background: '#fff' }} />
            </a>
            <figcaption style={{ fontSize: '13px', color: '#4a5a6a', marginTop: '.35rem' }}>
              {/* Yalnız kaydığı genişlikte (globals.css, 639px): telefonda
                  derivasyonların yarısı ekran dışında kalıyor. */}
              {adim.gorsel.src.endsWith('.svg') && (
                <strong className="block sm:hidden">Tüm derivasyonlar için yana kaydırın.</strong>
              )}
              {adim.gorsel.aciklama ? adim.gorsel.aciklama + ' ' : ''}Büyütmek için görsele dokunun.
            </figcaption>
          </figure>
        )}
      </div>

      {/* SORU */}
      <div style={{
        background: '#fff', border: '0.5px solid #d0e4f5', borderRadius: '10px',
        padding: '.9rem 1.1rem', marginBottom: '1rem', maxWidth: '32rem',
      }}>
        <div style={{ fontSize: '10px', fontWeight: 700, color: '#a01f1f', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '.4rem' }}>
          Soru {adimNo}
        </div>
        <p style={{ fontSize: '15px', lineHeight: 1.75, fontWeight: 500, color: '#1a2a3a', margin: 0, whiteSpace: 'pre-line' }}>
          {kalinIsle(adim.soru)}
        </p>
      </div>

      {/*
        SEÇENEKLER

        `aria-disabled`: cevaptan sonra şıklar işlevsiz kalıyor (`secenek` erken
        dönüyor) ama düğme olmayı sürdürüyorlardı — klavyeyle üstüne gelip
        Enter'a basan biri hiçbir şey olmadığını görüyor, nedenini
        öğrenemiyordu. QuizEngine'deki ile aynı çare: `disabled` DEĞİL
        `aria-disabled`, çünkü şıklar cevaptan sonra da OKUNABİLİR kalmalı
        (hangisinin doğru olduğu ve açıklaması orada).
      */}
      {acikUclu && !cevapVerildi && (
        <button
          onClick={() => setYanitAcik(true)}
          style={{
            width: '100%', maxWidth: '32rem', padding: '.75rem 1.1rem', marginBottom: '.75rem',
            background: '#1a3a6b', border: 'none', borderRadius: '10px', cursor: 'pointer',
            fontSize: '13px', fontWeight: 700, color: '#fff',
          }}
        >
          Yanıtı gör
        </button>
      )}
      {!acikUclu && (
      <div style={{ marginBottom: '.75rem' }}>
        {Object.entries(adim.secenekler ?? {}).map(([harf, metin]) => (
          <button
            key={harf}
            onClick={() => secenek(harf)}
            aria-disabled={cevapVerildi || undefined}
            /*
             * ADDA HARF KORUNUR — QuizEngine'de ölçülen kusurun birebir
             * kardeşi. Cevaptan sonra harf dairesi ✓/✗ ile değişiyor ve harf
             * erişilebilir addan düşüyordu; geri bildirim ise "Doğru cevap D."
             * diyor, yani okuyan kullanıcıya artık hiçbir düğmenin
             * duyurmadığı bir harf gösteriliyordu.
             */
            aria-label={
              `${harf}: ${duzMetin(metin)}` +
              (!cevapVerildi
                ? ''
                : harf === adim.dogru
                  ? ' — doğru cevap'
                  : harf === secim
                    ? ' — senin seçimin, yanlış'
                    : '')
            }
            style={secenekStil(harf)}
          >
            <div style={harfDairesi(harf)}>
              {cevapVerildi
                ? harf === adim.dogru ? '✓' : harf === secim ? '✗' : harf
                : harf}
            </div>
            <span style={{ fontSize: '15px', lineHeight: 1.65, color: '#1a2a3a', flex: 1 }}>{kalinIsle(metin)}</span>
          </button>
        ))}
      </div>
      )}

      {/* Sonucun sözlü karşılığı — gerekçesi QuizEngine'dekiyle aynı:
          ✅/❌ yalnızca gözle görülüyordu. Koşulsuz basılıyor ki canlı bölge
          içerik değişmeden önce DOM'da bulunsun. */}
      <div role="status" className="sr-only">
        {cevapVerildi
          ? (acikUclu ? 'Yanıt açıldı.' : dogruMu ? 'Doğru cevap.' : `Yanlış. Doğru cevap ${adim.dogru}.`) +
            (vakaBitti ? ' Vaka tamamlandı.' : '')
          : ''}
      </div>

      {/* CEVAP VERİLDİ → AÇIKLAMA */}
      {cevapVerildi && (
        <div ref={sonucRef} style={{
          border: `1.5px solid ${acikUclu ? '#b8cfe8' : dogruMu ? '#80c898' : '#e08080'}`,
          borderRadius: '12px', overflow: 'hidden',
          animation: 'fadeIn .25s ease',
          maxWidth: '32rem',
        }}>
          {/* Sonuç başlığı — açık uçlu adımda doğru/yanlış yok, nötr "Yanıt" */}
          <div style={{
            padding: '.75rem 1.1rem',
            background: acikUclu ? '#f5f9ff' : dogruMu ? '#f0fbf5' : '#fff0f0',
            display: 'flex', alignItems: 'center', gap: '9px',
            borderBottom: `0.5px solid ${acikUclu ? '#b8cfe8' : dogruMu ? '#80c898' : '#e08080'}`,
          }}>
            {!acikUclu && <span style={{ fontSize: '1.25rem' }}>{dogruMu ? '✅' : '❌'}</span>}
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: acikUclu ? '#1a3a6b' : dogruMu ? '#1a6640' : '#a01f1f' }}>
                {acikUclu ? 'Yanıt ve Açıklama' : dogruMu ? 'Doğru!' : `Yanlış — Doğru cevap: ${adim.dogru}`}
              </div>
              {adim.aciklama_kisa && (
                <div style={{ fontSize: '14px', color: '#4a6a8a', marginTop: '1px' }}>
                  {kalinIsle(adim.aciklama_kisa)}
                </div>
              )}
            </div>
          </div>

          {/* Detay */}
          {/* data-readable DIŞ kutuya DEĞİL buraya: dış kutunun başlığı
              kullanıcının CEVABINA göre değişiyor ("Doğru!" ↔ "Yanlış —
              Doğru cevap: C"), yani karakter ofsetleri aynı adımda iki farklı
              değer alırdı ve vurgu ikinci gelişte kayardı. Bu kutunun içeriği
              yalnızca adım verisine bağlı. QuizEngine'de de aynı yer. */}
          <div data-readable={`vaka:adim-${adim.adim}:aciklama`} style={{ padding: '.9rem 1.1rem' }}>
            {adim.aciklama_detay && (
              <p style={{ fontSize: '15px', lineHeight: 1.75, color: '#1a2a3a', marginBottom: '1rem', whiteSpace: 'pre-line' }}>
                {kalinIsle(adim.aciklama_detay)}
              </p>
            )}

            {/* Seçenek açıklamaları — alan iki addan biriyle gelebiliyor ve
                HİÇ gelmeyebilir; ikisi de karşılanıyor (bkz. tip yorumu). */}
            {sikAciklamalari && (
            <div>
              <div style={{ fontSize: '10px', fontWeight: 700, color: '#1a3a6b', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '.5rem' }}>
                Seçenek Açıklamaları
              </div>
              {Object.entries(sikAciklamalari).map(([harf, metin]) => {
                const isDogru = harf === adim.dogru;
                return (
                  <div key={harf} style={{
                    padding: '.55rem .85rem', borderRadius: '7px', marginBottom: '5px',
                    background: isDogru ? '#f0fbf5' : '#f8fcff',
                    border: `0.5px solid ${isDogru ? '#80c898' : '#d0e4f5'}`,
                    display: 'flex', gap: '8px', alignItems: 'flex-start',
                  }}>
                    <span style={{
                      fontSize: '10px', fontWeight: 700, padding: '2px 6px',
                      borderRadius: '4px', flexShrink: 0,
                      background: isDogru ? '#1a6640' : '#e6f0fb',
                      color: isDogru ? '#fff' : '#1a3a6b',
                    }}>
                      {harf}
                    </span>
                    <span style={{ fontSize: '14px', lineHeight: 1.65, color: '#1a2a3a' }}>{kalinIsle(metin)}</span>
                  </div>
                );
              })}
            </div>
            )}
          </div>

          {/* Sonraki bilgi + devam */}
          <div style={{ borderTop: '0.5px solid #e8f0f8' }}>
            {adim.sonraki_bilgi && !sonrakiAcik && (
              <button
                onClick={() => setSonrakiAcik(true)}
                style={{
                  width: '100%', padding: '.75rem 1.1rem',
                  background: '#f5f9ff', border: 'none', cursor: 'pointer',
                  fontSize: '12px', fontWeight: 600, color: '#1a3a6b',
                  textAlign: 'left', display: 'flex', alignItems: 'center', gap: '6px',
                }}
              >
                <span>🔍</span> Klinik seyir ve yeni bilgiler için tıkla
              </button>
            )}

            {adim.sonraki_bilgi && sonrakiAcik && (
              <div style={{ padding: '.85rem 1.1rem', background: '#fffdf0', borderBottom: '0.5px solid #e8f0f8' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, color: '#7a5800', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '.4rem' }}>
                  {isLast ? 'Vaka Sonu' : 'Yeni Klinik Bilgi'}
                </div>
                <KlinikMetin metin={adim.sonraki_bilgi} />
              </div>
            )}

            {!isLast && sonrakiAcik && (
              <button
                onClick={onNext}
                style={{
                  width: '100%', padding: '.75rem 1.1rem',
                  background: '#1a3a6b', border: 'none', cursor: 'pointer',
                  fontSize: '13px', fontWeight: 700, color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                }}
              >
                Sonraki Adım →
              </button>
            )}

            {!isLast && !adim.sonraki_bilgi && (
              <button
                onClick={onNext}
                style={{
                  width: '100%', padding: '.75rem 1.1rem',
                  background: '#1a3a6b', border: 'none', cursor: 'pointer',
                  fontSize: '13px', fontWeight: 700, color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                }}
              >
                Sonraki Adım →
              </button>
            )}

            {/**
              * TAMAMLANMA İŞARETİ İÇERİK ALANINA BAĞLIYDI — ölçüldü.
              *
              * Koşul bir dönem `isLast && sonrakiAcik` idi. `sonrakiAcik`
              * yalnızca "🔍 Klinik seyir…" düğmesiyle açılıyor, o düğme de
              * `adim.sonraki_bilgi` VARSA çiziliyor. Yani son adımda o alan
              * yoksa bayrak HİÇ görünmüyordu:
              *
              *   11 vakanın 6'sında son adımda `sonraki_bilgi` YOK
              *   -> feokromositoma-vaka-1 · men1-sendromu-vaka-1 ·
              *      tkp-vaka-1 · vip-vaka-1 · vip-vaka-2 · vip-vaka-3
              *
              * Kullanıcı son soruyu cevaplıyor, açıklamayı okuyor ve vakanın
              * bittiğine dair hiçbir işaret almıyordu. Canlıda sürülerek
              * doğrulandı (tkp-vaka-1: "Vaka tamamlandı" 0 geçiş).
              *
              * `!adim.sonraki_bilgi` dalı eklendi: alan VARSA davranış
              * DEĞİŞMİYOR (önce "Vaka Sonu" metni okunuyor, sonra bayrak),
              * yoksa bayrak cevaptan hemen sonra çıkıyor.
              */}
            {vakaBitti && (
              <div style={{
                padding: '.75rem 1.1rem', background: '#f0fbf5',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                <span aria-hidden="true" style={{ fontSize: '1.1rem' }}>🏝️</span>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#1a6640' }}>Vaka tamamlandı!</span>
              </div>
            )}
            {vakaBitti && sonra.length > 0 && (
              <div style={{ padding: '0 1.1rem .9rem', background: '#f0fbf5', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {sonra.map((s, k) => (
                  <a key={s.href} href={s.href} style={{
                    fontSize: '12px', fontWeight: 700, padding: '9px 14px', borderRadius: '8px',
                    textDecoration: 'none',
                    background: k === 0 ? '#14532d' : '#fff',
                    color: k === 0 ? '#fff' : '#14532d',
                    border: '1px solid #14532d',
                  }}>
                    {s.etiket}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {!cevapVerildi && !acikUclu && (
        <p style={{ fontSize: '12px', color: '#4a6a8a', textAlign: 'center', marginTop: '.4rem' }}>
          Bir seçenek işaretleyin · klavyede {Object.keys(adim.secenekler ?? {}).join(' ')}
        </p>
      )}

      <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(5px); } to { opacity:1; transform:none; } }`}</style>
    </div>
  );
}

/* ──────────────────── ANA BİLEŞEN ──────────────────── */
export default function VakaEngine({ veri, lang, branch, vakaId, sonra }: Props) {
  const { kazan } = useUser();
  const [adimIndex, setAdimIndex] = useState(0);

  const adimlar = veri.adimlar ?? [];
  const adim = adimlar[adimIndex];
  const toplamAdim = adimlar.length;
  const backHref = veri.topic
    ? `/${lang}/premium/ydus/${branch}/${veri.topic}`
    : `/${lang}/premium/ydus/${branch}`;

  // Adım değişince başa dön, odak adım başlığına (ölçüldü: odak BODY'ye düşüyordu).
  // Erken dönüşten ÖNCE — kanca sırası her çizimde aynı kalmalı.
  useGecisteBasaDon(String(adimIndex), 'vaka-adim-basi');

  if (!adim) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, sans-serif' }}>
      <p style={{ color: '#4a6a8a' }}>Vaka adımı bulunamadı.</p>
    </div>
  );

  const zorlukRenk = ZORLUK_RENK[veri.zorluk ?? ''] ?? { bg: '#f5f9ff', color: '#1a3a6b' };

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '1.5rem 1rem' }}>

        {/* ÜSTTE: GERİ + BAŞLIK + ZORLUK */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <a href={backHref} style={{
            fontSize: '12px', fontWeight: 500, color: '#1a3a6b',
            border: '0.5px solid #b8cfe8', borderRadius: '8px', padding: '5px 11px',
            background: '#f5f9ff', textDecoration: 'none', flexShrink: 0,
          }}>
            ← Konuya dön
          </a>
          <div style={{ textAlign: 'right', marginLeft: '12px' }}>
            {/**
             * Vakanın adı zaten EKRANDAYDI ama düz bir `div`di: sayfa gerçek
             * motor hâlinde render edilip ölçüldüğünde `h1` ve `h2` sayısı
             * ikisi de **0**du — kardeş motorlar `quiz-coz` ve `hizli-tekrar`
             * ile aynı boşluk. `inciler` ise kendi `h1`ini zaten taşıyor.
             *
             * Görünüm DEĞİŞMİYOR: `globals.css` h1'e serif yazı tipi ve
             * 24px üst/alt boşluk veriyor (belgede kayıtlı tuzak), satır içi
             * stil ikisini de açıkça geri alıyor. Yeni metin eklenmedi.
             */}
            <h1 style={{
              fontFamily: 'inherit', fontSize: '15px', fontWeight: 700,
              color: '#1a2a3a', lineHeight: 1.3, margin: 0,
            }}>
              {veri.baslik}
            </h1>
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', marginTop: '4px', flexWrap: 'wrap' }}>
              {veri.zorluk && (
                <span style={{
                  fontSize: '10px', fontWeight: 700, padding: '2px 7px', borderRadius: '4px',
                  background: zorlukRenk.bg, color: zorlukRenk.color, border: '0.5px solid currentColor',
                  textTransform: 'uppercase', letterSpacing: '.05em',
                }}>
                  {veri.zorluk}
                </span>
              )}
              {veri.sure_dk && (
                <span style={{
                  fontSize: '10px', fontWeight: 600, padding: '2px 7px', borderRadius: '4px',
                  background: '#f5f9ff', color: '#4a6a8a', border: '0.5px solid #d0e4f5',
                }}>
                  ~{veri.sure_dk} dk
                </span>
              )}
              <span style={{
                fontSize: '10px', fontWeight: 700, padding: '2px 7px', borderRadius: '4px',
                background: '#f5f0ff', color: '#5a2a9b', border: '0.5px solid #c8a8f0',
                textTransform: 'uppercase', letterSpacing: '.05em',
              }}>
                Vaka
              </span>
            </div>
          </div>
        </div>

        {/* ADIM PROGRES ÇUBUĞU */}
        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
            <span id="vaka-adim-basi" tabIndex={-1} style={{ fontSize: '11px', fontWeight: 700, color: '#1a3a6b' }}>
              {/* Ölçüldü: 35 adımın 17'sinde `baslik` YOK; koşulsuz tire
                  "Adım 2 / 4 — " diye sarkan bir ayraç basıyordu. */}
              {`Adım ${adimIndex + 1} / ${toplamAdim}${adim.baslik ? ` — ${adim.baslik}` : ''}`}
            </span>
            <span style={{ fontSize: '11px', color: '#4a6a8a' }}>
              {Math.round(((adimIndex + 1) / toplamAdim) * 100)}%
            </span>
          </div>
          <div style={{ height: '5px', background: '#e8f0f8', borderRadius: '5px', overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: '5px',
              background: 'linear-gradient(90deg, #1a3a6b, #3a6abf)',
              width: `${((adimIndex + 1) / toplamAdim) * 100}%`,
              transition: 'width .4s ease',
            }} />
          </div>
          {/* Adım noktaları */}
          <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
            {adimlar.map((a, i) => (
              <div key={i} style={{
                flex: 1, height: '3px', borderRadius: '3px',
                background: i <= adimIndex ? '#1a3a6b' : '#e8f0f8',
                transition: 'background .3s',
              }} />
            ))}
          </div>
        </div>

        {/* ADIM KARTI — key ile yeniden mount */}
        <AdimKarti
          key={adimIndex}
          adim={adim}
          adimNo={adimIndex + 1}
          toplamAdim={toplamAdim}
          onNext={() => setAdimIndex(i => Math.min(i + 1, toplamAdim - 1))}
          isLast={adimIndex === toplamAdim - 1}
          onBitti={() => { kazan(xpKimligi.vaka(branch, vakaId)); premiumGunIsle(); }}
          sonra={sonra}
        />

      </div>
    </div>
  );
}

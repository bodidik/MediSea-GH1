"use client";

import { useEffect, useState } from "react";
import { tarihYazisi } from "@/app/lib/tarih";

/**
 * AMİRAL NİŞANI ve ESKİME İŞARETİ — konu sayfasının başlığı altında.
 *
 * Kullanıcı kuralı (31 Eki 2026):
 * - Nişan yalnız `meta.nisan: "amiral"` taşıyan, ölçütü karşılayan sayfaya:
 *   en az bir çalışma tablosu ve bir kılavuzlar arası fark tablosu, rakamlar
 *   yayının kendi metninden, künyeler `meta.kaynaklar`da. Elle verilir.
 * - Nişan güncelleme tarihinden itibaren BİR YIL geçerli. Süre dolunca nişan
 *   askıya alınır; sayfa güncellenince (updatedAt ilerleyince) süre yeniden
 *   başlar.
 * - Nişansız sayfa da bir yılı aşınca "eskimiş" işareti alır.
 *
 * Süre ZAMANA BAĞLI: konu sayfası derlemede üretiliyor (SSG), sunucuda
 * hesaplanan değer yayın gününde donar. Bu yüzden sunucu değeri yalnız ilk
 * çizim içindir; istemci kurulunca bugünün tarihiyle yeniden hesaplar.
 */
export const NISAN_SURESI_GUN = 365;


const GUN = 86_400_000;

function gecenGun(iso: string, simdi: number): number | null {
  const t = Date.parse(`${iso}T12:00:00`);
  return Number.isFinite(t) ? Math.floor((simdi - t) / GUN) : null;
}

type Props = {
  /** `isoTarih(meta.updatedAt)` — tarih yoksa hiçbir şey çizilmez. */
  iso: string | undefined;
  amiral: boolean;
  /**
   * TEĞMEN (29 Kas 2026, kullanıcı kuralı): kaynaklarla yenilenmiş ama amiral
   * ölçütünü henüz karşılamayan sayfa — çoğunlukla tek kaynaklı. Eksik kaynak
   * gelince amirale döner. Amiral gibi bir yıl geçerli.
   */
  tegmen?: boolean;
  /**
   * RÜTBE MERDİVENİ (14 Ara 2026, kullanıcı isteği): amiralle teğmen arasına
   * iki basamak. Ölçüt `scripts/amiral-olcum.cjs`in nesnel K1–K5'i:
   *   amiral  — K1–K5'in beşi + bağımsız doğrulama + kullanıcı onayı
   *   binbaşı — K1–K5'ten dördü
   *   yüzbaşı — K1–K5'ten üçü
   *   teğmen  — kaynakla yenilendi, ölçütün çoğu eksik (çoğu kez tek kaynak)
   * Değer `meta.nisan`dan gelir ("binbasi" · "yuzbasi"); branş indeksi, arama
   * ve ana sayfa sayaçları da dört rütbeyi ayrı rozetle gösterir.
   */
  nisan?: string;
  /** Sunucunun hesapladığı an; istemci kurulunca bugüne güncellenir. */
  sunucuAni: number;
};

const ARA_RUTBE: Record<string, { Ad: string; aciklama: string; kap: string; baslik: string; zemin: string; serit: number }> = {
  binbasi: {
    Ad: "Binbaşı sayfası",
    aciklama: "Amiral ölçütünün beş nesnel maddesinden dördünü karşılıyor; eksik madde tamamlanınca yükselecek",
    kap: "border-violet-300 bg-violet-50",
    baslik: "text-violet-900",
    zemin: "#4c1d95",
    serit: 3,
  },
  yuzbasi: {
    Ad: "Yüzbaşı sayfası",
    aciklama: "Amiral ölçütünün beş nesnel maddesinden üçünü karşılıyor; kaynak ve kapsam tamamlanınca yükselecek",
    kap: "border-emerald-300 bg-emerald-50",
    baslik: "text-emerald-900",
    zemin: "#064e3b",
    serit: 2,
  },
};

export default function AmiralNisani({ iso, amiral, tegmen = false, nisan, sunucuAni }: Props) {
  const [simdi, setSimdi] = useState(sunucuAni);
  useEffect(() => setSimdi(Date.now()), []);

  if (!iso) return null;
  const gun = gecenGun(iso, simdi);
  if (gun === null) return null;
  const eskimis = gun > NISAN_SURESI_GUN;

  if (amiral && !eskimis) {
    const bitis = tarihYazisi(Date.parse(`${iso}T12:00:00`) + NISAN_SURESI_GUN * GUN, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    return (
      <div className="mt-3 inline-flex max-w-full items-center gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2">
        <AmiralSimgesi soluk={false} />
        <span className="min-w-0 leading-tight">
          <span className="block text-[12px] font-black uppercase tracking-wider text-amber-900">Amiral sayfası</span>
          <span className="block text-[11px] font-medium text-slate-700">
            Çalışma tablosu ve kılavuzlar arası fark tablosuyla, yayın metninden derinleştirildi
            {bitis ? ` · nişan ${bitis} tarihine kadar geçerli` : ""}
          </span>
        </span>
      </div>
    );
  }

  const ara = nisan ? ARA_RUTBE[nisan] : undefined;
  if (ara && !eskimis) {
    return (
      <div className={`mt-3 inline-flex max-w-full items-center gap-2.5 rounded-xl border ${ara.kap} px-3 py-2`}>
        <SeritSimgesi zemin={ara.zemin} serit={ara.serit} />
        <span className="min-w-0 leading-tight">
          <span className={`block text-[12px] font-black uppercase tracking-wider ${ara.baslik}`}>{ara.Ad}</span>
          <span className="block text-[11px] font-medium text-slate-700">{ara.aciklama}</span>
        </span>
      </div>
    );
  }

  if (tegmen && !eskimis) {
    return (
      <div className="mt-3 inline-flex max-w-full items-center gap-2.5 rounded-xl border border-sky-300 bg-sky-50 px-3 py-2">
        <TegmenSimgesi />
        <span className="min-w-0 leading-tight">
          <span className="block text-[12px] font-black uppercase tracking-wider text-sky-900">Teğmen sayfası</span>
          <span className="block text-[11px] font-medium text-slate-700">
            Yayın metninden yenilendi; kaynakları tamamlanınca amiral sayfaya dönecek
          </span>
        </span>
      </div>
    );
  }

  if (!eskimis) return null;

  return (
    <div className="mt-3 inline-flex max-w-full items-center gap-2.5 rounded-xl border border-stone-300 bg-stone-100 px-3 py-2">
      {amiral ? <AmiralSimgesi soluk /> : <PasSimgesi />}
      <span className="min-w-0 leading-tight">
        <span className="block text-[12px] font-black uppercase tracking-wider text-stone-800">
          {amiral ? "Amiral nişanı askıda" : "Eskimiş sayfa"}
        </span>
        <span className="block text-[11px] font-medium text-stone-700">
          Son güncellemenin üzerinden bir yıldan fazla geçti; kılavuz ve çalışmalar değişmiş olabilir
        </span>
      </span>
    </div>
  );
}

/**
 * İndeksteki RÜTBE işareti — branş içindekiler ve arama listesinde amiral
 * sayfanın yanında. Nişanla aynı süre kuralı: süresi dolmuşsa hiç çizilmez
 * (askıdaki nişan listede övülmez). `alt`: satırın gizli alt sayfalarındaki
 * amiral sayısı ("+N" içinde kalan torunlar görünmüyordu).
 */
export function AmiralRutbe({ isolar, alt = false, tur = "amiral", sunucuAni }: { isolar: string[]; alt?: boolean; tur?: Rutbe; sunucuAni: number }) {
  const [simdi, setSimdi] = useState(sunucuAni);
  useEffect(() => setSimdi(Date.now()), []);
  const n = isolar.filter((iso) => {
    const gun = gecenGun(iso, simdi);
    return gun !== null && gun <= NISAN_SURESI_GUN;
  }).length;
  if (!n) return null;
  const r = RUTBE[tur];
  const ad = alt ? `${n} ${r.ad} alt sayfa` : `${r.Ad} sayfası`;
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 self-center rounded-full border ${r.kap} py-0.5 pl-0.5 pr-1.5`} title={ad} aria-label={ad} role="img">
      <RutbeSimgesi tur={tur} boy="h-4 w-4" />
      <span aria-hidden="true" className={`text-[10px] font-black uppercase tracking-wider ${r.yazi}`}>{alt ? `${n} ${r.ad}` : r.Ad}</span>
    </span>
  );
}

/** İstatistik barı hücresi altında "⚓ 3 amiral" — süresi dolan sayılmaz, sıfırsa çizilmez. */
export function AmiralSayi({ isolar, ad, tur = "amiral", sunucuAni }: { isolar: string[]; ad: string; tur?: Rutbe; sunucuAni: number }) {
  const [simdi, setSimdi] = useState(sunucuAni);
  useEffect(() => setSimdi(Date.now()), []);
  const n = isolar.filter((iso) => {
    const gun = gecenGun(iso, simdi);
    return gun !== null && gun <= NISAN_SURESI_GUN;
  }).length;
  if (!n) return null;
  return (
    <span role="img" aria-label={`${n} ${RUTBE[tur].ad} ${ad}`} title={`${n} ${RUTBE[tur].ad} ${ad}`} className="mt-1 inline-flex items-center gap-1 whitespace-nowrap">
      <RutbeSimgesi tur={tur} boy="h-3.5 w-3.5" />
      <span aria-hidden="true" className={`text-[10px] font-bold ${RUTBE[tur].yazi}`}>{n} {RUTBE[tur].ad}</span>
    </span>
  );
}

/** Ana sayfa branş kartı: "4 amiral sayfa · 7 amiral ileri okuma" — süresi dolan sayılmaz. */
export function AmiralSayac({ sayfa, ileri, tur = "amiral", sunucuAni }: { sayfa: string[]; ileri: string[]; tur?: Rutbe; sunucuAni: number }) {
  const [simdi, setSimdi] = useState(sunucuAni);
  useEffect(() => setSimdi(Date.now()), []);
  const gecerli = (l: string[]) =>
    l.filter((iso) => {
      const gun = gecenGun(iso, simdi);
      return gun !== null && gun <= NISAN_SURESI_GUN;
    }).length;
  const s = gecerli(sayfa);
  const i = gecerli(ileri);
  if (!s && !i) return null;
  // Görünen metin kısa (rütbe simgesi "amiral"i söylüyor); tam ad ekran okuyucuya.
  const kisa = [s ? `${s} sayfa` : "", i ? `${i} ileri okuma` : ""].filter(Boolean).join(" · ");
  const r = RUTBE[tur];
  const tam = [s ? `${s} ${r.ad} sayfa` : "", i ? `${i} ${r.ad} ileri okuma` : ""].filter(Boolean).join(", ");
  return (
    <span role="img" aria-label={tam} title={tam} className={`mt-1.5 inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border ${r.kap} py-0.5 pl-0.5 pr-2`}>
      <RutbeSimgesi tur={tur} boy="h-4 w-4" />
      <span aria-hidden="true" className={`text-[11px] font-bold ${r.yazi}`}>{kisa}</span>
    </span>
  );
}

export type Rutbe = "amiral" | "binbasi" | "yuzbasi" | "tegmen";
const RUTBE: Record<Rutbe, { ad: string; Ad: string; kap: string; yazi: string }> = {
  amiral: { ad: "amiral", Ad: "Amiral", kap: "border-amber-300 bg-amber-50", yazi: "text-amber-900" },
  binbasi: { ad: "binbaşı", Ad: "Binbaşı", kap: "border-violet-300 bg-violet-50", yazi: "text-violet-900" },
  yuzbasi: { ad: "yüzbaşı", Ad: "Yüzbaşı", kap: "border-emerald-300 bg-emerald-50", yazi: "text-emerald-900" },
  tegmen: { ad: "teğmen", Ad: "Teğmen", kap: "border-sky-300 bg-sky-50", yazi: "text-sky-900" },
};

function RutbeSimgesi({ tur, boy }: { tur: Rutbe; boy: string }) {
  if (tur === "binbasi") return <SeritSimgesi zemin={ARA_RUTBE.binbasi.zemin} serit={3} boy={boy} />;
  if (tur === "yuzbasi") return <SeritSimgesi zemin={ARA_RUTBE.yuzbasi.zemin} serit={2} boy={boy} />;
  return tur === "tegmen" ? <TegmenSimgesi boy={boy} /> : <AmiralSimgesi soluk={false} boy={boy} />;
}

function AmiralSimgesi({ soluk, boy = "h-8 w-8" }: { soluk: boolean; boy?: string }) {
  const zemin = soluk ? "#78716c" : "#1e3a8a";
  const altin = soluk ? "#d6d3d1" : "#fbbf24";
  const halka = soluk ? "#a8a29e" : "#f59e0b";
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={boy + " shrink-0"} fill="none">
      <circle cx="16" cy="16" r="15" fill={zemin} />
      <circle cx="16" cy="16" r="13" stroke={halka} strokeWidth="1.5" />
      <path d="M16 4.5l1.3 2.7 3 .4-2.2 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.2-2 3-.4z" fill={altin} />
      <g stroke={altin} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="14.6" r="1.6" />
        <path d="M16 16.2v9.3M12.4 18.6h7.2M9.6 21.4c1.2 3 3.6 4.4 6.4 4.4s5.2-1.4 6.4-4.4" />
      </g>
    </svg>
  );
}

/** Teğmen — tek şeritli omuz işareti. */
function TegmenSimgesi({ boy = "h-8 w-8" }: { boy?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={boy + " shrink-0"} fill="none">
      <circle cx="16" cy="16" r="15" fill="#0c4a6e" />
      <circle cx="16" cy="16" r="13" stroke="#7dd3fc" strokeWidth="1.5" />
      <path d="M16 8l1.3 2.7 3 .4-2.2 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.2-2 3-.4z" fill="#fbbf24" />
      <path d="M9 21h14" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/** Ara rütbe — yıldız altında şerit sayısı rütbeyi söyler (yüzbaşı 2, binbaşı 3). */
function SeritSimgesi({ zemin, serit, boy = "h-8 w-8" }: { zemin: string; serit: number; boy?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={boy + " shrink-0"} fill="none">
      <circle cx="16" cy="16" r="15" fill={zemin} />
      <circle cx="16" cy="16" r="13" stroke="#fcd34d" strokeWidth="1.5" />
      <path d="M16 6l1.3 2.7 3 .4-2.2 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.2-2 3-.4z" fill="#fbbf24" />
      {Array.from({ length: serit }, (_, i) => (
        <path key={i} d={`M9.5 ${17.5 + i * 3.2}h13`} stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** Paslanmış çapa — nişansız eskimiş sayfa. */
function PasSimgesi() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8 shrink-0" fill="none">
      <circle cx="16" cy="16" r="15" fill="#e7e5e4" stroke="#a8a29e" />
      <g stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
        <circle cx="16" cy="9.6" r="1.8" />
        <path d="M16 11.4v13M11.6 14.6h8.8M8.6 18.8c1.4 3.6 4.2 5.6 7.4 5.6s6-2 7.4-5.6" />
      </g>
    </svg>
  );
}

/**
 * İndeksteki TEĞMEN işareti — amiral rozetinden AYRI görünür: deniz mavisi
 * zemin, tek şerit simgesi, "Teğmen" yazısı (amiral altın/amber). Aynı süre
 * kuralı: bir yılı aşınca çizilmez.
 */
export function TegmenRutbe({ iso, sunucuAni }: { iso: string; sunucuAni: number }) {
  const [simdi, setSimdi] = useState(sunucuAni);
  useEffect(() => setSimdi(Date.now()), []);
  const gun = gecenGun(iso, simdi);
  if (gun === null || gun > NISAN_SURESI_GUN) return null;
  return (
    <span className="inline-flex shrink-0 items-center gap-1 self-center rounded-full border border-sky-300 bg-sky-50 py-0.5 pl-0.5 pr-1.5" title="Teğmen sayfası" aria-label="Teğmen sayfası" role="img">
      <TegmenSimgesi boy="h-4 w-4" />
      <span aria-hidden="true" className="text-[10px] font-black uppercase tracking-wider text-sky-900">Teğmen</span>
    </span>
  );
}

// Bu dosya betikle üretildi: scripts/arac-metadata.cjs
// Elle düzenleme — başlık ve açıklama app/tools/page.tsx içindeki
// TOOLS_DATABASE'ten türetilir, betiği yeniden çalıştırmak üzerine yazar.
import type { Metadata } from "next";
import type { ReactNode } from "react";import Link from "next/link";
import { JsonLd, aracSemasi, kirintiSemasi } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "KDIGO KBH Sınıflaması — GFR × albüminüri risk ısı",
  description: "KDIGO KBH Sınıflaması: GFR × albüminüri risk ısı haritası — G/A evresi, izlem sıklığı, sevk. Ücretsiz klinik hesaplayıcı — MediSea.",
  alternates: { canonical: "/tools/kdigo-kbh" },
  manifest: "/manifest/arac/kdigo-kbh",
  openGraph: {
    type: "website",
    title: "KDIGO KBH Sınıflaması — GFR × albüminüri risk ısı",
    description: "KDIGO KBH Sınıflaması: GFR × albüminüri risk ısı haritası — G/A evresi, izlem sıklığı, sevk. Ücretsiz klinik hesaplayıcı — MediSea.",
    url: "/tools/kdigo-kbh",
  },
};

export default function AracDuzen({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd
        veri={aracSemasi({
          ad: "KDIGO KBH Sınıflaması",
          aciklama: "KDIGO KBH Sınıflaması: GFR × albüminüri risk ısı haritası — G/A evresi, izlem sıklığı, sevk. Ücretsiz klinik hesaplayıcı — MediSea.",
          yol: "/tools/kdigo-kbh",
        })}
      />
      <JsonLd
        veri={kirintiSemasi([
          { ad: "MediSea", yol: "/" },
          { ad: "Klinik Araçlar", yol: "/tools" },
          { ad: "KDIGO KBH Sınıflaması", yol: "/tools/kdigo-kbh" },
        ])}
      />
      {children}
      <nav aria-label="Bu araçla ilgili konular" className="bg-slate-50 px-4 pb-6 font-sans">
        <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-sans mt-0 mb-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
            Bu araçla ilgili konular
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <li>
              <Link href="/topics/nefroloji/farmakoloji-finerenon" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Finerenon: Steroid Olmayan MRA ve Diyabetik Böbrek Hastalığı
              </Link>
            </li>
            <li>
              <Link href="/topics/endokrinoloji/hiperfosfatemi-CKD" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                KBH'da Hiperfosfatemi: Kapsamlı Yönetim ve Patofizyoloji
              </Link>
            </li>
            <li>
              <Link href="/topics/kardiyoloji/aprocitentan-direncsiz-kbh-kullanimi" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Dirençli HT Olmayan KBH'da Aprocitentan Kullanımı
              </Link>
            </li>
            <li>
              <Link href="/topics/nefroloji/kbh-ilerlemeyi-yavaslatma" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                KBH'de İlerlemeyi Yavaşlatma: Kanıta Dayalı Tedavi
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <nav aria-label="Aynı kategoriden araçlar" className="bg-slate-50 px-4 pb-10 font-sans">
        <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-sans mt-0 mb-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
            Nefroloji kategorisinden
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <li>
              <Link href="/tools/ktv" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Kt/V — Daugirdas II
              </Link>
            </li>
            <li>
              <Link href="/tools/mehran-kin" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Mehran Kontrast Nefropatisi Skoru
              </Link>
            </li>
            <li>
              <Link href="/tools/osmolal-gap" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Serum Osmolal Gap
              </Link>
            </li>
            <li>
              <Link href="/tools/egfr-sistatin" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Sistatin C ile eGFR
              </Link>
            </li>
            <li>
              <Link href="/tools/sodium" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Sodyum Yönetimi
              </Link>
            </li>
            <li>
              <Link href="/tools/spot-urine" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Spot İdrar Hesaplamaları
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

// Bu dosya betikle üretildi: scripts/arac-metadata.cjs
// Elle düzenleme — başlık ve açıklama app/tools/page.tsx içindeki
// TOOLS_DATABASE'ten türetilir, betiği yeniden çalıştırmak üzerine yazar.
import type { Metadata } from "next";
import type { ReactNode } from "react";import Link from "next/link";
import { JsonLd, aracSemasi, kirintiSemasi } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Kt/V — Daugirdas II — Hemodiyaliz yeterliliği · spKt/V",
  description: "Kt/V — Daugirdas II: Hemodiyaliz yeterliliği · spKt/V · eKt/V · URR. Ücretsiz klinik hesaplayıcı — MediSea.",
  alternates: { canonical: "/tools/ktv" },
  manifest: "/manifest/arac/ktv",
  openGraph: {
    type: "website",
    title: "Kt/V — Daugirdas II — Hemodiyaliz yeterliliği · spKt/V",
    description: "Kt/V — Daugirdas II: Hemodiyaliz yeterliliği · spKt/V · eKt/V · URR. Ücretsiz klinik hesaplayıcı — MediSea.",
    url: "/tools/ktv",
  },
};

export default function AracDuzen({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd
        veri={aracSemasi({
          ad: "Kt/V — Daugirdas II",
          aciklama: "Kt/V — Daugirdas II: Hemodiyaliz yeterliliği · spKt/V · eKt/V · URR. Ücretsiz klinik hesaplayıcı — MediSea.",
          yol: "/tools/ktv",
        })}
      />
      <JsonLd
        veri={kirintiSemasi([
          { ad: "MediSea", yol: "/" },
          { ad: "Klinik Araçlar", yol: "/tools" },
          { ad: "Kt/V — Daugirdas II", yol: "/tools/ktv" },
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
              <Link href="/topics/nefroloji/akut-bobrek-hasari" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Akut Böbrek Hasarı (ABH)
              </Link>
            </li>
            <li>
              <Link href="/topics/nefroloji/diyaliz-tedavisi" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Diyaliz (Renal Replasman Tedavisi)
              </Link>
            </li>
            <li>
              <Link href="/topics/nefroloji/kbh-hiperfosfatemi-yonetimi" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                Kronik Böbrek Hastalığında Hiperfosfatemi Yönetimi
              </Link>
            </li>
            <li>
              <Link href="/topics/nefroloji/sglt2-ileri-kbh-diyaliz" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                İleri KBH, Diyaliz ve Yaşlıda SGLT2 İnhibitörleri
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
            <li>
              <Link href="/tools/stone-skoru" className="block rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-600 hover:border-blue-900/30 hover:text-blue-900 transition-colors">
                STONE Skoru
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}


// FILE: web/app/api/topics/[slug]/route.ts
import { backendBase } from "@/lib/backend";
import { yoneticiMi, yetkisizYanit } from "@/lib/yonetici";
import { NextRequest } from "next/server";
import fs from "fs";
import path from "path";
import { konuDuzenle } from "@/lib/konu-duzenle";

// content/canonical/{branch}/{slug}.json dosyasını bulur.
// branch biliniyorsa doğrudan oraya bakar; bilinmiyorsa tüm branşları tarar.
/**
 * KAPSAMA DENETİMİ — çözülen yol kökün ALTINDA mı?
 *
 * `branch` sorgu dizesinden geliyor, yani tümüyle çağıranın denetiminde.
 * Ölçüldü: `branch="../.."` + `slug="package"` -> `web/package.json`, ve o
 * dosya VAR. Uç yalnızca var olan dosyaya yazıyor ama bu onu korumuyordu;
 * `meta.updatedAt` eklenip geri yazılırdı.
 *
 * Çare karakter beyaz listesi DEĞİL: içerik slugları Türkçe karakter ve
 * boşluk taşıyor (`ascit-sıvısı`, `FGF-23 vs PTH`), ASCII bir liste meşru
 * konuları reddederdi. Kapsama denetimi karakterden bağımsız ve tam.
 */
function kokIcinde(hedef: string, kok: string): boolean {
  const h = path.resolve(hedef);
  const k = path.resolve(kok);
  return h === k || h.startsWith(k + path.sep);
}

/**
 * BELİRSİZ SLUG SESSİZCE ÇÖZÜLMEZ.
 *
 * Eski sürüm ilk eşleşmeyi döndürüyordu. Ölçüldü: 455 slug'ın 1'i iki
 * branşta duruyor (`lipid-ezetimibe`) ve HİÇBİR yönetim ekranı `branch`
 * göndermiyor — üçü de yalnızca `lang` ve `section` gönderiyor. Yani
 * `readdirSync` sırası karar veriyordu: kardiyoloji sürümü düzenlenemez
 * durumdaydı ve ona yapılan her düzenleme endokrinoloji dosyasına
 * yazılıyordu.
 *
 * Bu yüzden fonksiyon TEK dosya değil ADAY LİSTESİ döndürüyor; kararı
 * çağıran veriyor ve birden fazla aday varsa DURUYOR.
 */
function canonicalAdaylari(slug: string, branch?: string | null): string[] {
  const canonicalRoot = path.join(process.cwd(), "content", "canonical");

  if (branch) {
    const direct = path.join(canonicalRoot, branch, `${slug}.json`);
    return kokIcinde(direct, canonicalRoot) && fs.existsSync(direct) ? [direct] : [];
  }

  if (!fs.existsSync(canonicalRoot)) return [];
  const branches = fs.readdirSync(canonicalRoot).filter((d) =>
    fs.statSync(path.join(canonicalRoot, d)).isDirectory()
  );
  const bulunan: string[] = [];
  for (const b of branches) {
    const candidate = path.join(canonicalRoot, b, `${slug}.json`);
    /* `slug` de rota parametresinden geliyor; aynı denetim ona da uygulanır. */
    if (kokIcinde(candidate, canonicalRoot) && fs.existsSync(candidate)) bulunan.push(candidate);
  }
  return bulunan;
}

export async function GET(req: NextRequest, ctx: { params: Promise<{ slug: string }> }) {
  const backend = backendBase(); 
  const params = await ctx.params;
  const slug = params.slug;
  
  // 1. Temel Hedef URL Tanımı
  const url = new URL(`/api/topics/${encodeURIComponent(slug)}`, backend);

  // 2. 🔍 QUERY STRING KAÇAĞI ÖNLEMİ: Orijinal URL'deki tüm filtreleri (?page=2, ?search=vs.) hedefe ekliyoruz
  const originalUrl = new URL(req.url);
  for (const [key, value] of originalUrl.searchParams.entries()) {
    url.searchParams.append(key, value);
  }

  // 3. 🛡️ HEADER / COOKIE KAÇAĞI ÖNLEMİ: İstek başlıklarını güvenle kopyalıyoruz
  const headers = new Headers();
  req.headers.forEach((value, key) => {
    // Hop-by-hop başlıklarını proxy güvenliği için eliyoruz
    if (["host", "connection"].includes(key.toLowerCase())) return;
    headers.set(key, value);
  });

  try {
    // 4. Backend Sunucusuna Güvenli İstek
    const res = await fetch(url.toString(), {
      method: "GET",
      headers,
      cache: "no-store",
    });

    // 5. YANIT BAŞLIKLARI KORUMASI: Gelen content-type ve set-cookie öğelerini sızdırmadan istemciye iletiyoruz
    const outHeaders = new Headers();
    const passThrough = [
      "content-type",
      "content-length",
      "set-cookie",
      "cache-control",
      "etag",
    ];
    res.headers.forEach((value, key) => {
      if (passThrough.includes(key.toLowerCase())) {
        outHeaders.append(key, value);
      }
    });

    const data = await res.arrayBuffer();
    return new Response(data, { status: res.status, headers: outHeaders });

  } catch (error) {
    // 6. 🚨 BACKEND KAPALIYSA JOKER KORUMA: Frontend'in çökmemesi için güvenli JSON yanıtı
    console.error(`Topics API hatası (${slug}):`, error);
    return new Response(
      JSON.stringify({
        success: false,
        message: "Veri sunucusuna şu anda ulaşılamıyor. Yedek koruma devrede.",
        data: null
      }),
      { 
        status: 200, // Frontend bileşenlerinin Error Boundary patlaması yaşamaması için 200 dönüyoruz
        headers: { "Content-Type": "application/json" } 
      }
    );
  }
}
export async function PUT(
  req: NextRequest,
  ctx: { params: Promise<{ slug: string }> }
) {
  // Yetki kontrolü: bu uç content/canonical/<branş>/<konu>.json dosyasına
  // DOĞRUDAN yazıyor ve hiçbir kontrolü yoktu. Ölçümle görüldü — yetkisiz
  // bir PUT gerçek bir konuyu gerçekten değiştirdi.
  if (!(await yoneticiMi())) return yetkisizYanit();

  // 🚀 Next.js 15 kuralı: Önce Promise olan params yapısını çözüyoruz
  const params = await ctx.params;
  const slug = String(params?.slug || "").trim();
  const branch = req.nextUrl.searchParams.get("branch");

  if (!slug) {
    return Response.json({ ok: false, error: "Konu (slug) belirtilmedi." }, { status: 400 });
  }

  // İçerik Paneli artık ayrı bir backend'e değil, sitenin gerçekten okuduğu
  // content/canonical/{branch}/{slug}.json dosyasına doğrudan yazar.
  if (process.env.VERCEL) {
    if (!branch) return Response.json({ ok: false, error: "branch belirtilmedi." }, { status: 400 });
    return githubaKaydet(slug, branch, req);
  }

  const adaylar = canonicalAdaylari(slug, branch);

  if (adaylar.length === 0) {
    return Response.json(
      { ok: false, error: `Dosya bulunamadı: ${branch ? `${branch}/` : ""}${slug}.json` },
      { status: 404 }
    );
  }

  /* Belirsizlik sessizce çözülmez: hangi branş olduğu söylenmeden yazmak,
     kullanıcının düzenlediğini sandığı dosyadan BAŞKASINI değiştirir. */
  if (adaylar.length > 1) {
    const branslar = adaylar.map((p) => path.basename(path.dirname(p)));
    return Response.json(
      {
        ok: false,
        error: `"${slug}" birden fazla branşta var: ${branslar.join(", ")}. ` +
          `Hangisini düzenlediğinizi ?branch=<branş> ile belirtin.`,
        branslar,
      },
      { status: 409 }
    );
  }

  const filePath = adaylar[0];

  try {
    const payload = await req.json().catch(() => ({} as any));
    const raw = fs.readFileSync(filePath, "utf-8");
    fs.writeFileSync(filePath, konuDuzenle(raw, payload), "utf-8");
    return Response.json({ ok: true, message: `Konu (${slug}) kaydedildi.` }, { status: 200 });
  } catch (err: any) {
    console.error(`Konu güncelleme hatası (${slug}):`, err);
    return Response.json(
      { ok: false, error: err?.message || "Kaydetme sırasında beklenmeyen bir hata oluştu." },
      { status: 500 }
    );
  }
}

/**
 * CANLI YOL — sunucusuz ortamda disk salt okunur; kayıt GitHub'a commit olur,
 * Vercel o commit'i görüp yeniden dağıtır (~1–3 dk). Yerelde (VERCEL yok)
 * dosyaya yazılmaya devam edilir. Dosya GitHub'dan okunur: dağıtımdaki kopya
 * bir önceki kayıttan geride olabilir, onun üstüne yazmak kaydı silerdi.
 */
async function githubaKaydet(slug: string, branch: string, req: NextRequest) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return Response.json(
      { ok: false, error: "Canlıda kaydetme kapalı: Vercel'de GITHUB_TOKEN tanımlı değil." },
      { status: 503 }
    );
  }
  const repo = process.env.GITHUB_REPO || "bodidik/MediSea-GH1";
  const dal = process.env.GITHUB_BRANCH || "main";
  if (/[\\/]|\.\./.test(branch) || /[\\/]|\.\./.test(slug)) {
    return Response.json({ ok: false, error: "Geçersiz konu yolu." }, { status: 400 });
  }
  const yol = `web/content/canonical/${branch}/${slug}.json`;
  const api = `https://api.github.com/repos/${repo}/contents/${yol.split("/").map(encodeURIComponent).join("/")}`;
  const basliklar = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  try {
    const payload = await req.json().catch(() => ({} as any));
    const g = await fetch(`${api}?ref=${encodeURIComponent(dal)}`, { headers: basliklar, cache: "no-store" });
    if (g.status === 404) {
      return Response.json({ ok: false, error: `Dosya bulunamadı: ${branch}/${slug}.json` }, { status: 404 });
    }
    if (!g.ok) throw new Error(`GitHub okuma hatası: HTTP ${g.status}`);
    const dosya = await g.json();
    const raw = Buffer.from(String(dosya.content || ""), "base64").toString("utf-8");
    const yeni = konuDuzenle(raw, payload);
    if (yeni === raw) {
      return Response.json({ ok: true, message: "Değişiklik yok, commit atılmadı." }, { status: 200 });
    }
    const p = await fetch(api, {
      method: "PUT",
      headers: { ...basliklar, "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `Duzenleyici: ${branch}/${slug}`,
        content: Buffer.from(yeni, "utf-8").toString("base64"),
        sha: dosya.sha,
        branch: dal,
      }),
    });
    if (p.status === 409 || p.status === 422) {
      return Response.json(
        { ok: false, error: "Dosya bu arada başka bir commit'le değişti. Sayfayı yenileyip tekrar dene." },
        { status: 409 }
      );
    }
    if (!p.ok) throw new Error(`GitHub yazma hatası: HTTP ${p.status}`);
    return Response.json(
      { ok: true, yayin: true, message: "Kaydedildi (GitHub). Yayına girmesi ~1–3 dakika sürer." },
      { status: 200 }
    );
  } catch (err: any) {
    console.error(`Konu GitHub kaydı hatası (${slug}):`, err);
    return Response.json({ ok: false, error: err?.message || "GitHub kaydı başarısız." }, { status: 500 });
  }
}

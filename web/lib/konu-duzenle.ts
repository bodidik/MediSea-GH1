/**
 * Konu düzenleyicisinin (InlineTopicEditor) kaydı — saf dönüşüm.
 *
 * Ham dosya metni + istemci yükü → yeni ham metin. Hem yerel dosya yazımı
 * hem canlıdaki GitHub commit yolu AYNI fonksiyonu çağırır (iki gerçeklik yok).
 *
 * Üç kural:
 * - Biçim korunur: dosya baştan yazılmaz, yalnız DEĞİŞEN üst düzey anahtarın
 *   değeri metinde yerinde değiştirilir (satır sonu ve girinti özgün dosyadan).
 *   Eskiden her kayıt 2 boşlukla yeniden yazıyordu; elle biçimlenmiş dosyalarda
 *   (satır içi `tags` dizileri) tek harflik düzeltme bütün dosyayı diff'e sokuyordu.
 * - updatedAt kuralı (updatedat-denetim CI kapısı): başlık/bölüm metni
 *   değiştiyse "Güncelleme" tarihi bugüne ilerler; yalnız özet ya da aynı
 *   içerik tarihe dokunmaz.
 * - Bölüm şeması: heading + html (+ V dışındaki visibility).
 */
const AYLAR = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

export function bugunTr(simdi = new Date()): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Istanbul",
      year: "numeric",
      month: "numeric",
      day: "numeric",
    })
      .formatToParts(simdi)
      .map((x) => [x.type, x.value])
  );
  return `${Number(p.day)} ${AYLAR[Number(p.month) - 1]} ${p.year}`;
}

/** Üst düzey nesnenin her anahtarı için değerin [başlangıç, bitiş) aralığı. */
function ustAnahtarlar(t: string): Map<string, [number, number]> | null {
  const m = new Map<string, [number, number]>();
  let i = 0;
  const bosluk = () => {
    while (i < t.length && /\s/.test(t[i])) i++;
  };
  const dize = () => {
    const bas = i++;
    while (i < t.length && t[i] !== '"') i += t[i] === "\\" ? 2 : 1;
    i++;
    return t.slice(bas, i);
  };
  const deger = () => {
    if (t[i] === '"') return void dize();
    if (t[i] === "{" || t[i] === "[") {
      let derin = 0;
      while (i < t.length) {
        const c = t[i];
        if (c === '"') { dize(); continue; }
        if (c === "{" || c === "[") derin++;
        if (c === "}" || c === "]") { derin--; if (derin === 0) { i++; return; } }
        i++;
      }
      return;
    }
    while (i < t.length && !/[,}\s]/.test(t[i])) i++;
  };
  bosluk();
  if (t[i] !== "{") return null;
  i++;
  for (;;) {
    bosluk();
    if (t[i] === "}") return m;
    if (t[i] !== '"') return null;
    const anahtar = JSON.parse(dize());
    bosluk();
    if (t[i] !== ":") return null;
    i++;
    bosluk();
    const bas = i;
    deger();
    m.set(anahtar, [bas, i]);
    bosluk();
    if (t[i] === ",") { i++; continue; }
    if (t[i] === "}") return m;
    return null;
  }
}

/** Değeri, anahtarın bulunduğu satırın girintisiyle biçimle. */
function bicimle(t: string, bas: number, v: unknown, girinti: string, nl: string): string {
  const satirBasi = t.lastIndexOf("\n", bas - 1) + 1;
  const taban = /^[ \t]*/.exec(t.slice(satirBasi))![0];
  return JSON.stringify(v, null, girinti).split("\n").join(nl + taban);
}

export function konuDuzenle(ham: string, payload: any, bugun = bugunTr()): string {
  const bom = ham.charCodeAt(0) === 0xfeff ? "﻿" : "";
  const t = bom ? ham.slice(1) : ham;
  const nl = /\r\n/.test(t) ? "\r\n" : "\n";
  const data = JSON.parse(t);
  const eski = JSON.parse(t);

  // Boş özet, özeti olmayan dosyaya "summary": "" anahtarı eklemesin (gürültü diff).
  if (typeof payload?.summary === "string" && (payload.summary || "summary" in data)) {
    data.summary = payload.summary;
  }
  if (Array.isArray(payload?.sections)) {
    data.sections = payload.sections.map((b: any) => {
      const s: Record<string, any> = {
        heading: b.heading || b.title || "Başlıksız Blok",
        html: b.html || b.text || "",
      };
      if (b.visibility && b.visibility !== "V") s.visibility = b.visibility;
      return s;
    });
  }
  if (JSON.stringify([data.title, data.sections]) !== JSON.stringify([eski.title, eski.sections])) {
    data.meta = { ...(data.meta || {}), updatedAt: bugun };
  }

  const degisen = Object.keys(data).filter((k) => JSON.stringify(data[k]) !== JSON.stringify(eski[k]));
  if (degisen.length === 0) return ham;

  const satirlar = t.split(/\r?\n/);
  const g = satirlar.length > 2 ? /^([ \t]+)\S/.exec(satirlar[1])?.[1] ?? "  " : "";
  const araliklar = ustAnahtarlar(t);

  // Yerinde değiştirilemeyen durum (yeni anahtar, tek satırlık dosya, okunamayan
  // yapı) → bütün dosyayı aynı girinti ve satır sonuyla yeniden yaz.
  if (!g || !araliklar || degisen.some((k) => !araliklar.has(k))) {
    let out = JSON.stringify(data, null, g || undefined);
    if (/\n$/.test(t)) out += "\n";
    return bom + out.replace(/\n/g, nl);
  }

  let out = t;
  for (const k of degisen.sort((a, b) => araliklar.get(b)![0] - araliklar.get(a)![0])) {
    const [bas, son] = araliklar.get(k)!;
    let yeni: string;
    if (k === "meta") {
      // meta'da yalnız updatedAt değişir; satır içi biçimi (tags dizisi) koru.
      const parca = t.slice(bas, son);
      const r = /("updatedAt"\s*:\s*)"(?:[^"\\]|\\.)*"/;
      yeni = r.test(parca)
        ? parca.replace(r, (_m, on) => on + JSON.stringify(data.meta.updatedAt))
        : bicimle(t, bas, data.meta, g, nl);
    } else {
      yeni = bicimle(t, bas, data[k], g, nl);
    }
    out = out.slice(0, bas) + yeni + out.slice(son);
  }
  return bom + out;
}

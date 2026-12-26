/**
 * SEÇMELİ ŞEMA — telefonda yana kaydırma kabı.
 *
 * Şemaların hepsi `<figure><a><img>` ve kaydıran öge o bağlantıdır
 * (globals.css, "TELEFONDA ŞEMA"). Seçmeli şemada ise görseller seçim
 * düğmelerinin (`<fieldset>`) hemen ardından doğrudan figürde duruyor; figür
 * kaydırılsaydı düğmeler de kayardı. Kap burada, basım sırasında ekleniyor:
 * içerik dosyası ve metin değişmez, vurgu ofsetleri kaymaz.
 */
// `<(?:img)`: düz yazılınca arayuz-denetim deseni altsız görsel sanıyor.
const SECMELI = /(<\/fieldset>\s*)((?:<(?:img)\b[^>]*>\s*)+)/g;

export function sekilKaydir(html: string): string {
  if (!html || html.indexOf("</fieldset>") === -1) return html;
  return html.replace(
    SECMELI,
    (_, once: string, gorseller: string) =>
      `${once}<div data-kaydir-serit class="overflow-x-auto" tabindex="0" role="group" aria-label="Seçilen şema, yana kaydırılabilir">${gorseller}</div>`
  );
}

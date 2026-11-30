# MediSea — proje notları

Dahiliye asistanları ve uzmanları için tıp eğitim platformu. İki paket:

| Dizin | Ne | Çalıştırma |
|---|---|---|
| `web/` | Next.js 15 (App Router) — site, premium YDUS, klinik hesaplayıcılar | `npm run dev` (port 3000) |
| `server/` | Express + MongoDB — arka uç API | `npm start` (port 4000) |

İçerik dosya sisteminde durur, veritabanında değil:
`web/content/canonical/<branş>/<konu>.json` (açık site) ve
`web/content/premium/ydus/{topics,quizzes,flashcards,pearls}/<branş>/…` (premium).

---

## Komutlar ve doğrulama

```bash
cd web
npm run dev        # geliştirme
npm run lint       # CI 2. kapı
npm run typecheck  # CI 3. kapı
npm run build      # CI 4. kapı
```

### ⚠ CI ÜÇ ADIM DEĞİL — bu satır bir kez yanlış yazıldı ve 1,5 gün kırmızıya mal oldu

Bu bölüm bir dönem *"CI sırayla `npm ci → lint → typecheck → build` çalıştırır"*
diyordu. YANLIŞTI. `.github/workflows/ci.yml`in Web işi bugün (26 Eki 2026)
**yirmi dokuz adım** çalıştırıyor: üçü kurulum (checkout · setup-node · npm ci),
**yirmi altısı kapı**. Sıra şu ve `build` artık SON DEĞİL — arkasında
derlenmiş HTML'i ölçen dil kapısı var:

```
npm ci → lint → typecheck
  → link-denetim → soru-denetim
  → arac-metadata --kontrol → baslik-index --kontrol → ilgili-index --kontrol
  → arac-konu-index --kontrol
  → kaynak-denetim (+ --negatif)
  → arayuz-denetim (+ --negatif)
  → ic-bilesen-denetim (+ --negatif)
  → saydamlik-denetim --kapi (+ --negatif)
  → renk-cifti-denetim --kapi (+ --negatif)
  → dil-index --kontrol → dil-denetim (+ --negatif)
  → yorum-korlugu-denetim
  → updatedat-denetim --kapi (+ --negatif)   # metin değişti, Güncelleme tarihi ilerlemedi mi
  → build
  → dil-denetim --cikti .next
```

**BU SAYIYI OKUMA, SAYDIR** — liste bir kez 15 yazıyordu, gerçek 17'ydi;
sonra `arac-konu-index` eklendi ve fark CI'ı kırmızıya düşürdü:

```bash
grep -c '^        - name:' .github/workflows/ci.yml   # Web + Server işleri
sed -n '/name: Web/,/name: Server/p' .github/workflows/ci.yml | grep '- name:'
```

Bedeli ölçüldü: `ilgili-index --kontrol` düştüğü için **97 koşum boyunca
(1,5 gün) CI kırmızıydı** ve build CI'da hiç çalışmadı — ama her turda
"dört kapı geçti" raporlanıyordu, çünkü yerelde yalnızca üç adım
sürülüyordu. **Kapı senin çalıştırdığın komut değil, CI'ın çalıştırdığı
komuttur.**

Yerelde HEPSİNİ sürmenin yolu (`npm ci` BİLEREK yok — çalışan ortamı bozar):

```bash
cd web
for k in link-denetim.cjs soru-denetim.cjs          "arac-metadata.cjs --kontrol" "baslik-index.cjs --kontrol"          "ilgili-index.cjs --kontrol" "arac-konu-index.cjs --kontrol"          kaynak-denetim.cjs "kaynak-denetim.cjs --negatif"          arayuz-denetim.cjs "arayuz-denetim.cjs --negatif"          ic-bilesen-denetim.cjs "ic-bilesen-denetim.cjs --negatif"          "saydamlik-denetim.cjs --kapi" "saydamlik-denetim.cjs --negatif"          "renk-cifti-denetim.cjs --kapi" "renk-cifti-denetim.cjs --negatif"          "dil-index.cjs --kontrol" dil-denetim.cjs "dil-denetim.cjs --negatif"          yorum-korlugu-denetim.cjs; do
  node scripts/$k >/dev/null 2>&1 && echo "OK    $k" || echo "DUSTU $k"
done
npm run lint && npm run typecheck
NEXT_DIST_DIR=.next-verify npm run build
node scripts/dil-denetim.cjs --cikti .next-verify
```

CI ilk hatada durduğu için **bir adımı düzeltmek arkasındakini açığa
çıkarabilir**; yukarıdaki döngü durmadan hepsini sürüyor, yani tabloyu tek
seferde veriyor. Gönderdikten sonra `gh run list --limit 3` ile sonucu
GÖR — yeşil olduğunu varsayma.

**Canlı `next dev` varken derleme doğrulaması:**

```bash
NEXT_DIST_DIR=.next-verify npm run build
```

`next build` normalde `next dev` ile aynı `.next` dizinini ezip geliştirme
sunucusunu bozar. `next.config.js` bunun için env ile ayarlanabilir bir
`distDir` tutar. İşin bitince `.next-verify`'ı sil.

### ⚠ `npm ci` çalışan geliştirme ortamında kullanma

`npm ci`, **`--dry-run` verilse bile** `node_modules` dizinini siler. Bir kez
"zararsız bir kontrol" diye çalıştırıldı ve kurulumu 161 pakete budadı,
`node_modules/.bin` boşaldı, `lint`/`typecheck` "kod hatası" gibi görünen
şekilde düştü. Kilit dosyasının `package.json` ile uyumunu sınamak
istiyorsan manifest karşılaştırmasıyla yap; onarım gerekirse
`npm install` kullan (`npm ci` dev sunucusu dosyaları tuttuğu için
Windows'ta EPERM verir).

---

## Bilinmesi gereken yapılandırma tuzakları

Bunların hepsi gerçekten yaşandı; tekrar etmesin diye yazıldı.

**`web/tsconfig.json` Expo'yu miras almamalı.** Bir dönem
`"extends": "expo/tsconfig.base"` vardı. Web tarafı Next.js, Expo değil.
Üstelik bu bağ proje içinde çözülmüyor, Node yukarı yürüyüp
`C:\Users\<kullanıcı>\node_modules\expo\` paketini buluyordu. Expo tabanı
`customConditions: ["react-native"]` enjekte ediyor, buradaki
`moduleResolution` ile çakışıyor ve **`tsc` yapılandırma hatasında durup
hiçbir dosyayı denetlemiyordu.** Tip denetiminin gerçekten çalıştığından
şüphelenirsen kasten hatalı bir dosya koyup yakalandığını doğrula.

**`.eslintrc.js` silinmemeli.** Yoksa `next lint` etkileşimli soru sorar ve
CI'da adım düşer. İçinde `react/no-unescaped-entities` kapalıdır: uygulama
metni Türkçe, kesme işareti her yerde geçiyor. Kuralın yakaladığı gerçek
tehlike olan kaçırılmış `<` ve `>` karakterlerini TypeScript zaten sözdizimi
hatası olarak verir.

**`web/next.config.js`** üç iş yapar: `output: 'standalone'` (Dockerfile'ın
runner aşaması `.next/standalone` bekler), `outputFileTracingRoot: __dirname`
(Next, birden fazla lockfile görünce çalışma alanı kökünü **projenin dışına**
seçiyordu) ve yukarıdaki `distDir` kaçışı.

**Dockerfile'ın builder aşamasında `NODE_ENV=production` ayarlama.** npm o
zaman devDependencies'i atlar; `typescript`, `tailwindcss`, `postcss`,
`autoprefixer` devDependency ve `next build` onlarsız çalışmaz.

---

## Çalışma araçları (vurgulama · not · tekrar)

Kullanıcının kendi işaretlemelerinden beslenen çalışma döngüsü:
**oku → vurgula → tekrar et → kaynağa dön.** Tamamı tarayıcıda
(`localStorage`) durur, sunucu gerektirmez.

### Bir sayfayı vurgulanabilir yapmak

İçeriği saran elemana `data-readable` ekle. Aynı sayfada birden fazla
bağımsız bölüm varsa **her birine kimlik ver**:

```tsx
<div data-readable>…</div>                    {/* tek bölüm */}
<div data-readable={`soru:${soru.id}`}>…</div> {/* içerik değişen sayfa */}
```

Kimlik şart, çünkü soru çözüm gibi sayfalarda **yol değişmeden içerik
değişir**; sıra numarası orada yanlış içeriğe yapışır. Değersiz yazılan
`data-readable` DOM'a `"true"` olarak basılır ve kimlik SAYILMAZ (bkz.
`keyOf`) — aksi halde iki değersiz konteyner çakışırdı.

Şu an bağlı yüzeyler: konu detayı, premium YDUS konu sayfası, inciler
(`pearl:<id>`), soru çözüm açıklaması (`soru:<set>:<id>`), vaka adımı
(`vaka:adim-<n>:klinik` ve `vaka:adim-<n>:aciklama`).

### Dosyalar

| Dosya | Sorumluluk |
|---|---|
| `app/lib/reading-marks.ts` | Vurgu konumlandırma (konteyner kimliği + karakter ofseti), `<mark>` boyama/sökme |
| `app/lib/study-index.ts` | Not ve vurguları tek listede toplama, başlık dizini |
| `app/lib/review-deck.ts` | Kart üretimi, SM-2 benzeri takvim, çalışma günlüğü |
| `app/lib/study-backup.ts` | Kayıpsız JSON yedek: dışa aktar / kuru prova / birleştir |
| `app/components/ReadingTools.tsx` | Seçim araç çubuğu + vurgu paneli |
| `app/components/NotePanel.tsx` | Kenar not defteri (yazı + kalemle çizim) |
| `app/components/StrokePreview.tsx` | Vuruşları SVG'ye basar (önizleme ve tekrar kartı aynı veriden) |

Sayfalar: `/calisma-alanim` (toplu görünüm, kapsama, yedekleme),
`/tekrar` (tekrar oturumu).

### Depo anahtarları

```
medisea:marks:v2:<yol>    vurgular            medisea:review:v1   tekrar takvimi
medisea:notes:v1:<yol>    not + çizim         medisea:log:v1      günlük çalışma
medisea:index:v1          yol → başlık        medisea:hint:…      tanıtım kartı
medisea:seyir:v1          seyir defteri       medisea:deniz:kapali  sürpriz tercihi (yedeğe GİRMEZ)
ydus_premium_user         premium puan (XP · kazanımlar · konular) — yedek+senkronda; birleştirme `puanBirlestir` (app/lib/xp.ts)
medisea:pgun:v1           premium günlük çalışma (gün → eylem) — seri = bu + log birleşimi (app/lib/premium-gun.ts); yedek+senkronda, gün başına büyük olan
medisea:gununsorusu       günün sorusuna o gün verilen cevap (yedeğe GİRMEZ, ertesi gün anlamsız); soru /api/gunun-sorusu'dan, erişim kapısının arkasında
quiz-progress-<iç id>     yarım quiz imleci (cihaza özel, yedeğe GİRMEZ); t·b·u·ad·n alanları panodaki "Kaldığın yerden devam" kartı için — u = ADRESTEKİ dosya kimliği
```

### Deniz sürprizleri (19 Eylül 2026)

Oturum açmış kullanıcıya nadir, hak edilmiş görünümler: yelkenli (25 dk
kesintisiz okuma) · papağan (seri eşiği) · fener (00–05'te 10 dk okuma) ·
okaliptüs (konu sonu) · yunus (tekrar kartı eşiği) · martı (rastgele, 3 günde
en fazla bir). Sürücü `DenizSurprizleri.tsx` (kökte, `providers.tsx`), veri
`lib/seyir.ts`, defter + aç/kapa `/calisma-alanim`. Soru/vaka/hızlı
tekrar/araç yollarında ve hareket azaltmada ÇIKMAZ; sekme gizliyken animasyon
DURUR (ömür = `animationend`). Geliştirmede `window.__denizSurpriz("yelkenli")`
deftere yazmadan gösterir. Canlı ölçüm tablosu arşivde.

### Yedek (`study-backup.ts`): yeni depo anahtarı ALTI yere girer

Sürüm eki şema değişince artar. Markdown dışa aktarımı **kayıplıdır** (çizim
ve takvim gitmez). Yeni anahtar eklerken ALTI yeri birden güncelle: `Backup`
tipi · `readAll` · `parseBackup` (eski yedekte alan YOKTUR, boş nesneye
düşmeli) · `applyImport` birleştirme dalı · `applyImport` **"üzerine yaz"
silme listesi** (`VERİ_ONEKI`) · `write`. Unutmak sessiz veri kaybıdır
(`log` ve `medisea:kartlar:v1:*` bir dönem yedekten de senkrondan da
düşüyordu); altıncısı en kolay kaçanıdır — silme listesine girmeyen anahtar
"üzerine yaz"da hayalet gibi kalır.

**Birleştirme kuralı alanın anlamına göre seçilir:** notlarda "yeni olan
kazanır", kart işaretlerinde birleşim (`new Set`) — "biliyorum" tek yönlü
bilgidir.

Doğrulama tarayıcıda gerçek dosyayla (`DataTransfer` ile `File` →
`input[type=file]`); dört durum: dışa aktarımda sayı · birleşimde çiftlenmeme ·
**alanı olmayan eski yedek** · "üzerine yaz"da silinme. Dışa aktarımı
`URL.createObjectURL`'ü sarmalayarak oku. **Tuzaklar:** içe aktarma İKİ
adımlı (onay düğmesine basmadan depo değişmez, "bozuk" sanılır); tohumu
GERÇEK şemayla kur (uydurma alan birleştirmede atılır, "veri kaybı" sanılır).
Dördü de canlıda ölçüldü — sınıf kapalı, tablo arşivde.

### Depoya yazan etki, yükleme bitmeden yazarsa veriyi SİLER

Bir etki depodan okuyup duruma koyar, ikinci etki durumu depoya yazar:
kurulumda durum henüz boştur ve boş değer depodakinin üstüne yazılır
(StrictMode kalıcılaştırır). `UserProvider` bu yüzden premium ilerlemenin
tamamını her sayfa açılışında siliyordu. **`useRef` bayrağı YETMEZ — ölçüldü:**
okuma etkisinde `true` yapılan ref'i aynı commit'teki kaydetme etkisi görür
ama durum hâlâ boştur. Bayrak `useState` olmalı. Geçerli korumalar:

| Yer | Koruma |
|---|---|
| `UserContext` | `hazir` **durumu** (ref yetmedi) |
| `QuizEngine` | değer üzerinden: indeks 0 ve sonuç yoksa yazma |
| `NotePanel` | `dirty` bayrağı — kullanıcı düzenlemediyse yazma |
| `ReadingHint` | yalnızca kapatma anında yazıyor |
| `study-sync` | `doPush` `reconciled` olmadan göndermiyor |
| `FlashcardPlayer` | `useRef` — ölçüldü, işaretler korunuyor (ref'in GENEL güvenli olduğu anlamına gelmez; yeni yüzeyde durum bayrağı) |

**Bozuk kayıtta "hiç yazma" da çözüm değil** (kullanıcı bir daha
kaydedemez): ham dizeyi yedek anahtara taşı (`ydus_premium_user_bozuk`),
normale devam et. Doğrulamada **iki negatif kontrol şart:** kaydetme hâlâ
çalışıyor mu (kayda konan fazladan alan yeniden yazılınca silinmeli) ·
bileşen gerçekten kuruldu mu. Canlıda ölçüldü — sınıf kapalı, tablo arşivde.

**`medisea:review:v1`in `/tekrar`da `{}` olmasına ALDANMA** — `pruneStates()`
vurgusu olmayan yetim kartı kasıtla temizliyor. Ayırt edici ölçüm: aynı
tohumla başka bir sayfaya git, takvim orada duruyor.

### Kolay bozulan kararlar

- **Kalem ve avuç.** Bir kez `pointerType === "pen"` görüldüyse parmak artık
  çizmez, sayfayı kaydırır (`touch-action` `pan-y`'ye geçer). Kalemin silgi
  ucu (`buttons & 32`) otomatik silgiye alır.
- **Çizim PNG değil vuruş dizisi.** Genişliğe göre normalize saklanır; 64px
  önizleme ile 520px tekrar kartı aynı veriden çıkar.
- **Mürekkep geometrisi tek kaynak (`app/lib/murekkep.ts`, 27 Eyl).** Vuruş
  basınçtan gelen yarıçaplı DOLDURULMUŞ anahattır; tuval (`Path2D`) ile kart
  önizlemesi (`<path d>`) aynı fonksiyonu çağırır. Fosforlu kalem `h: 1`
  alanıdır (şema geriye uyumlu), mürekkebin ALTINA çizilir. Geri al DURUM
  anlık görüntüsüdür — silgi jesti tek adım; "son vuruşu çıkar" mantığına dönme.
- **Tazeleme kipi takvimi DEĞİŞTİRMEZ.** "Baştan sona çalış" ile verilen
  notlar ne aralıkları ne çalışma günlüğünü etkiler — sınav gecesi atılan bir
  tur, aylardır oturmuş programı sıfırlamamalı.
- **Konteyneri kaybolan vurgu SİLİNMEZ**, sadece boyanmaz (başka soru
  gösteriliyordur). Silme yalnızca konteyner VAR ama metin tutmuyorsa olur.
- **Kaydetme hatası yutulmaz.** Depo dolduğunda "Kaydedildi" yazmak
  kaydetmemekten beterdir; arayüz uyarır (%75 eşiği) ve kurtarma yolu
  (kopyala / PNG indir) sunar. Ölçüldü — sınıf kapalı, tablo arşivde.
  **Kotayı GERÇEKTEN doldurmaya çalışma** — panelde 15 MB yazıldı, `setItem`
  hâlâ başarılı. Hata dalını `Storage.prototype.setItem`'ı yalnızca ilgili
  önek için fırlatacak şekilde sarmalayarak sür, sonra geri al; bu "depo
  gerçekten doldu" demek DEĞİLDİR ve raporda öyle yazılmalı.
- **Uzlaşmadan push YOK.** Sunucudan bir kez okumadan hiçbir push gitmez.
  `beforeunload` her gezinmede push tetikliyor; deposu boş bir cihaz aksi
  halde pull yetişmeden sunucudaki yedeğin üzerine boş yük yazıyordu.
- **Günlük birleştirmede TOPLAMA yok, büyük olan kazanır.** Senkron her oturum
  açılışında aynı yedeği birleştirir; toplasaydık sayaçlar her girişte şişerdi.
- **Yeniden boyama tetiği yoklamalı.** `MutationObserver` hızlı yoldur ama
  zamanlaması kaçabiliyor; 600 ms'lik bir yoklama garantidir (imza aynıysa
  hiçbir iş yapmaz).

---

## Arama görünürlüğü ve paylaşım

Açık taraf huninin ağzı: içerik ücretsiz, arama motoru ve paylaşım oradan
geliyor. Bunu taşıyan parçalar:

| Dosya | Ne yapar |
|---|---|
| `lib/site.ts` | Sitenin kendi adresi — canonical, site haritası, paylaşım etiketleri |
| `app/sitemap.ts` | Haritayı **dosya sisteminden** üretir (elle liste tutulmaz) |
| `app/robots.ts` | Premium *konu* sayfalarını taramaya kapatır, tanıtımı açık bırakır |
| `lib/jsonld.tsx` | MedicalWebPage · SoftwareApplication · BreadcrumbList şemaları |
| `app/opengraph-image.tsx` | Site geneli paylaşım kartı |

`NEXT_PUBLIC_SITE_URL` tanımlı değilse `VERCEL_PROJECT_PRODUCTION_URL`'e
düşülür. Bu basamak eklenmeden önce canlıdaki site haritasının tamamı
`http://localhost:3000/...` yazıyordu — yani arama motoruna gönderilen her
adres geçersizdi.

### Yeniden çalıştırılması gereken betikler

```bash
node scripts/arac-metadata.cjs   # yeni klinik araç eklendiğinde
node scripts/arac-metadata.cjs --kontrol   # yazmadan: indeks bayat mı?
node scripts/baslik-index.cjs    # yeni konu eklendiğinde (paylaşım kartı başlığı)
node scripts/ilgili-index.cjs    # yeni konu eklendiğinde (İlgili Konular bağları)
node scripts/arac-konu-index.cjs # yeni konu VEYA araç eklendiğinde (araç↔konu bağları)
                                 # sonra arac-metadata.cjs — araç layout'u bu indeksi basıyor
                                 # --cikti <dosya>: depodaki indekse dokunmadan ölç
node scripts/dil-index.cjs       # app/en'e sayfa eklenince/silinince (hreflang · site haritası)
                                 # sonra arac-metadata.cjs — çevrilmiş aracın layout'u hreflang basıyor
node scripts/plan-ver.cjs --liste  # kullanıcı planlarını görmek/değiştirmek için
```

**Araç↔konu bağının iki yolu (27 Eyl 2026):** (1) konu metni aracın ADINI
geçirir; (2) konu BAŞLIĞI `content/arac-kavram.json`daki bir kavramı taşır
(child-pugh → "siroz"). Yalnız (1) varken 478 açık konunun 350'si bağsızdı;
(2) ile bağ 169 → **578**, bağlı konu 128 → 315, bağlı araç 56 → 148. Yeni
araç eklerken sözlüğe kavramını da yaz — yeni konu başlığı tutarsa
kendiliğinden bağlanır. Kavram GÖVDEDE aranmaz (gürültü). Bilinmeyen araç
kimliği `--kontrol`de düşer; hiçbir başlığı tutmayan kavram (pnömoni, KOAH)
yalnızca raporlanır. Bölüm metni `html` VEYA `text` alanında durur —
yalnız `html` okuyan ölçüt 53 konuyu boş görür.

**Bu betikler CI'da ÇALIŞMIYOR — elle çalıştırılıyor.** Yani biri araç ya
da konu ekleyip betiği unutursa indeks sessizce bayatlıyor. Bedeli görünür:
araç sayısı `content/arac-index.json`'dan geliyor (çalışma zamanında
`app/tools` okunamıyor, sunucusuz ortamda kaynak dizin yok), yani bayat
indeks canlıda YANLIŞ SAYI demek.

`--kontrol` bunun için var: hiçbir şey yazmadan indeksi yeniden hesaplayıp
karşılaştırır, fark varsa hangi aracın eksik/fazla/değişmiş olduğunu
yazar ve çıkış kodu 1 döner. CI adımı yapmaya hazır.

**`arac-metadata.cjs` bir kez veri SİLDİ — o yüzden artık boş sonuçta
yazmıyor.** `TOOLS_DATABASE` `page.tsx`'ten `ToolsIcerik.tsx`'e taşınınca
(sunucu kabuk + istemci içerik bölünmesi) betik eski yolu okumaya devam
etti, hiç araç bulamadı ve 114 kayıtlık indeksi `[]` ile ezdi — hatasız,
çıkış kodu 0. Ders genel: **ayrıştırmaya dayanan bir üreteç, boş sonucu
asla meşru saymamalı.** Kaynak dosyalar yerinde duruyorsa sıfır bulmak
"veri yok" değil "ayrıştırma bozuldu" demektir.

### İçerik denetimleri (CI'da da çalışıyor)

```bash
node scripts/link-denetim.cjs    # içerikteki kırık iç bağlantılar
node scripts/soru-denetim.cjs    # quiz ve kart dosyalarının yapısı
```

Bu iki hata sınıfı **kodda değil veride** durduğu için `lint`, `typecheck` ve
`build` üçünün de gözünden kaçıyor. Yeniden adlandırılan bir konu, bağlantıyı
sessizce kırar; doğru cevabı olmayan bir soru, kullanıcıya konuyu yanlış
öğretir. İkisi de CI adımı — kusur bulurlarsa iş düşer.

`link-denetim` yönlendirmeleri biliyor: `next.config.js` içindeki bir
`redirects` kaydı varsa o adres kırık sayılmaz. Düzeltmenin iki yolu var —
hedef yeniden adlandırılmışsa yönlendirme ekle, hedef gerçekten yoksa
içerikteki bağlantıyı kaldır.

**Kavşak terimleri (5 Eki 2026)** — konu metnindeki hastalık adı o konuya
bağlanır (`app/lib/kavsak.ts`, render anında; içerik dosyasına dokunmaz).
Sözlük ELLE: `content/kavsak-terim.json` (terim kökü → `branş/konu`;
"-k" ile biten kök "ğ"yi de tutar, küçük harfli terim ek alır, BÜYÜK harfli
kısaltma birebir). Sayfa başına her hedef YALNIZ ilk geçişte; kendine bağ
yok; `<a>`/başlık/`<pre>` içine girmez. Gizli/silinmiş hedef sayfada sessizce
atlanır ve yayımlanınca kendiliğinden bağlanır (SLE böyle bekliyor); var
olmayan hedefi `link-denetim` CI'da düşürür. Yeni konu metni bağları kendiliğinden
alır; yeni konuyu HEDEF yapmak için sözlüğe satır eklenir. Premium: KAPSAM DIŞI.

`ilgili-index.cjs` akrabalığı ortak etiket SAYISINDAN değil NADİRLİĞİNDEN
çıkarır. Klinik niteleyiciler (`akut`, `acil`, `tanı`, `tedavi`…) bilerek
elenir: elenmeden önce "Akut Koroner Sendromlar" ile "Safra Kesesi
Hastalıkları" ilgili çıkıyordu, çünkü ikisi de "Acil" etiketi taşıyor.
Tek ortak etiket, o etiket gerçekten nadir değilse akrabalık saymaz.

Bu katı kural tek başına 411 konunun 100'ünü boş bırakıyordu, çünkü etiket
sözlüğü parçalı: **1232 farklı etiketin 889'u yalnızca tek bir konuda
geçiyor** ve hiçbir akrabalık kuramıyor. Çözüm kuralı gevşetmek DEĞİL —
o zaman yukarıdaki saçma eşleşmeler geri gelir. Üreteç, katı kural boş
dönerse sırayla iki yedeğe düşer:

1. **Kardeşler** — aynı ebeveynin çocukları. İçeriğin kendi hiyerarşisi,
   uydurma değil; üstelik sayfada başka hiçbir yerde bağlı değiller
   (ebeveyn ve çocuklar bağlı, kardeşler değil).
2. **Branş içi son çare** — eşiği geçemeyen ama en yüksek skorlu komşular,
   sonra branşın merkez sayfaları (kendi çocukları olan konular). Merkez
   listesi slug'dan türetilen kararlı bir kaydırmayla döndürülür; yoksa
   aynı branştaki yalıtılmış konuların hepsi birebir aynı bloğu alıyordu.

**"Çıkmaz sokak" ölçerken üç yola birden bak:** ilgili konular, çocuklar,
ebeveyn. Yalnızca ilgili listesine bakınca 100 sayfa çıkmaz görünüyordu;
gerçek sayı 9'du.

`arac-metadata.cjs`, her araç klasörüne yalnızca metadata taşıyan bir
`layout.tsx` üretir — araç sayfaları `"use client"` olduğu için metadata
dışa aktaramıyorlar. Elle yazılmış bir layout görürse üzerine yazmaz.

### Ana ekrana ekle — site VE her hesaplayıcı ayrı kurulur (27 Eyl 2026)

Site manifesti `app/manifest.ts`; her araç layout'u kendi manifestini bağlar
(`manifest: "/manifest/arac/<slug>"`, `arac-metadata.cjs` üretir) — kurulan
simge ana sayfaya değil O araca açılır, `id`/`scope` aracın yolu. Simgeler
`/ikon/{192,512,maskable-512}.png`, işaret tek kopya `lib/marka-isareti.tsx`
(apple-icon da oradan; çıktı eskisiyle aynı 3850 bayt). Service worker YOK,
bilerek. Düğme (`AnaEkranaEkle`): `beforeinstallprompt` varsa kurar, yoksa
tarayıcıya göre menü yolunu tarif eder (`ana-ekran.dil.json`: dokunmatikte
android · samsung · ios · diger; masaüstünde "Masaüstüne kısayol ekle" adıyla
chrome · edge · safari · firefox · masaustuDiger); standalone'da hiç. Yerleri:
araç üst çubuğu · site başlığı (simge; 360px/`sm` eşiği ölçüldü) · ☰ menü · alt bilgi. **Yalnız olaya bağlıyken telefonda düğme BULUNAMADI** — Chrome olayı ancak
dokunma + ~30 sn sonra atıyor, iOS/Firefox hiç atmıyor. Olay kök layout'taki
satır içi betikle yakalanır; yakalandığı andaki manifestle eşleşmezse tarife
düşülür (site→araç istemci gezinmesi). **Ölçüm notu:**
istemci gezinmesinden sonra gövdede eski manifest bağı KALIYOR; tarayıcı ilkini
alır ve ilk olan her yönde `<head>`deki doğru bağ (ölçüldü). Panel olayı hiç
atmaz — düğmeyi sahte `beforeinstallprompt` ile sür; gerçek Android'de
sınanmadı.

### Üyelik: Google girişi · `?geri=` · günlük PDF hakkı (1 Eki 2026)

Ziyaretçi her şeyi kayıtsız gezer (middleware yalnız `/admin`, `/kayseritip`).
**Google:** `auth.ts` sağlayıcıyı YALNIZ `AUTH_GOOGLE_ID`+`AUTH_GOOGLE_SECRET`
varsa ekler; düğme (`GoogleIleDevam`) `/api/auth/providers`a bakar. Hesap
e-postayla eşlenir (doğrulanmamış e-posta reddedilir), yoksa parolasız açılır
(`User.password` artık isteğe bağlı, `googleId`). **`?geri=`** (`app/lib/geri.ts`)
giriş/kayıttan kalınan sayfaya döndürür; yalnız `/` ile başlayan site içi yol
(`//` ve `/\` reddedilir — ölçüldü). **PDF:** `PdfIndir` = tarayıcı baskısı;
üye günde `GUNLUK_PDF_HAKKI` (3) konu, sayaç SUNUCUDA `User.pdfIndirme`
(Türkiye günü, aynı konu hak yemez, atomik — 5 eşzamanlı istekte 3 geçti).
Ctrl+P'yi engellemez; kilit değil kolaylık. Ziyaretçiye "üye girişi gerekir"
kutusu. Ölçüm: geçici `mongo:6.0` kabı + YALNIZ o sunucuya ait `AUTH_SECRET`
ile üretilmiş jeton (`.env.local` anahtarıyla üretme — canlıda geçerli olabilir).

### Görsel rotalarının (opengraph-image) üç tuzağı

Üçü de sessizce kırıyor: hata mesajı görünmüyor, istek bağlantısı düşüyor.
Teşhis için ikinci bir `next dev` örneğini günlüğe alarak çalıştır.

- **`params` bir Promise.** Düz nesne olarak alınırsa `slug` undefined kalır,
  rota `try` bloğuna girmeden çöker.
- **`fs` çalışmaz** — ne düz ne tembel içe aktarmayla. Bu yüzden konu
  başlıkları `content/baslik-index.json` içinden okunur (statik JSON içe
  aktarımı paketlenir, her çalışma zamanında güvenlidir).
- **Satori, birden fazla çocuğu olan her `<div>`'de açık `display: flex`
  ister.** `<div>· {brans}</div>` JSX'te İKİ çocuk üretir. Metinleri tek
  şablon dizesi ver.

### Rota parametresi YÜZDE-KODLU gelir

Next 15'te dinamik segment sayfaya kodlu ulaşır; Türkçe karakter ya da boşluk
taşıyan slug'da dosya araması ham dizeyle yapılırsa `notFound()`'a düşer.
Çare `lib/slug.ts`: `slugCoz()` her `await params`'tan sonra, `yolKodla()`
site haritasında (`<loc>` içine ham boşluk geçersiz adres). **Slug'ı yeniden
adlandırmak çare DEĞİL** (içerik kararı + yönlendirme borcu).

**Dev ile canlı FARKLI kod yolu çalıştırır:** `● SSG` konu sayfası canlıda
hiç kırık değildi (parametre derlemede ham geliyor); yalnız `next dev`,
paylaşım kartı (`ƒ`) ve site haritası etkilendi. `next dev`te alınan sonucu
üretime genelleme; kapsamı canlıda ölçeceksen **dağıtımdan ÖNCE ölç**.
Teşhis geçici tanı rotasıyla yapıldı (bitince rota + `.next/types` artığı
silinir). Kapsam tablosu ve `34622f1` düzeltmesi arşivde.

### Arka plan komutunun bildirimdeki çıkış kodu SON komutundur

`npm run build > log 2>&1; echo $?; grep ...` biçiminde zincirlenen bir
komutta bildirim `grep`'in kodunu raporluyor. Bir tur "exit code 0" görülüp
derleme geçti sanıldı; günlükte `Failed to compile` yazıyordu. Kapıyı
sınayacaksan komutu **tek başına** çalıştır, çıkış kodu onun olsun.

O turdaki düşüş üstelik koddan değildi: `next/font` Google Fonts'a
ulaşamıyordu (geçici DNS kesintisi). Derleme ağ ister; kapı düştüğünde
önce `dns.lookup('fonts.gstatic.com')` ile bak, sonra kodu suçla.

**Bu tek seferlik bir aksilik değil.** Tek bir oturumda ÜÇ derleme bu
yüzden düştü (`Merriweather`, `JetBrains Mono`, `Inter` — üçü de
`app/layout.tsx`'ten). `next/font/google` yazı tiplerini DERLEME ANINDA
indiriyor; ağ yoksa ya da yavaşsa kapı kodla ilgisi olmayan bir sebeple
düşüyor ve düşüşün mesajı `layout.tsx`'i işaret ettiği için kod hatası
gibi görünüyor.

Teşhis sırası: `git diff --stat -- web/app/layout.tsx` (senin diff'inde
yoksa suçlu o değil) → `dns.lookup` → ağ dönmüşse yeniden dene. Üç turda
da yeniden deneme yetti.

Kalıcı çare `next/font/local` ile yazı tiplerini depoya almak olurdu ama
bu tipografiyi bütün siteye yayılan bir tasarım kararı; ölçülmüş bir kusur
değil, öngörülen bir risk olduğu için tek başına yapılmadı.

### Sınav takvimi

`content/sinav-takvimi.json` boş gelir ve boşken geri sayım hiç basılmaz.
Tarih uydurulmaz: yanlış tarihe göre program yapan aday gerçekten zarar
görür. ÖSYM takvimi açıklanınca dosyaya yazmak yeterli; geçmiş tarihler
kendiliğinden elenir, en yakın gelecek sınav seçilir.

---

## İki dil — Türkçe öncelik, İngilizce iddiasız (Faz 0, 26 Eyl 2026)

Kullanıcı kararı: Türkçe adresler ÖNEKSİZ kalır; İngilizce yalnızca
GERÇEKTEN çevrilmiş sayfa için `/en/...` altında açılır (içi Türkçe `/en`
sayfası = kopya içerik). Önce hesaplayıcılar pilot (10–15), konu anlatımı
ve premium Türkçe kalır. **İngilizce tıbbi metnin son onayı kullanıcıda.**

| dosya | iş |
|---|---|
| `lib/dil.ts` | dil adresten okunur · `karsiYol` · `dilAlternatifleri` (hreflang) · `sozluk()` + `bicimle()` |
| `content/dil-index.json` | çevrilmiş Türkçe yollar — `dil-index.cjs` `app/en`den üretir, ELLE yazılmaz |
| `app/en/layout.tsx` | `<div lang="en">` kabı + og:locale en_US + İngilizce kart; canonical VERMEZ |
| `DilDegistir.tsx` | değiştirici yalnız karşılık varsa çizilir (araçta `ToolTopNav` içinde); `DilEsitle` `<html lang>`i istemcide eşitler |
| `DilBaglami.tsx` | `useDil()` — istemci bileşeninin dili; varsayılan `tr` |
| `*.dil.json` | `{tr:{…}, en:{…}}` — eksik anahtarı `tsc`, fazlayı/yer tutucuyu/Türkçeyi kapı yakalar |

**İngilizce sayfa eklerken:** sayfa `app/en/<türkçe yol>/page.tsx` ·
metadata `rotaMeta({ …, yol: "<TR yolu>", dil: "en" })` · metin `*.dil.json` ·
`dil-index.cjs` → `arac-metadata.cjs` → derle → `dil-denetim --cikti`.

**Faz 1 (26 Eyl) — pilot 9 seçmeli skor** (heart · chads-vasc · has-bled · curb65 · qsofa · padua · perc · wells-pe · wells-dvt). Türkçe metin `metin.dil.json`a taşındı, ortak kabuk (`ToolTopNav` · `ToolShare` · `SonucDuyuru`) `useDil()` okur, sağlayıcı yalnız `app/en/layout.tsx`te. **Türkçe çıktı değişmedi — ölçüldü:** 258 araç HTML'i tabanla birebir · 143 tıklama senaryosu canlıyla birebir · 235 TR değerin 235'i HEAD'de birebir. **İngilizce sayfalar `dil-faz1-en` dalında, tıbbi onay bekliyor** (onaysız main'e girmez).

**Aracı çevrilebilir yaparken:** metin `itemsOf(t)`/`zonesOf(t)` ile, puan/eşik/kimlik kodda tek kopya · seçim ETİKETLE değil KİMLİKLE eşleşir (`b.l === "Düşük"` İngilizcede sessizce bozulur; 3 araçta vardı) · metin düğümünü tek parça tut (`{" " + t.x}`; yoksa React `<!-- -->` basar, HTML değişir) · `bant`/`eksik-alan` denetimleri sözlüğü ve `=> [` dizilerini okuyor (okumadıklarında kapsam 44→43, 247→241 düşmüştü).

**Açık:** sayı ayrıştırıcı İngilizce yazımı yanlış okur (`5,000`→**5**, `12,000.5`→12, ters yönde `5.000`→5000) — kullanıcı yanıtı "türkçe 5,000 ve ingilizce 5.000", anlamı TEYİT BEKLİYOR; sayı alan araç bu kural uygulanmadan çevrilmez. Kapı istemci metnini göremez; kör noktası özel harfsiz, listede olmayan sözcük (`Boy (cm)`).

## Ölçüm arşivi — `CLAUDE-arsiv.md`

Kapanmış kusur sınıflarının ve tarihli ölçüm anlatılarının ayrıntılı kayıtları
`CLAUDE-arsiv.md`ye taşındı (üç bölmede: 6 Eylül, 26 Eylül ve 26 Eylül — ikincisi tarihli bölümleri toptan, üçüncüsü ölçüm tablolarını özetleyerek) ve **otomatik yüklenmiyor.** Bu dosya yalnızca
işletim kurallarını ve güncel durumu taşıyor.

Arşivi ne zaman aç: bir denetimin verdiktini sorgularken, kapanmış bir sınıfın
neden kapandığını doğrularken, bir ölçüm tuzağının ayrıntısı gerektiğinde.

```bash
grep -n "terim" CLAUDE-arsiv.md
grep -nE '^#{2,3} ' CLAUDE-arsiv.md   # bölüm başlıkları (## ve ###)
```

**Yeni kayıt yazma kuralı:** bundan sonra buraya YALNIZCA özet gir (ölçüm
tablosu + verdikt, en fazla 15 satır). Uzun anlatı commit mesajına ve
gerekiyorsa arşive yazılır. Bu dosya 60 KB'ın üstüne çıkarsa yeniden ayır.

---

## Sayı yazma, SAYDIR

Elle yazılan sayı içerik büyürken sessizce yalana dönüyor (ana sayfa "6+ araç"
derken 114 araç vardı; "456+ konu" derken 45'i gizliydi). Kural: bir yüzeye
sayı koyarken veriyi şu kaynaklardan al —

| ihtiyaç | kaynak |
|---|---|
| branş/konu/araç/premium toplamı | `lib/icerik-sayaci.ts` → `icerikSayilari()` |
| branş başına açık konu | `app/lib/topic-counts.ts` → `getTopicCounts()` |
| araç sayısı | `app/lib/topic-counts.ts` → `getToolCount()` |
| premium konunun soru/kart/inci/vaka sayısı | `lib/premium-envanter.ts` → `envanterAl()` |
| konu başlığı (görsel rotalarında) | `content/baslik-index.json` |
| branş → araç eşlemesi | `content/brans-arac.json` (üretilmiş) |

**`app/` dizininden çalışma zamanında dosya OKUMA.** Sunucusuz ortamda kaynak
`app/` yok; araç sayısı bir dönem `app/tools` sayılarak bulunuyordu ve istek
anında çalışan sayfalarda **sıfır** çıkıyordu. Sayımlar `content/`ten yapılır.

**Bu belgedeki sayılar ÖLÇÜM ANINA aittir** — güncel değeri betikten al.

---

## Denetim betikleri

### CI kapısı (düşerse iş düşer)

```
link-denetim · soru-denetim
arac-metadata --kontrol · baslik-index --kontrol · ilgili-index --kontrol
arac-konu-index --kontrol · kaynak-denetim (+ --negatif)
arayuz-denetim (+ --negatif) · ic-bilesen-denetim (+ --negatif)
saydamlik-denetim --kapi (+ --negatif) · renk-cifti-denetim --kapi (+ --negatif)
dil-index --kontrol · dil-denetim (+ --negatif) · dil-denetim --cikti (build'den SONRA)
yorum-korlugu-denetim   (meta test: 15 denetimi tohumlu agacta surer)
```

### Rapor (kapı DEĞİL — karar insanın)

```
konu · yetim · asili · ebeveyn · kopya-bolum · benzer-govde · ilan-render
bolme · bant · karar · kapi-kapsam · cop-kapi · esik-etiket · eksik-alan
payda · yuvarlama · olu · sizinti · liste-adaylari
amiral-olcum   (amiral ölçütünün nesnel K1–K5'i; --rapor <md> sayfa başına eksik kaynak)
```

Yerelde hepsini sürmenin yolu `## Komutlar ve doğrulama` bölümünde. **Kapı
senin çalıştırdığın komut değil, CI'ın çalıştırdığı komuttur** — bir tur
yalnızca lint/typecheck/build sürüldüğü için CI 97 koşum kırmızı kaldı.

### Denetim yazarken sorulacak DÖRT soru

1. kusur buluyor mu (negatif kontrol — tohumla),
2. yanlış pozitif üretiyor mu (pozitif kontrol — temiz tohum işaretlenmemeli),
3. **başka bir ağaca yönlendirilebiliyor mu** (`--kok`) — yönlendirilemeyen
   denetim tarihsel olarak sınanamaz, körleştiğinde kimse fark etmez,
4. ölçütün göremediği **ayna hâli** var mı (ör. "çöp geçiyor" kaynaktan
   görülür, "meşru sıfır engelleniyor" görülmez — o ancak aracı sürerek).

**En güçlü doğrulama sentetik tohum değil, GERÇEK KUSURUN önce/sonra
çiftidir** (`git show <commit>~1:<dosya>` ile).

### Kaynak tarayan her ölçüt YORUMLARI elemek zorunda

Bu depoda yorumlar kusurları **birebir alıntılıyor**; elemeyen ölçüt kendi
belgesini kusur sanıyor. Yorumları **silme, boşlukla doldur** — satır
numaraları korunsun. `yorum-korlugu-denetim` bunu nöbetliyor.

Ayıklayıcı yazarken: çift eğiğin **önündeki karaktere bak** — iki nokta,
tırnak ya da ters bölü varsa o bir yorum değil, URL'dir. Naif desen
`http` ile başlayan satırların geri kalanını siliyor ve iki checked-in
denetim bu yüzden sessizce kördü.

---

## Kendini onaran okumalar

İçerik listeleri zamanla gerçeklikten kopuyor; bu üç yerde liste elle
düzeltilmiyor, okuma adımı onarıyor:

- **açık branş sayfası** — ebeveyni bulunamayan konular "Diğer Konular" altında,
- **premium branş + pano** — `lib/premium-brans.ts` → `listelenmeyenKategori()`,
- **premium konu sayfası** — sayılar ilana değil DOSYAYA bakar, bağlantı ancak
  dosya gerçekten varsa kurulur.

- **branş İçindekiler'i (27 Eyl)** — `content/brans-icindekiler.json` üst düzey
  konuları ders kitabı kısımlarına dağıtır (`lib/icindekiler.ts`); içerikte
  olmayan ebeveyn adı sanal bölüm olur (`viral-hepatitler`). Düzende adı
  geçmeyen YENİ üst düzey konu kaybolmaz, "Diğer Konular" kısmına düşer —
  yeni hub/ana konu girince kimliğini uygun kısma yaz. `parent`/`order`a
  dokunulmadı. Ölçüt: arama listesindeki konu sayısı = görünür konu sayısı.

**İLAN YETMEZ, dosyayı sor.** Aynı kalıp: quiz künyesi, modül kartları,
`hazir` bayrağı. Bir ölçüm yaparken de bunu bil — içerikten hesaplanan bir
taban, onarımın eklediği kaydı bilemez.

---

## Erişilebilirlik tabanları (`app/globals.css` sonu)

- **Okuma alanı yazı boyutu tabanı** — `[data-readable]` içinde metin 14px
  (telefonda 15px) altına inemez. Liste iki kuralda (masaüstü/mobil) ve
  **ikisi ayrışırsa** ondalıklı varyantlar telefonda daha büyük basılır.
- **İkincil metin renkleri** — `text-slate-300/400/500` bir basamak
  koyulaştırılıyor; kural **AÇIK zemin varsayıyor.**
- **Koyu kart muafiyeti** — muaf tutulan zemin sınıflarının listesi ELLE ve
  içeriğin paletine göre bayatlıyor (bir dönem 19 sınıf listede yoktu, dört
  konuda kontrast 2.60). İçerikte `bg-<aile>-(700|800|900|950)` sayıp listeyle
  karşılaştır.
- **`koyu-yuzey`** — baştan sona koyu yüzeyler bu sınıfı kök ögeye koyar ve
  tonlar özgün değerine döner. **İçinde açık kart taşıyan koyu yerleşim bu
  sınıfı ALMAZ** (premium panosu; verilseydi 21 yazı 2.56'ya düşerdi).
- **`dark:` varyantları etkisiz olmalı** (`darkMode: "class"`, kimse `.dark`
  koymuyor) — içerikteki 397 `dark:` sınıfı aksi hâlde OS koyu kipinde
  devreye girip kontrastı 1.37'ye düşürüyordu.
- **`.prose`a düz `color` yazma** — `@tailwind utilities`ten sonra geldiği
  için `text-slate-300`ü eziyor ve `prose-invert` kurtarmıyor.
- **`scroll-padding-top: 96px`** `html`de tek kaynak; per-öge `scroll-margin`
  KULLANMA (ikisi toplanır).
- **`prefers-reduced-motion`** evrensel seçiciyle kapsanıyor.
- **Baskı** — `@media print` gezinmeyi gizler, `nav:not([data-baskida-goster])`
  ile İçindekiler muaf, `mark.ms-hl` `print-color-adjust: exact`.

Yeni yüzey: dokunma hedefi ≥24px (tercihen 44), ikincil metin `slate-600`'den
açık olmasın, tıklanabilir görünen her şey gerçekten tıklanabilir olsun.

---

## Tekrar eden ölçüm tuzakları

Aşağıdakilerin hepsi bu depoda **en az iki kez** yanlış sonuç üretti.
Ayrıntısı arşivde; burada tanıma imzası var.

### Ortam (tarayıcı paneli)

| tuzak | imza / çare |
|---|---|
| `document.hasFocus()` **false** | `:focus` hiçbir ögeye uymuyor — odak boyaması gösterilemez |
| `visibilityState: hidden` | **geçiş, animasyon, `scroll` olayı, `IntersectionObserver`, `rAF`, smooth kaydırma** hiç çalışmıyor; `paint` kaydı 0 → **CLS/LCP ölçülemez** |
| geçiş/animasyon donmuş değer | ölçümden ÖNCE `transition:none` **ve** `animation:none`, sonra reflow |
| `resize_window` `resize` olayı atmıyor | olayı **elle** gönder; `dvh` için sayfayı **yeniden yükle** |
| `innerWidth: 0` | **makul görünen çöp geometri** üretir — her geometri betiğinin başına `if (!innerWidth) throw` |
| iki sekme, iki kaydırma çubuğu | `clientWidth` 1265 ↔ 1280 → canlı↔yerel karşılaştırması 15px kayar; **nötr belgeyle kalibre et** |
| `scrollHeight` yüksekliğe de bağlı | görünüme kilitli `main` varsa iki boyutu birden sabitle |
| sekme öykünürken iframe içinde ölçme | çöp geometri |
| iframe'de 320px taşma ölçümü | iframe'in klasik kaydırma çubuğu 15px yer → sayfaya **305px** kalır, sahte taşma; gerçek pencerede (`resize_window`) ölç ya da önce `documentElement.clientWidth` oku |
| pano yazma / `<style>` enjeksiyonu | pano çalışmıyor; `<style>` **artık çalışıyor** (eski kayıt çürütüldü) |
| kapalı `<details>` içinde görünürlük | `getBoundingClientRect` son kutuyu döndürür — `el.checkVisibility()` |

### Ölçüt (tarama / desen)

| tuzak | çare |
|---|---|
| **Türkçe alt dize** — `ağır` → "AĞIRLIK", `orta` → "Orta Aktif", `üre` → "süre" | kelime sınırını **elle** kur; JS sınır işareti ASCII'ye göre çalışıyor |
| **Türkçe katlama** — `i` ↔ `İ`, `ş` ↔ `Ş`; `toUpperCase("Remisyon")` → `REMISYON` | iki tarafı da aynı kurala indir, ya da birebir eşleştir |
| **Türkçe ek zorunlu tutmak** | ek almamış biçimler sistematik eksik sayılır |
| **React `<!-- -->` ayracı** | statik metin + ara değer aynı desende aranamaz |
| **React metin birleşmesi** | `"ACushing"`, `"413–15"`, `"Göster boşluk"` — düğme puanını `textContent`ten okuma |
| **`innerText` `uppercase` uygular** | metin ararken `textContent` |
| **`<script>` RSC yükü taşıyor** | "sunucu HTML'inde yok" ≠ "sayfada yok"; not-found metni HER konu sayfasının yükünde |
| **`textContent` JSON-LD içeriyor** | `script`/`style`/`noscript` alt ağaçlarını ele |
| **çapa benzersiz olmalı** | "Sonucu gör" ↔ şık açıklamasındaki "sonucu"; `head -1`; ilk JSON-LD bloğu |
| **pencere darlığı** | sabit 58/180/700 karakterlik pencereler sahte "AYRIŞTIRILAMADI" ve sahte TEMİZ üretti |
| **kırpılmış değeri ölçüme geri verme** | `slice(0,50)`, `head -c 600`, HTML dilimi |
| **tip anotasyonu diziye karışır** | eşittir işaretinden SONRAKİ ilk köşeli parantezden başla |
| **`grep -c` satır sayar** | küçültülmüş HTML'de 32 eşleşme "1" |
| **`-L` yönlendirmeyi izler** | ölü slug'lar sağlam görünür — bağlantı taramasında HAM durum |
| **glob köşeli parantezi karakter sınıfı sanar** | `os.walk`; adres deseninde `(site)` parantezini de kabul et |
| **`0 kusur` ile `0 ölçüm` aynı görünür** | her tarama **ölçtüğü öge sayısını** da bassın |

### Yöntem

| kural | neden |
|---|---|
| **Ölçütü yeniden yazma — uygulamanın kendisini SÜR** | ebeveyn çözümü, `isoTarih`, `kisaltmaAc`, TOC eşiği: dördünde de kendi kopyam farklı cevap verdi |
| **Beklenti tutmadığında önce beklentiyi sına** | `rts` katsayısı, `asdas`, `dka` 15–20, Hamwi tabanı |
| **Erişilebilir adı TAM ZİNCİRLE hesaplat** | `htmlFor` · `closest('label')` · saran etiket · `read_page` ağacı — dördü de tek başına yanılttı; `title` ve **placeholder** ad SAYILMAZ |
| **Ardışık ölçüm bayat sonuç verir** | her senaryoyu yalıt; tıklamadan sonra aynı karede DOM okuma; biriken dinleyici; **zaman aşımına uğrayan çağrı da yan etki bırakır** |
| **Seçili düğmeye ikinci kez basmak seçimi KALDIRIR** | sürücü "zaten seçiliyse tıklama" yapmalı |
| **Koşullu dalı çizdirmeden ölçme** | hata kartı, boş durum, sonuç ekranı, katlanmış akordeon, kapı arkası |
| **Örneklem: hangi sayfa · hangi genişlik · hangi mekanizma** | üçü de ayrı ayrı kapsam iddiasıdır |
| **Kapsamı SAY, tahmin etme** | 11→15, 27→+17, 2→22, 8→21: hep ölçütün tanıdığı biçim kadar |
| **Kopyayı SAY** | "son kopya" üç tur üst üste yanlış çıktı |
| **Bir sayıyı ölçtükten sonra SEBEBİNİ de ölç** | doğru sayının yanına yanlış sebep yazıldı (4 kez) |
| **Toplu yerleştirmeyi kapılarla doğrulama** | kapılar sözdizimini sınıyor, YERLEŞİMİ değil — bağımsız bir denetim şart |

### Kanal (dosya yazma)

- **Kaçış taşıyan betiği kabuk kanalıyla YAZMA** — heredoc, `node -e`,
  `python -c` hepsi ters bölüyü düşürüyor (bu depoda **9 kez**). Write kullan
  ya da kaçış istemeyen karşılığını seç. **Simetrik bozulma testten geçer** —
  üretilen anahtarın DEĞERİNİ bastır.
- **Kabuk heredoc'u, içinde heredoc sözdizimi geçen METNİ de yazamıyor**
  (bu bölümü yazarken yine oldu) — markdown parçasını Write ile yaz.
- **Python heredoc bu ortamda ASILIYOR** (5+ kez, yedek olarak yazıldığında bile).
- **Yorum metnine desen yazma** — blok yorum ve şablon dizesi erken kapanıyor;
  Tailwind JIT yorumdaki sınıf adını da üretiyor.
- **Satır sonu**: yamadan **ve her git işleminden** sonra CR ile LF'i AYRI say
  (`git diff --stat` göstermiyor). Bozan kanallar: yama betiği, `sed -i`,
  `git stash pop`. Depoda üç biçim birden var.
- **NUL bayt** dosyayı git'te ikili yapar — `git show --stat` `Bin 0 -> N`.
- **Boru hattında `$?`** son komutun kodudur; kapıyı **tek başına** çalıştır.
- **`&&` kısa devre** temizlik adımını da atlar — `rm -f log` düşen bir
  `cd`nin arkasındaysa bir önceki koşumun günlüğü okunur.
- **`/tmp` ve `/c/...` node'da çözülmüyor** (Windows yolu kullan).
- **`.next` ve `.claude/worktrees`** depo geneli grep'i kirletir.
- **`pkill -f "next start"` süreci öldürmüyor** — PID'i `netstat -ano` ile bul,
  `taskkill //PID … //F`. Ölçtüğün sunucunun düzeltmeyi TAŞIDIĞINI doğrula
  (CSS parmak izi ya da sunulan HTML'de dize ara).

---

## Tekrar eden KUSUR sınıfları

Yeni bir yüzeye dokunurken bunları sor. Hepsi bu depoda ölçüldü.

| sınıf | ölçütü |
|---|---|
| **İki gerçeklik** | aynı değer/karar iki yerde tutuluyorsa er geç ayrışır — tek kaynağa bağla, "çıktı aynı kaldı" değil **KOPYANIN kaybolduğunu** ölç |
| **İlan mı gerçek mi** | bayrak/etiket/yorum bir şey iddia ediyor, kod onu yapmıyor (`haq-di` · `murray` · `apache2` · `anaphylaxis` · `canadian-ct` · `rts` · sodyum ODS tavanı) |
| **Ölü alan** | tanımlı ama hiç okunmayan alan yanıltıcıdır — yanlış alanı düzelten hiçbir etki görmez (`gluco` · `istatistikler` · `weight`) |
| **Alan okunuyor ama YANLIŞ İŞ için** | `max: 28` yalnızca ekrana basılıyor, kapı uygulamıyor |
| **Çöp girdiden klinik etiket** | `parseLocaleNumber` her şeyi 0'a çevirir; **"0" NaN'dan tehlikeli**. Meşru sıfırı ayırmak için HAM DİZEYE bak (`sayiGirildiMi`) |
| **Üst sınır yok** | saçma girdi TALİMAT üretiyor mu? Üretmiyorsa sınır kozmetik |
| **"Değerlendiremedim" ile "olumsuz" karışıyor** | `null`/`NaN`/`Infinity` hepsi "değer yok" — `!== null` yalnızca birini yakalar |
| **Sessiz boşluk** | hesaplanamıyorsa SEBEBİNİ ve hangi ALANI söyle (`role="alert"`) |
| **Seçim PUANLA saklanıyor** | aynı puanlı iki şık tek düğme olur — **kimlikle** sakla (6 örnek) |
| **Ekranda duran ama hiçbir şeyi değiştirmeyen kontrol** | kontrolü değiştir, çıktının GERÇEKTEN değiştiğini gör |
| **Aynı ad, farklı hedef** | aynı listede iki bağlantı/grup/landmark özdeş adlı mı |
| **`flex-1` çöküyor** | `shrink-0` kardeşler kabı yiyor, esnek sütun 0'a iner ve `truncate` %100 gizler |
| **`truncate`/`line-clamp` bir GENİŞLİK varsayımıdır** | en dar kutuda kaç piksel gerekiyor — ölç |
| **Kaydırma kabı ipuçsuz** | `overflow-x:auto` bir kapasite, affordans değil (odak · ad · **görünür ipucu**) |
| **Sonuç foldun altında** | doğru olması yetmiyor, girdinin yanında görünür olmalı |
| **Zamana bağlı değeri saklama** | `now`un fonksiyonu olan sayı saklandığı anda donuyor (streak, due, `mtime`) |
| **Cevap harfi kilidi** | quiz motoru şık KARIŞTIRMIYOR; bir sette doğru harf >%50 ise cevap harften tahmin edilir (27 Eyl: 26 set, 173 soru tek transpozisyonla dengelendi). Yeni sette harfleri dengeli yaz |
| **Yorum/etiket bayat** | ŞİMDİKİ ZAMANLI iddia sayıdan arındırılmalı; geçmiş zamanlı ölçüm kaydına dokunulmaz |

---

## Güncel durum (10 Eylül 2026 ölçümü)

Sayılar **canlı yüzeylerden** okundu (uygulamanın kendi sayacı sürüldü),
belgeden kopyalanmadı.

| büyüklük | değer | önceki (5 Eyl) |
|---|---|---|
| branş · açık konu | 13 · **433** | 430 (6 Eyl) |
| klinik araç | **136** | 136 |
| premium başlık · soru | **51** · **568** | 44 · 454 |
| premium kart · vaka · inci | 1492 · 11 · **13** | 1492 · 11 · (yok) |
| araç ↔ konu bağı | **112 çift** · 95 konu · 31 araç | (yok) |
| CI | Web işi **29 adım** (26 kapı) — 26 Eki'de `updatedat-denetim` (+ negatif) eklendi; 26 Eyl'de `kaynak-denetim`, sonra dört dil adımı eklendi | 21 / 18 |
| duyurusu olan araç | `SonucDuyuru` **108 / 136**; herhangi bir canlı bölge **128 / 136** (9 Eyl) | 105 |

`arac-konu-index` 476 konu dosyası sayıyor, yüzeyler 430 diyor — fark
**gizli konular**; sayaç onları bilerek elemiyor. İki sayı çelişmiyor.

**Dört yüzey birbirini tutuyor** (ana sayfa · `/topics` · `/tools` ·
`/uyelik`) ve elle güncellenen tek sayı yok.

---

## Kullanıcı kararı bekleyen açık maddeler

Hepsi ölçüldü, kapsamı yazıldı, **bilerek değiştirilmedi.**

| madde | durum |
|---|---|
| **Türkçe binlik ayırıcı** | **KAPANDI** (9 Eyl) — düzeltilebilir üçü ayrıştırıcıda çözülmüş, gerçek belirsizlik artık SESSİZ DEĞİL: 9 araçta uyarı çıkıyor. Arşivde |
| **`asdas` eksi sabit** | **E UYGULANDI** (10 Eyl) — denklemler ekranda, katsayılar tek kaynakta. Sabitin kendisi hâlâ kaynak kararı |
| **`essdai` kutanöz 3. düzey yok** | **ARİTMETİK KAPANDI** (10 Eyl) — eksik düzey tam 3 puan; 120 + 3 = **123**. Düzeyin klinik tanımı yazılırsa iş biter. Arşivde |
| **`gh-test` BMI eşikleri** | **KAPANDI** — 8 Eyl'de `7f352969` ile: `BMI_OPTS` seçicisi eklendi, eşik ona bağlandı (`BMI<25` 11,5 · `25–30` 8 · `>30` 4). Satır bayattı |
| **`fibromiyalji` üçüncü tanı dalı** | **ÖLÇÜLDÜ + ÖLÇÜT TEK KAYNAĞA ALINDI** (10 Eyl) — dal DEĞİŞTİRİLMEDİ; kapsam 260 bileşimin **8'i**. Arşivde |
| **`gout-acr` atak ekseni** | **KAPANDI** (10 Eyl) — eksen atak SAYISINI soruyor; tavan **24 → 23**, iki çelişki tek düzeltmeyle kapandı. Arşivde |
| **`lawton-iadl` erkek varyantı** | **İÇ ÇELİŞKİ YOK** (10 Eyl) — araçta cinsiyet girdisi hiç yok, 8 madde herkese uygulanıyor ve bunu İDDİA da etmiyor (uyarı metni "cinsiyet faktörlerini hesaba katarak yorumlayın" diyor). Tümüyle kaynak kararı |
| **kilo makullük sınırı** | **KAPANDI** (9 Eyl) — kullanıcı kararı: hepsi **20–300**. 20 araç tek kaynakta (`KILO_ALT`/`KILO_UST`), arayüzdeki aralık metinleri de oradan türüyor. Arşivde |
| **içerik kazaları** | **KAPSAM ÇIKARILDI** (9 Eyl) — üç değil **DÖRT** kaza; 4. (artık `.txt`) SİLİNDİ, kalan üçü yazım kararı. Arşivde |
| **premium `istatistikler` alanı** | **TİPTEN ÇIKARILDI** (9 Eyl) — ölü; sapma 5 değil **7** ölçüldü. İçerik dosyalarına dokunulmadı, arşivde |
| **`seeds.ts`** | **KAPANDI** (9 Eyl) — kullanıcı kararıyla silindi; ölü `.ts` maddesine bak |
| **`server/` kapı kapsamı** | **KAPANDI** (9 Eyl) — satır yanlıştı: CI zaten `lint` + `test` sürüyor (eslint temiz · **85 test**). Kapının görmediği 4 ölü `.ts` silindi, `server/`de artık `.ts` YOK |
| **güvenlik başlıkları** | **KISMEN KAPANDI** (9 Eyl) — dört güvenli başlık kondu, `X-Powered-By` kaldırıldı. CSP ve XFO bilerek DIŞARIDA, arşivde |
| **parola kurtarma** | **KURULDU** (10 Eyl) — Resend seçildi; akış uçtan uca hazır, **taşıyıcı anahtarı bekliyor**. Mutlu yol GERÇEK hesapla sınanmadı. Arşivde |
| **`/tools` hub tekrarı** | **KAPANDI** (9 Eyl) — kullanıcı kararı: çip eşiği `md:` → `lg:`. 768px'te sayfa **12498 → 1978px**, çip duvarı yerine 18 kategorilik katlanmış dizin. Arşivde |
| **masaüstü satır uzunluğu** | **KAPANDI** (6 Eylül 2026) — 99 → **70 karakter**, arşivde |
| **`benzer-govde`: demir eksikliği anemisi iki kez yayında** | **KAPANDI** (8 Eki) — kullanıcı ikisini de yer tutucu sayıp sildi; iki adres de `mikrositer-anemiler`e 301. Araç layout'ları + indeksler yeniden üretildi |
| **premium yetim quiz/kart dosyaları** | **KARAR BEKLİYOR** — ad değil ŞEMA sorunu (üç ayrı şema, motor birini okuyor). Birleştirme ve şık açıklamalarının bölünmesi tıbbi metin işi. Arşivde: "Kalan yetimler AD sorunu DEĞİL" |

---

## Kapsam boşlukları — "temiz" DENMİYOR

| eksen | ölçülmeyen |
|---|---|
| sonuç duyurusu | **KAPANDI** (9 Eyl) — `SonucDuyuru` bağlı olmayan 28 aracın 20'sinde kendi canlı bölgesi var, kalan 8'i SAYI basıyor (kayıtlı karar). Bant basıp hiçbir şey duyurmayan 3 araç bulundu ve bağlandı; arşivde |
| grup semantiği | **KAPANDI** (9 Eyl) — gerekçe kısmen ÇÜRÜDÜ: 70 radyonun 70'i `name`siz, yani native grup DEĞİLDİ. Arşivde |
| `h2` yapısı | **ÖLÇÜLDÜ, temiz** — 136 araç / 435 başlık, dört ölçütte de 0; arşivde |
| süsleme glifi | **ÖLÇÜLDÜ + KISMEN KAPANDI** (9 Eyl) — kontrol adları temiz; okunan süsleme `/tools`ta **3 → 0**. Kalan ikisi İÇERİKTEN geliyor. Arşivde |
| `truncate` | **ÖLÇÜLDÜ** — arşivde |
| vaka adımı vurgulanabilirliği | **KAPANDI** (9 Eyl) — kimlik adım verisinden (`adim.adim`), arşivde |
| `study-backup` | 14 korumasız `localStorage` çağrısı — **ölçüldü, bilerek bırakıldı** (kullanıcı eylemiyle çalışıyor, depo engelli uyarısı zaten üstünde; gerekçe arşivde) |
| birim ilanı | **KAPANDI** — arşivde |

---

## Kapanan sınıflar — ayrıntısı arşivde

Ölçüm tabloları `CLAUDE-arsiv.md`de ("CLAUDE.md'den taşınanlar" başlığı
altında). Buradaki tek satır **verdikt**; sayı ya da yöntem gerekiyorsa
arşivi aç.

| sınıf | verdikt |
|---|---|
| **birim ilanı** (5 Eyl) | 60 araç / 172 girdi; görünür ama duyurulmayan **4 → 0**. Ölçüt üç kez yanlış pozitif verdi (`\b%\b` · React metin birleşmesi · ASCII `\b` ile `Ü`/`dk`). |
| **`truncate` premiumda** (5 Eyl) | 3 kullanım; pano kartında 320px'te kaybolan soru sayısı düzeltildi, liderlikte kimlik kaybı YOK. Kırpma bir GENİŞLİK varsayımıdır — eşiği `measureText` ile hesapla. |
| **AI taslak uyarısı** (6 Eyl) | 73 sayfada cümle yarımdı (*"⚠️ Uyarı: MediSea"*); kısa metinle tamamlandı, kesik **73 → 0**. Yazarın 4 dosyası iki ayrı biçimde duruyor — birleştirme metin kararı. |
| **inci erişilebilirliği** (6 Eyl) | `pearls` **0 dosya / 0 inci → 2 / 13**, yetim 0. İki ad sapması düzeltildi. Kapı arkasını ölçemediğin yerde MEKANİZMAYI ölç (`envanterAl`). |
| **araç başlık hiyerarşisi** (6 Eyl) | 136 araç / 435 başlık; `h1` yok · çift `h1` · seviye atlama · boş başlık — dördü de **0**. Beş tohumla negatif kontrol geçti. |

---

## Uzman gözüyle inceleme turu (26 Eylül 2026)

| madde | commit | ölçüm |
|---|---|---|
| `eGFR` ↔ onkogen `EGFR` (tuzak 6, `icHarfDuyarli`) | `be1d1c0a` | bağ 182 → 174, giden TAM o 8 konu; başka bağ değişmedi |
| `meta.kaynaklar` (şema `lib/kaynaklar.ts`) | `bc1d21cf` | blok `data-readable` DIŞINDA, kaynaksız konuda çizilmez; JSON-LD `citation` |
| AKS tedavi → ESC 2023 | `121c826e` | 3 DOI Crossref'le doğrulandı; hesaplayıcı listesi korundu |
| açılışta sonuç basan araç | `bd53a0bb` | **22 + khorana duyurusu → 0**; eski varsayılanlarla pozitif kontrol birebir |

**Araç kuralı (yeni):** hasta ölçümü alanı BOŞ başlar, şık ekseni SEÇİLMEMİŞ başlar; sonuç, bant ve `SonucDuyuru` AYNI kapıdan geçer. Açılışta `role="alert"` basılmaz, sebep kartı ancak bir alana yazılınca çıkar.

**Kaynak alanı:** 515 konunun yalnızca AKS'de dolu. Kaynak **uydurulmaz**: DOI'yi Crossref'le doğrula (`api.crossref.org/works/<doi>`).

**YENİ KONU KAYNAKLA GİRER — CI kapısı (`kaynak-denetim`).** O güne kadarki kaynaksız konular `content/kaynak-muaf.json`da; liste YALNIZCA KÜÇÜLÜR (kaynak eklenince `node scripts/kaynak-denetim.cjs --guncelle`), listeye ekleyen kip bilerek yok. Bozuk kayıt (adsız, https olmayan `url`, saçma `yil`) muaf konuda da düşer — sayfa onu sessizce atlıyor. Negatif kontrol: gerçek ağaç kopyasında AKS kaynağı silinince DÜŞTÜ, kaynaksız yeni konu DÜŞTÜ, muafa kaynak eklenince "listeden çıkar" dedi ve `--guncelle` 514 → 513.

**Kaynak doğrulama — 26 Eyl'de ölçülen tuzaklar (künyeye güvenme, kaydı oku):**
- **Aday kayıt birden fazlaysa BAŞLIĞI kelime kelime karşılaştır**, sayfa alanına bakıp seçme. Brorson 1998'de iki kayıt da aynı yazarları taşıyor: `…-00021` makale (1058–1067), `…-00022` tek sayfalık ayrı kayıt (1068, başlıkta fazladan "Significantly"). Yanlışı seçilip kullanıcının doğru sayfası elendi.
- **Not defteri (AI) künyeleri kayıyor:** yanlış yazar (IJMS 2024;25:3907 Bowman & Rockson, Brown/Mehrara değil), yanlış dergi (Lee & Kim → Front Cell Dev Biol, Front Pharmacol değil), iki makale tek künyede (Granzow 2014 · Sun JM 2023/2024). 22 künyelik bir listede 6'sı hatalıydı.
- **Kaynak kümesindeki ad METNE sızabilir:** UpToDate yazarı "Chang EI", ICG metninde "Edward I. Chang" oldu (sınıflama David W. Chang'in). Metindeki özel ad kaynağın yazar kaydıyla çelişiyorsa düzeltme kaynağa dayanır — Takumi/Takashi Yamamoto da böyle bulundu.
- **Crossref'te yoksa yokluk değildir:** Eplasty DOI vermiyor → PubMed `esearch`/`esummary` (`url`: `pubmed.ncbi.nlm.nih.gov/<PMID>/`). UpToDate artık doğrulanıyor (aşağıda "Ortak kaynakça").
- **Kayıtta olmayanı yazma:** ISL 2020/2023'te Crossref sayfa vermiyor → künyede sayfa yok. Alt başlık `subtitle` alanında ayrı durur; çıktıda başlık kesikse tam kaydı iste.

**Ortak kaynakça (26 Eyl) — `content/kaynakca.json` + `meta.kaynakca: "<ad>"`.** Bir NotebookLM defterinden üretilen konu ailesi TEK listeyi paylaşır (kopya = iki gerçeklik). Konu sayfasında katlanmış satır ("bu konu X kaynakçasından hazırlandı"), tam liste `/kaynakca/<ad>` (SSG). `tur`: makale · kitap · uptodate (yoksa "Diğer"). Kapı var olmayan kaynakçayı ve bozuk kaydı düşürür. **Premium konu da bağlanır** (`premium/.../topics/*.json` → `meta.kaynakca`, aynı `KaynakcaBlogu`); kapı premium bağını da sınar. Hiçbir konunun bağlı olmadığı kaynakça dosyada BEKLER, sayfası üretilmez (hiperparatiroidi: açık sitede konusu yok). Konu başına TEK kaynakça — çakışmada kullanıcı seçer. Konu dosyasına METİN olarak eklenir (biçim/CRLF korunur, "tek fark bu alan" JSON karşılaştırmasıyla sınanır).
- **Defter künyeleri toptan kayıyor, BAŞLIK güvenilir:** osteoporoz listesinde 10 makalenin yazar+dergi+yılı UYDURMAYDI, başlık birebir gerçek. Kaynağı başlıkla tanı, künyeyi KAYITTAN kur. Yazar yerine "PMC"/"Elsevier"/"ClinicalKey" yazılmışsa gerçek yazar saklıdır.
- **Birleşik künye:** aynı başlıklı iki makale (Kong 2023 ↔ Zhang 2025) ya da başlık birinden yazar ötekinden — kullanıcı kararı: ikisi de girer.
- **UpToDate doğrulanır:** `uptodate.com/services/app/contents/topic/<slug>/json` (oturumsuz) başlık + yazar + "last updated" verir; künye tarihi SON GÜNCELLEMEdir. Yazar çoğu kez defterdekinden farklı (konu el değiştirmiş) — kayıttakini yaz. "Lab Interpretation" ayrı ürün, bu uçta yok. ClinicalKey hâlâ doğrulanamaz → girmez.
- **Ders kitabı** bölüm yazarı Crossref'te yoksa kitap DÜZEYİNDE girer (yayımcı sayfası).

**Paralel oturumda üretilmiş indeksler (26 Eyl, iki kez uygulandı, 0 çakışma):** `baslik-index` · `ilgili-index` · `arac-konu` (+ `arac-metadata`in bastığı layout'lar) iki oturum aynı anda üretince çakışıyor. Düzen: **konu dosyasını yazan taraf indeksleri de üretip AYNI commit'e katar; öteki taraf o commit gelene kadar indeks üreten hiçbir şey çalıştırmaz** (`SendMessage` ile "ittim: <hash>" beklenir). Başkasının commit edilmemiş içeriğinden üretilip commit edilen indeks main'i bozar — 23 Eyl'de CI 3 gün bu yüzden kırmızıydı (buprenorfin). **Sahnede iş BIRAKMA, commit'i YOLLA at:** `git rm`/`git add` işi sahneye alır; başka oturumun yolsuz `git commit`i onu süpürür (27 Eyl: sahnedeki bir silme, yönlendirmesi ve indeksleri olmadan `38b3c7da` ile main'e girdi, CI düştü). Her zaman `git commit -- <yollar>`; silmeyi de commit'le aynı adımda yap.

**`arac-konu --kontrol` "BAYAT · bağ: N → N" (sayı aynı) — sebebi ÖLÇ, tahmin etme.** Aynı belirtinin ölçülmüş iki sebebi var: (1) **başka bir oturum çalışma kopyasını o anda yazıyor** — yeniden üretince dosya HEAD ile birebir çıktı, `ListAgents`ta içerik oturumu `busy`ydi; (2) **CRLF/LF** — `core.autocrlf` checkout'ta CRLF yazıyor, üreteç LF bayt karşılaştırıyor, `git diff` boş (bkz. hafızadaki içerik notu; CI/Linux etkilenmez). Üçüncü sebep de **ölçüldü (27 Eyl)**: konu dosyası eklenip/silinip üreteç sürülmezse bağ sayısı aynı kalır, tek fark `olcum.konu` sayacıdır (bir kopya silinince 523 → 522, başka satır 0) — bu GERÇEK bayatlıktır, CI'da da düşer. Ayırt etmek için: `git diff --stat` + `tr -cd '\r' < dosya | wc -c` + `ListAgents`; yeniden üretip HEAD'le karşılaştır.

**Ölçüm notu:** "4. Evrensel MI Tanımı" başlığı numara kayması DEĞİL, *Dördüncü* Evrensel Tanım (2018). Bir tur yanlış rapor edildi.

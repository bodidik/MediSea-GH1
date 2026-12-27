# Endokrinoloji kitabı — yapı revizyonu (20 Ara 2026)

Kullanıcı izni (20 Ara): "Kitabın ana tarzını ve temel yapısını üste doğru revize
etmek için değişiklik izni veriyorum … mevcut yapıyı tamamen değiştirebilirsin."
Hedef okur: endokrinoloji yandal asistanı (temel başvuru kitabı, kaynaklı).

## Bugünkü yapının ölçülen sorunları

| sorun | ölçüm |
|---|---|
| Kısım sırası organ eksenine göre değil, yazılış sırasına göre | diyabet 3 kısma (7, 8, 13), osteoporoz 2 kısma (6, 10) bölünmüş; hipofiz 11., tiroid testleri hipertiroidinin içinde |
| Sınav sayfası sesi | 13 sayfa `tur-sinav`; "Soru kökünde bunu görürsen" kutuları (USLUP ile çelişiyor) |
| Kaynak gösterimi | metin içinde "(TEMD)", "(UpToDate)" — sayfa, baskı, bölüm yok; kitabın kaynakçası yok |
| Kapsam boşluğu | tiroid nodülü/kanseri, primer aldosteronizm, hipogonadizm, lipid, NET, kalıtsal sendromlar ayrı bölüm değil |

## Yeni yapı

**Organ eksenine göre yedi kısım** (her kısım bölümlerden oluşur):

1. Hipotalamus ve hipofiz (bugünkü K11)
2. Tiroid — testler · hipertiroidi · hipotiroidi · tiroiditler · gebelik (K1–K3) · nodül ve kanser (YENİ, kaynak gerekli)
3. Adrenal — Cushing (K4) · adrenal yetmezlik (K14) · feokromositoma (K9) · primer aldosteronizm (YENİ)
4. Kalsiyum ve kemik — paratiroid (K12) · osteoporoz (K6 + K10 birleşir)
5. Gonad (kapsam dışı, 27 Ara 2026)
6. Diyabet ve obezite (K7 + K8 + K13 birleşir)
7. Kalıtsal endokrin sendromlar — MEN (K5)

**Bölüm şablonu** (her bölümde bu sıra; boş başlık yazılmaz):

1. Tanım ve sınıflama
2. Epidemiyoloji
3. Patogenez — moleküler ve genetik
4. Klinik
5. Tanı — test özellikleri, ayırıcı tanı
6. Tedavi — farmakoloji, doz, izlem, kanıt/öneri düzeyi
7. Özel durumlar
8. Kaynaklar arası farklar (tablo, "Tercih sizin")
9. Bölüm kaynakçası

**Kaynak gösterimi:** metin içinde üst simge numara, bölüm sonunda tam künye
(yazar, başlık, kitap/dergi, baskı/yıl, bölüm). "Sınav, soru kökü" sesi kalkar
(USLUP 6 Ara kararları geçerli). Karar yolu, tablo ve şekiller kalır.

## Sıra

1. **Pilot:** Hipotiroidi bölümü (`endokrinoloji/yapi-pilot-hipotiroidi.html`) — kullanıcı onayı.
2. Onaydan sonra kısım kısım taşıma; her bölüm taşınırken yandal turu doğrulaması aynı anda yapılır.
3. Sayfa ve "s. N" göndermeleri betikle yeniden numaralanır; ana içindekiler yeniden üretilir.

## Onay ve yürütme (20 Ara 2026)

Kullanıcı pilotu gördü: "Güzel olmuş … şekilli şemalı anlatımlarla da desteklemek
gerekli" → pilota 6 SVG şema eklendi (sayfa başına bir mekanizma şeması). Sonra:
"Sonra devam et /loop... bana sorma, çünkü burada olmayacağım" → taşıma onaylı,
döngü soru sormadan yürür.

**Kural (kullanıcı, 20 Ara): "Konuları daha detaylı verelim, biraz daha uzun ve değerli bilgiler sığdıralım."** Sayfada boşluk bırakma (o.tmp.cjs’de ~30 mm üstü boşluk = eklenecek kaynaklı bilgi); bölüm uzunluğunu konu belirler, sayfa sayısı değil. Ölçü: 1.1 kapak + 13 sayfa. Kaynaktaki sayısal seri verisi (hasta sayısı, oran, izlem süresi) metne girer.

**Kural: her sayfa en az bir şema ya da tablo taşır; mekanizma anlatan sayfada SVG şema
zorunlu.** Şema metni kaynaktan gelir, şekil altı yazısı kaynak numarası taşır.

Yeni kitap dosyası: `endokrinoloji/yandal-kitap.html`. Eski `deneme-bolum.html`
dokunulmadan durur (kaynak olarak okunur). Bölüm eklendikçe
`node yeniden-numarala.cjs endokrinoloji/yandal-kitap.html` çalışır.

| sıra | bölüm | eski sayfalar | durum |
|---|---|---|---|
| 1.1 | Hipofiz adenomu ve sellar kitle (kısım kapağı + 13 sayfa, 10 şema) | K11 s.107–111 | tamam (commit) |
| 1.2 | Prolaktinoma ve hiperprolaktinemi (11 sayfa, 5 şema) | K11 | tamam (commit) |
| 1.3 | Akromegali (10 sayfa, 6 şema) | K11 | tamam (commit) |
| 1.4 | Diabetes insipidus (10 sayfa, 8 şema) | K11 | tamam (commit) |
| 1.5 | Hipopitüitarizm, apopleksi, hipofizit, Sheehan (12 sayfa, 12 şema) | K11 s.121–128 | tamam (commit) |
| 2.1 | Kısım 2 kapağı + tiroid testleri ve yorumu (8 sayfa, 8 şema) | s.20–22 | tamam (commit) |
| 2.2 | Hipertiroidi, Graves, orbitopati, amiodaron, fırtına (16 sayfa, 16 şema) | s.2–18 | tamam (commit) |
| 2.3 | Hipotiroidi, santral hipotiroidi, LT4+LT3, koma, Hashimoto ensefalopatisi, tiroiditler (15 sayfa, 14 şema) | pilot + s.23–32 | tamam (commit) |
| 2.4 | Gebelik ve tiroid: fizyoloji, testler, hipotiroidi, Graves, fetüs-yenidoğan, doğum sonrası tiroidit, emzirme (10 sayfa, 9 şema) | K3 s.35–44 | tamam (commit) |
| 3.1 | Kısım 3 kapağı + Cushing sendromu: sınıflama, patogenez, klinik, tanı, cerrahi, ikinci basamak, ilaçlar, ağır tablo, gebelik, hafif otonom kortizol (14 sayfa, 12 şema) | K4 s.45–52 | tamam (commit) |
| 3.2 | Adrenal yetmezlik: sınıflama, otoimmün adrenalit, öteki nedenler, klinik, kriz, tanı, etiyoloji, replasman, stres dozu, GK’ye bağlı yetmezlik (11 sayfa, 10 şema) | K14 s.155–161 | tamam (commit) |
| 3.3 | Feokromositoma ve paraganglioma: sınıflama, katekolamin biyokimyası, moleküler kümeler, sendromlar, genetik izlem, klinik, biyokimya, görüntüleme, hazırlık, cerrahi ve kriz, metastatik hastalık, gebelik (14 sayfa, 13 şema) | K9 s.83–94 | tamam (commit) |
| 3.4 | Primer aldosteronizm: tanım, sıklık, patogenez, somatik ve ailesel genetik, klinik, organ hasarı, tarama, ilaç etkisi, algoritma, baskılama testleri, ayırıcı tanı, BT, adrenal venöz örnekleme, cerrahi, izlem, MRA, renin hedefi, yeni ilaçlar, gebelik (33 sayfa, 21 şema, 5 tablo) | yeni | tamam (commit) |
| 4.1 | Kısım 4 kapağı + Paratiroid ve kalsiyum: fizyoloji, hiperkalsemi, PHPT (patogenez, kalıtsal, klinik, tanı, normokalsemik, ameliyat, lokalizasyon, cerrahi, ilaç), FHH/ADH, ağır hiperkalsemi, karsinom, SHPT, aç kemik, hipokalsemi, hipoparatiroidi, PHP, gebelik (25 sayfa, 22 şema) | K12 s.133–144 | tamam (commit) |
| 4.2 | Osteoporoz: tanım, patogenez, klinik, tanı, DXA, tarama, FRAX, ikincil nedenler, belirteçler, genel önlemler, ilaçlar (bisfosfonat, denosumab, PTH analogları, romosozumab, SERM, hormon), sıralı tedavi, izlem, vertebra ve kalça kırığı, erkek, glukokortikoid, premenopoz, KBH, organ nakli, aromataz inhibitörü (37 sayfa, 34 şema) | K6 + K10 | tamam (commit) |
| 6.1 | Kısım 6 kapağı; diyabet: sınıflama, fizyoloji, tanı, tarama, tip 1 evreleri, LADA, tip 2, MODY, prediyabet, hedefler, CGM, beslenme, egzersiz, ilaç sınıfları, sonlanım çalışmaları, insülin, pompa, hibrit devre, hipoglisemi, DKA, HHD, laktik asidoz, nakil, kalp-damar, hipertansiyon, lipid, retinopati, böbrek, nöropati, ayak, gebelik, cerrahi, yatan hasta, yaşlı (57 sayfa, 54 şema) | K7 + K8 + K13 | tamam (commit) |
| 6.2 | Obezite: tanım, bel çevresi, sıklık, arkuat çekirdek, yağ dokusu, adaptif termogenez, geri alım, tek gen, sendromik, endokrin nedenler, ilaçlar, öykü, muayene, Edmonton, komorbiditeler, lenfödem, lipödem, hedef, beslenme, diyetler, egzersiz, davranış, ilaç tedavisi (orlistat, F/T, N/B, liraglutid, semaglutid, tirzepatid, setmelanotid), duruma göre seçim, diyabetle birlikte, cerrahi, dumping, endoskopik, ergen, kanıtsız yöntemler (43 sayfa, 41 şema) | K8 + K13 | tamam (commit) |
| 7.1 | Kısım 7 kapağı + MEN sendromları: gen, tanı, genetik test, MEN1’de paratiroid, pankreas (işlevsiz, gastrinoma, insülinoma, seyrekler), hipofiz, Cushing, timus, akciğer, mide, adrenal, deri; izlem takvimi, çocuk ve aile; MEN2’de RET, kodon riski, medüller kanser, kalsiyum uyarı testi, cerrahi, izlem, koruyucu tiroidektomi, feokromositoma, ektopik Cushing, MEN2B; MEN4 ve MEN5 (45 sayfa, 41 şema) | K5 s.53–62 | tamam (commit) |
| 0 | İçindekiler: kısım, bölüm ve alt konular; acil durum ve kaynaklar arası fark dizini (2 sayfa, 158 bağ) | — | tamam (commit) |
| 2.5 | Tiroid nodülü ve kanseri: sıklık, risk, patogenez, kalıtsal sendromlar, ilk vizit, ultrason, risk sistemleri, biyopsi, belirsiz sitoloji, benign nodül, kist, ablasyon, DSÖ 2022, ameliyat, aktif izlem, evre, nüks riski, radyoiyot, TSH, izlem, nüks, ileri hastalık, medüller, az diferansiye, anaplastik, gebelik, çocuk (42 sayfa, 25 şema, 10 tablo) | yeni | tamam (commit) |
| 5 | Gonad | yok | kapsam dışı (kullanıcı kararı, 27 Ara 2026) |

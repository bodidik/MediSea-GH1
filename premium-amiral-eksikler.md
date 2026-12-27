# Premium amiral turu — eksikler ve dönünce bakılacaklar (5 Ara 2026)

## Yapılanlar (yerel commit, PUSH EDİLMEDİ)
- `83ab4d2a` Graves seti → 30 soru (24 çekirdek ATA 2016 + 6 doğrulanmış ileri düzey)
- `6ef867ae` Hipertiroidi seti → 30 soru, S1–S5 ve T1–T4 tam (ilk amiral adayı: 1/71)
- `0970e01c` Cushing seti: 15 sorunun 8'i UpToDate metnine karşı doğrulandı

Göndermek için: `git push`

## Senden gerekenler
1. **DeGroot baskı yılı**: Graves'in 6 ileri düzey sorusu S2'den (kaynakta yıl) bu yüzden düşüyor.
2. **Graves'te kaynağı "eksik" sanılan 4 soru (s8, s11, s12, s13)**: kaynakları Drive kökünde bulundu (`Güncel PDF.ler`):
   - Azizi, *Long-term thionamide antithyroid treatment of Graves' disease* (ClinicalKey)
   - *Graves' hyperthyroidism in nonpregnant adults: Overview of treatment* (UpToDate)

   Bu sorular yeniden kurulumda çıkarılmıştı (`b903c3dd`'den geri alınabilir). İstersen ileri düzey katmana geri ekleriz.
3. **Geçmiş YDUS soruları / konu dağılımı**: hangi konunun kaç soru aldığı bilinmeden set ağırlıkları tahmin olarak kalıyor.
4. **Tıbbi son okuma**: yeni yazılan çekirdek soruların son onayı sende. Önce Graves n17 ve n20'ye bak.
5. **Cushing (güncel, `723ba294`, 30 soru, T1–T4 tam, 26/30 doğrulandı).** s1, s3, s4 Drive kaynaklarıyla doğrulandı. Hâlâ açık: s2 (USP8), s10 (Nelson), s11 (ACC), s15 (remisyon eşiği). TEMD 2025 §3.3 aşikar CS adenomlarında CTNNB1 için %57 diyor (PRKACA %45'ten fazla) — yazım hatası olabilir, kontrol gerek. Eski not:
   - s1 (ektopik ACTH tablosu)
   - s2, s3, s4 (USP8 / PRKACA / ARMC5 genetiği; elimdeki metinlerde yalnız ARMC5 geçiyor)
   - s10 (Nelson sendromu mekanizması)
   - s11 (adrenokortikal karsinom; ESE/ENSAT 2018 PDF'i yok)
   - s15 (ameliyat sonrası kortizol <2 µg/dL remisyon eşiği)

   Bu sorular için Endocrine Society 2015 tedavi kılavuzu (Nieman) ve ESE/ENSAT 2018 PDF'leri lazım. Set ayrıca 15 soru; T1 için 30'a tamamlanmalı (henüz yazılmadı).

## Açık kusurlar
- Graves n24 ile s10 aynı konuyu soruyor (teprotumumab) → birini değiştirmek gerekiyor.
- `agri-yonetimi` s13: S4 çelişkisi var. Doğru cevabın dışında iki şık daha "DOĞRU —" etiketli.
- Tarayıcıda görsel doğrulama yapılamadı: quiz sayfası giriş istiyor. Doğrulama veri düzeyinde kaldı (`soru-denetim` + `premium-amiral-olcum`).

## Sonraki öneriler
- Zamanlı deneme sınavı kipi
- Setler arası kalıcı yanlış defteri

## 5 Ara öğleden sonra (otonom tur)
- **Feokromositoma** `afc5a49d`: 30 soru, T1–T4 tam, 26/30 doğrulandı (TEMD Adrenal 2025 Böl. 4 + UpToDate). Açık: s3 (klonidin baskılama testi), s10 ("en az 10 yıl yıllık izlem" — TEMD 2025 TÜM hastalara ÖMÜR BOYU izlem diyor; ESE 2016 ile çelişki olabilir, metne bak), s13 (gebelikte 2. trimester cerrahi zamanlaması kaynakta bulunmadı), s15 (MEN2'de adrenalektomi önce sıralaması).
- **Hipopituitarizm** `fe83a04e`: 30 soru, T1–T4 tam, 26/30. Eski s1–s9 kaynaksız ve şık açıklamasız olduğu için çıkarıldı (afc5a49d'den geri alınabilir). Açık: s11 (kortizol eksikliği → SIADH benzeri), s12 (lenfositik hipofizit), s13 (hasta günü kuralları: ateşte 2–3 kat, kusmada 100 mg IM), s14 (akut hastalıkta aks değerlendirmesi).
- Not: TEMD Hipofiz 2022 kılavuzu Drive'da `HipofizBezi/Hipofiz adenomları/` içinde — sonraki hipofiz setleri için ana kaynak.
- **Hipofiz hastalıkları**: 15 → 30 soru (h1–h15, TEMD Hipofiz 2022: prolaktinoma, akromegali, fonksiyonsuz adenom, insidentaloma), harfler 6'şar, k7 o15 z8. 18/30 doğrulandı (s4, s5, s10 + yeni 15). Açık: s1 (sessiz kortikotrop, DSÖ 2022), s2/s7 (pasireotid — Fleseriu), s3 (SDHB; kaynağı "konu anlatımı", gerçek kaynak yok), s6 (temozolomid — ESE 2018 PDF yok), s8, s9, s11–s15. s13 insidentaloma: TEMD mikroadenomda 12. ay, makroda 6. ay MR diyor — sorudaki adenom boyutuna bak. h14'e TEMD↔ESE gebelikte SRL farkı notu kondu.
- **TEMD Hipofiz** (`temd-hipofiz`): 15 → 30 soru (t1–t15, TEMD Hipofiz 2022: Cushing hastalığı tanı/IPSS/nüks/tedavi, TSHoma, gonadotropinoma, diabetes insipidus), harfler 6'şar, k7 o14 z9. 26/30 doğrulandı. Açık: s3 (akromegali tanısında MR kararı), s11 (AIP → pasireotide daha iyi yanıt: TEMD'de bulunmadı), s12 (IgG4 hipofiziti + submandibular bez: TEMD'de IgG4 ölçütü var, submandibular geçmiyor), s13 (apopleksi + görme kaybında erken cerrahi: Bölüm 6'ya bakılmadı).
- **Santral hipotiroidizm**: 15 → 30 soru (c1–c15; kaynak Drive `tiroid/Hipotiroidizin santral/Central hypothyroidism - UpToDate.pdf`, Ross, son güncelleme 11 May 2026 + TEMD Hipofiz 2022), harfler 6'şar, k7 o15 z8. Persani 2018 ETA kılavuzu sonradan geldi (`tiroid/Hipotiroidizm santral/`), 29/30 doğrulandı: s15 (ETA Öneri 13, %20 düşüş), s14 (Öneri 26, kan dozdan önce ya da ≥4 saat sonra), s9 (TEMD Hipofiz 2022 yaşlanma bölümü: 0,25–0,5 µg/kg ile başla). Kısmi doğrulananlar: s7 (tanı kısmı Öneri 12'de var; "ikame önerilmez" ETA'da geçmiyor) ve s6 ("üst çeyrek" hedefi ETA'da yok, ETA "orta değerin üzeri" diyor). s6 ve s9'a "Kaynaklar arası fark" notu eklendi. s11 de TEMD Tiroid 2025 (Drive `tiroid/tiroid2025_11042025_2.pdf`) ile doğrulandı → **30/30**; yalnız hidrokortizonun mg dozu kaynakta geçmiyor. Not: `tirotoksikoz/ETA 2018.pdf` amiodaron kılavuzu (Bartalena); amiodaron soruları için kullanılabilir.
- **Hashimoto tiroiditi**: 15 → 30 soru (h1–h15; TEMD Tiroid 2025, Drive `tiroid/tiroid2025_11042025_2.pdf`: neden, tanı sırası, anti-TPO, TSH hedefleri, başlangıç dozu, demir/kalsiyum aralığı, >200 µg'da uyum/emilim, kombinasyon tedavisi, subklinik ilerleme ve kendiliğinden düzelme, subklinik doz, gebelikte tarama, izole hipotiroksinemi, anti-TPO+ subklinik gebe, HLA-DR3/DR5), harfler 6'şar, k7 o15 z8. 22/30 doğrulandı. Açık: s2 (tiroid lenfoması — TEMD'de yalnız US ve "çok yüksek anti-TPO"), s5 (USG örüntüsü), s6 (Bethesda III), s8 (HT zemininde PTK prognozu), s9 (sitokin eşleşmeleri), s11 (UpToDate Lab Interpretation), s13 (primer adrenal yetmezlik + hipotiroidi sırası), s15 (Hashimoto ensefalopatisi). Bunlar için TEMD'nin nodül/kanser bölümü ve ilgili UpToDate'ler gerekiyor.
- Santral hipotiroidizm s6: TEMD Tiroid 2025 "üst çeyrek" hedefini birebir veriyor; kayıt tam doğrulamaya çevrildi.
- **Subklinik tiroid hastalıkları**: 15 → 30 soru (k1–k15; TEMD Tiroid 2025 Bölüm 8 ve 10: subklinik hipertiroidi dereceleri, ekzojen/endojen nedenler, yaşa göre neden, ilaçla TSH baskılanması, ilerleme oranları, yaşa ve TSH'ye göre tedavi kararı, postmenopoz, nedene göre ATİ/RAİ/cerrahi, idrar iyodu; TSH üst sınırı, prevalans, kardiyovasküler sonuçlar), harfler 6'şar, k7 o15 z8. 27/30 doğrulandı. Açık: s2 ("%29,6" prevalans rakamı), s4 (ekzojen nedenin "EN SIK" olduğu iddiası; TEMD sıklık vermiyor), s15 (IVF öncesi LT4 ve TSH <2,5 hedefi; TEMD yalnız referans aralığını veriyor — ATA 2017 gerek). Not: s2, s4 kaynağı "MediSea kanonik içerik"; dış kaynak yok.
- ATA 2017 (Drive `tiroid/Gestasyonel tirotoksikoz/`) geldi: subklinik s15 Öneri 20 ile doğrulandı. s2 (%29,6 → %3) ve s4 ("eksojen çok daha yaygın", Tablo 10.1) TEMD Tiroid 2025 metninde birebir bulundu → **30/30**. Haşimoto s12 kaydına ATA Öneri 36 ve 33 eklendi.
- **Haşimoto 30/30 (5 Ara, İndirilenler + Drive):** s5 (UpToDate US, Doppler), s6 (UpToDate belirsiz sitoloji; onkositik atipi %13), s13 (TEMD Adrenal 2025), s15 (UpToDate Hashimoto ensefalopatisi) doğrulandı. Kaynakta olmayan iddialar çıkarıldı: s2 (DLBCL, tru-cut), s9 (perforin/granzim, ROS/HIF-1α şıkları; "anti-TPO plasentayı geçmez" düzeltildi). s8 (HT zemininde PTK prognozu) ve s11 (%50 doz azaltma) kaynakta yoktu → TEMD 2025 ile yeniden yazıldı (Warthin benzeri PTK; 12,5–25 µg doz adımı, biyotin ≥2 gün). Tıbbi son okuma sende.
- **Hipofiz hastalıkları 30/30 (5 Ara):** açık 12 soru Drive HipofizBezi (Raverot agresif tümörler, Melmed akromegali, Tabarin Cushing, Pituitary Adenomas and Masses, kraniyofarenjiyom bölümü), TEMD Hipofiz 2022 ve TEMD Adrenal 2025 ile doğrulandı. Çıkarılan kaynaksız iddialar: s1 ("nüks eğilimi → sık MRG"; Kaynaklar arası fark notu: DSÖ 2017 agresif sayar, meta-analiz nüks artışı yok), s8 ("önce hidrokortizon, sonra desmopressin" sırası), s15 ("sitotoksik T hücre" mekanizması; TEMD antikordan söz ediyor), s12 (Brastianos faz 2 ve ilaç adları klasörde yok). s7 SSTR5 ifadesi pasajda yok; s11 yönetimi mekanizmadan çıkarım. Tıbbi son okuma sende.
- **TEMD hipofiz 30/30 (5 Ara):** s3 (diyabetlide OGTT yerine eş zamanlı glukoz+GH), s11 (AIP: pasireotid, 10 yaş öncesi tarama), s12 (IgG4 ölçüt 2+3, %15–25 normal IgG4), s13 (apopleksi: erken cerrahi ilk 8 gün) TEMD Hipofiz 2022 metninde birebir. Açıklamalardaki kaynaksız cümleler TEMD ifadesiyle değiştirildi (s3 hepatik GH direnci, s12 "%30" ve radyoterapi, s13 ACTH testi gerekçesi). Eski not (s11 AIP-pasireotid TEMDde yok) yanlıştı.
- **Cushing 30/30 (5 Ara):** s2 (USP8, Tabarin/DeGroot), s10 (Nelson, TEMD Hipofiz 2022), s11 (AKK, TEMD Adrenal 2025 — ESE/ENSAT yerine), s15 (postop kortizol <2, TEMD + Tabarin) doğrulandı. Düzeltilen: s2 "pasireotide daha iyi yanıt beklenir" (kaynak: henüz gösterilmedi) ve "%40–50" (kaynak: kadın %32, erkek %14); s15 "6–18 ay" çıkarıldı.

- feokromositoma: 30/30 (5 Ara, CI yeşil). s3 kaynaksız %40 ölçütü çıktı; s10 doğru şık TEMDye göre "ömür boyu" (ESE 2016 "en az 10 yıl" klasörde yok); s13 24. hafta/vajinal doğum TEMD ile düzeltildi; s15 kaynak TEMD Tiroid 2025.
- hipopituitarizm: 30/30 (5 Ara, CI yeşil). s11 C TEMD 8 mEq/24 sa sınırına; s13 D kaynaktaki hastalık günü kuralına (38 C ve 100 mg IM yok); s14 A akut faz/6. ay/GH >=1 yıl; s12 kaynaksız oranlar çıktı; y24 A/B takası (harf 6x5).
- Graves (5 Ara): n24 risk etkenleriyle yeniden yazıldı (s10 tekrarı kapandı, CI yeşil). DeGroot baskı yılı PDF'te YOK: bölüm 71 Graves Disease (Weetman & Kahaly, s. 1178) ve 72 Graves' Orbitopathy (Lee & Kahaly, s. 1194); en yeni atıf 2021; Crossref'te 7. baskı (2016) Graves s. 1437 — eldeki baskı o değil. Yıl kullanıcıdan bekleniyor.
- agri-yonetimi s13 (5 Ara): tek doğru şıklı yeniden yazıldı, S4 temiz, CI'ya gönderildi. Set 25 soru; açık 9 (s3 s5 s11 s15 s19 s21 s23 s24 s25); harfler B8 C5 D3 A6 E3 (dengesiz, önceden de). DeGroot yılı: kullanıcı sonra verecek, ondan iste.

## agri-yonetimi-quiz-1 (onkoloji) — 5 Ara 2026: 25/25 doğrulandı
- Kaynak: Drive Güncel PDF.ler/Pain klasörü (40 dosya). Her soru kaynağın kendi metnine karşı okundu; "sitedeki …" atıfları çıkarıldı.
- Yeniden yazılanlar: s13 (iki doğru şık), s17 (ICBN "en güçlü etken" kaynakta yok → risk etkeni cümlesi), s22 (künye JPSM 2025, mekanizma iddiaları kaynakta yok → NMA bulguları), s25 (NOP/potens/Schedule III → NCCN 2.2025 cümleleri).
- Düzeltilen ilanlar: s20 öneri gücü "güçlü" → ORTA; s23 "görüntüleme+biyopsi" → kaynak "yeniden değerlendirme".
- Harfler 5'er (s6, s9, s10, s12 takas).
- Açık: Schedule III iddiası kaynaklarda net bulunamadı (UpToDate tablosu belirsiz) — soru dışı bırakıldı.
- Hatırlat: DeGroot baskı yılı (Graves n24) kullanıcıdan istenecek.

## gebelik-tiroid-quiz-1 (endokrinoloji) — 5 Ara 2026: 15/15 doğrulandı
- Kaynak: TEMD Tiroid 2025 (Drive `tiroid/tiroid2025_11042025_2.pdf`: gebelik-hipo/hipertiroidi, iyot, tiroiditler, nodül) + ATA 2017 gebelik (`Gestasyonel tirotoksikoz/alexander…pdf`) + ATA 2016 hipertiroidi.
- Yeniden kurulan: s4 (14. ay PPT tanım dışı → 5. ay; ATA Öneri 89–90), s9 (20 yıl, TSH 0,1–2,0 Grade 2C, %11/%16 oranları kaynakta yok → ATA Öneri 64).
- Kaynaklar arası fark notu: s3 (16. hf sonrası PTU→MMI: TEMD öneriyor, ATA öneri yok), s9 (malign sitoloji: TEMD 2. trimester cerrahi, ATA US izlemi).
- Düzeltmeler: s6 %25–50→%25–30; s8 "gebe olmayan"→"trimestere özgü"; s13 PTU 300→450; s15 RAI sonrası >6 ay; s1 bozuk E açıklaması.
- Harfler 3'er (değişmedi).

## sglt2-inhibitorleri-quiz-1 — 15/15 doğrulandı (5 Ara 2026, 271a8dcc, CI yeşil)
- Kaynak: Drive `SGLT2\SGLT2\` (36 PDF) + TEMD DM 2026 (İndirilenler).
- s10 (sirozda NHE3/diüretik dirençli asit) ve s14 (Fournier gangreni tedavisi: debridman/antibiyotik) hiçbir kaynakta yok → aynı harfle yeniden kuruldu (nefrolitiyazis; DKA öyküsünde kaçınma). İstenirse: siroz-SGLT2 yayını ve Fournier/nekrotizan fasiit tedavi kaynağı getirilirse eski sorular geri yazılabilir.
- s2 böbrekte NHE3-MAP17 kompleksi iddiası kaynakta yok, çıkarıldı.
- Künye kaymaları: DAPA-MI (James 2023) / EMPACT-MI (Butler 2024) tersti; Packer 2020 Diabetes Care'di.
- s15: UpToDate 3–4 gün ↔ TEMD 1–3 gün → "Kaynaklar arası fark" notu.

## kml-quiz-1 — 15/15 doğrulandı (5 Ara 2026, cb3ca97c, CI yeşil)
- Kaynak: Drive `KML` (22 PDF; UpToDate 6 konu + Conn's 2026 + Hematopathology MPN + BCR-ABL derlemesi).
- Yeniden kurulan soru yok; çıkarılanlar: s6 "eş zamanlı nakil" (UpToDate ponatinib/asiminibi nakle tercih ediyor), s8 diüretik/steroid, s14 "atipik transkript TFR'ye uygun değil", s5 antasit 2 saat, s7 olverembatinib, s13 lenfoid hatta MSS profilaksisi.
- Sayı düzeltmeleri: TFR izlemi 6–8 haftada bir (aylık değil), başarı %40–50, nüks >%80 ilk 6–8 ay; yoksunluk ve plevral efüzyon "üçte birine varan".
- İstenirse: ELN 2025 KML önerileri (Apperley, Leukemia 2025) PDF'i Drive'a eklenirse s4/s10 eşikleri doğrudan ELN metniyle de bağlanabilir.

## itp-quiz-1 — 15/15 doğrulandı (6 Ara 2026, 1b190a4e, CI yeşil)
- Kaynak: Drive `itp` (22 PDF; UpToDate 5 konu + IJMS 2024 Mititelu + ISTH 2023 megakaryosit + J Hematol Oncol 2023 + ASH 2026 Blood Adv + Eur J Haematol risk-bazlı + Treatment of Critical Bleeds).
- Yeniden kurulan soru: **s8** — "megakaryosit kütlesine bağlı reseptör aracılı TPO klerensi" ve aplastik anemi karşılaştırması hiçbir kaynakta yoktu; kaynaktaki AMR/JAK-STAT3 mekanizmasıyla yeniden kuruldu (doğru harf B → C, harf dengesi için). **İstenirse:** TPO ölçümünün periferik↔santral trombositopeni ayrımındaki yerini anlatan bir kaynak (ör. Makar/Kuter, Am J Hematol 2013) Drive'a eklenirse aplastik anemi karşılaştırmalı eski kurgu geri yazılabilir.
- Çıkarılanlar: s2 makrofaj "M1 polarizasyonu" (hiçbir kaynakta yok; E şıkkı kaynaktaki APC ifadesiyle yeniden kuruldu), s4 oseltamivir adı, s6 siklosporin iddiası, s9 "özellikle CagA", s10 oksaliplatinin CDR mekanizmasına dahil edilmesi, s11 "kriptik epitop" + trombosit satellitizmi + sitratlı tüpte seyreltme düzeltmesi, s13 sürekli infüzyon, s15 deksametazonun plasentayı geçmesi / sezaryenin fetal kafa içi kanamayı azaltmaması / fetal skalp elektrodu / yenidoğan izlemi.
- **s15'te site atfı vardı** (`kaynak: "MediSea Kanonik İçerik — Gebelikte İmmün İTP Yönetimi"`) → kaldırıldı; şıklar ve açıklama yalnızca Eur J Haematol risk-bazlı derleme + ASH 2026 ifadeleriyle yeniden kuruldu.
- Sayı düzeltmeleri: steroid süresi "toplam ≤6 hafta" (ASH 2019 Öneri 3, güçlü öneri); eltrombopag katyon aralığı "en az 2 saat önce / 4 saat sonra"; avatrombopag besinle alınır, süt ürünü/ilaç etkileşimi yok; "retikülin fibrozu" → geri dönüşlü kemik iliği fibrozu; nöraksiyel eşik ≥70 × 10⁹/L (80.000 üst sınırı kaynakta yok), doğum için ≥50.
- **İstenirse:** gebelikte İTP için ayrı bir kılavuz/UpToDate konusu ("Thrombocytopenia in pregnancy") Drive'a eklenirse doğum şekli, fetal skalp elektrodu ve yenidoğan trombosit izlemi soruları kaynakla yazılabilir.

## osteoporoz-quiz-1 — 15/15 doğrulandı (6 Ara 2026, 76350019)
- Kaynak: Drive `osteoporoz` (36 PDF; **TEMD Osteoporoz ve Metabolik Kemik Hastalıkları Kılavuzu 2025** ağırlık taşıdı + UpToDate denosumab · bisfosfonat riskleri · kemik döngü belirteçleri · adjuvan osteoklast inhibitörleri · premenopozal osteoporoz). Klasördeki üç hasta raporu **okunmadı** — kişisel veri.
- Yeniden kurulan soru: **s12** (atipik femur kırığı) — "gagalanma (beaking)", ASBMR ölçütlerinin ayrıntısı ve **profilaktik intramedüller çivileme** klasörde yoktu; aynı harfle (B) TEMD + UpToDate yaklaşımıyla kuruldu (antirezorptifi kesip başka tedaviyle devam, kalsiyum/D vitamini, karşı femurun görüntülenmesi). **İstenirse:** ASBMR atipik femur kırığı görev grubu 2. raporu (Shane, JBMR 2014) Drive'a eklenirse beaking ölçütü ve profilaktik çivileme sorusu geri yazılabilir.
- **s15'teki "T-skoru <-2,0" eşiği** Hadji ortak görüş bildirisinden geliyordu, o PDF klasörde yok → TEMD ölçütüyle değiştirildi (iki ya da daha fazla risk faktörü + önceden osteopeni → bisfosfonat). **İstenirse** Hadji 2017 (J Bone Oncol) getirilirse eşik geri konur.
- Çıkarılanlar: s4 akut tübüler nekroz + denosumabın RES ile metabolize olması, s5 "senkronize osteoklast aktivasyonu" ve "süreden bağımsız her zaman", s7 RANKL baskısı mekanizma anlatısı, s8 mezenkimal kök hücre/osteosit apoptozisi, s9 **ARCH** çalışma adı + Paget/kemik radyoterapisi/iskelet malignitesi listesi, s11 "oral 10 yıla, zoledronik asit 6 yıla uzatılabilir", s13 HORIZON-RFT ilk doz zamanlaması.
- Kaynaktan eklenenler: s7'ye TEMD'in "denosumab almakta olan hastaya teriparatid gerekirse **denosumabı kesmeksizin** başlanması" önerisi; s5'e kırıkların çoklu ve son dozdan 8–16 ay sonra olduğu + kesim protokolünün belirsizliği (standart: son dozdan 6 ay sonra 5 mg IV zoledronat); s10'a "≥%5 azalmada oral → IV bisfosfonat" eşiği; s14'e LSC = kesinlik hatasının 2,8 katı ve CTX için %30 yanıt ölçütü.
- **CI notu:** benim koşumum (47570433743) **iptal** edildi — paralel içerik oturumu üst üste push ettiği için GitHub eşzamanlılık kuralı koşumları iptal ediyor; düşme değil. Yerelde `soru-denetim`, `link-denetim` ve `premium-amiral-olcum --konu osteoporoz` temiz.

## temd-tiroid-quiz-1 (TEMD Tiroid 1 — Soru Seti 1) — 6 Ara 2026

Kaynak: `G:\Drive'ım\Güncel PDF.ler\tiroid\tiroid2025_11042025_2.pdf`
(TEMD Tiroid Hastalıkları Tanı ve Tedavi Kılavuzu 2025, 8835 satır).
Klasördeki 94 ek PDF (tirotoksikoz · graves · Tiroiditler · Hipotiroidizm
santral · Gestasyonel tirotoksikoz) metne çevrildi; 15 sorunun hepsi ana
kılavuzun kendi metninden doğrulanabildiği için ek dosyalara gerek kalmadı.

15/15 soruya `dogrulama` kaydı eklendi. Commit: `c6f8da35`.

### Kaynakta bulunmadığı için çıkarılanlar

| soru | çıkarılan | istenirse |
|---|---|---|
| s3 | ferritin için sayısal hedef (>100 ng/mL); TPO'nun hem içeren enzim olduğu ifadesi | Kılavuz hedef vermiyor, aksine fazla replasmandan kaçınılmasını söylüyor. Ferritin hedefini savunan bir kaynak (ör. Rayman/Hashimoto demir çalışmaları) gelirse geri yazılabilir |
| s2 | TRH yanıtında "1,5 kattan az" eşiği; aile taraması; THD-beta'nın otoimmünite riskini artırdığı | Chatterjee/THRB derlemesi |
| s4 | blok-replasmanın "daha fazla yan etki" gerekçesi | — (kaynağın kendi ifadesiyle değiştirildi) |
| s5 | inorganik iyot için "kaçış fenomeni" gerekçesi | — |
| s7 | "RAI etkisizdir" | — (kaynağın tablosuna çevrildi) |
| s8 | EUGOGO 2021 atfı | EUGOGO 2021 PDF'i klasörde yok |
| s9 | ATA 2016 atfı; Burch-Wartofsky ≥45 eşiği; plazmaferezin "1–2 gün" etki süresi | ATA 2016 hipertiroidi kılavuzu PDF'i; Burch & Wartofsky 1993 |
| s11 | LT4 1 µg/kg/gün başlangıç dozu; anti-CTLA4 vurgusu | ESMO/ASCO immün yan etki kılavuzu |
| s14 | ATA 2015 atfı; "birçoğunda Tg kendiliğinden düşer" | ATA 2015 DTK kılavuzu PDF'i |
| s15 | DSÖ 2022'de ad değişiminin amacına dair yorum | — |

### Kaynak içi fark olarak işaretlendi ("Tercih sizin")

- **s9** — iyot aralığı: kılavuzun tiroid krizi bölümü "antitiroid tedaviden
  **en az 1 saat** sonra", hipertiroidi bölümü "thionamidlerden **en az 30 dk**
  sonra" yazıyor. Soru kriz bölümünü esas alıyor (seçenek metni değişmedi).
- **s14** — biyokimyasal inkomplet yanıtta yapısal hastalığa dönüş: kılavuz
  **metni %2**, yanıt sınıflaması **tablosu %20**.

### Soru yeniden kurulmadı

Bu sette kaynaksız kalan soru yoktu; s3'te yalnız seçenek A'nın metni
kaynağın ifadesine çevrildi (harf değişmedi). Harf dengesi 3-3-3-3-3.

### Not

c6f8da35 icin acilan CI kosumu (47613933681) paralel icerik oturumunun pushu
yuzunden cancelled oldu; commiti iceren 415f0f05 kosumu (47613980244) ise
**success**. Yerel kapilar da temiz
(soru-denetim - link-denetim - premium-amiral-olcum --konu temd-tiroid).

## temd-tiroid-2-quiz-1 (TEMD Tiroid 2 — Soru Seti 1) — 6 Ara 2026

**Atıf sorunu:** Set, 15 sorunun tamamında "TEMD Tiroid ve Paratiroid
Lezyonlarında Girişimsel İşlemler ve Ablasyon Tedavileri Kılavuzu 2026
(2. baskı)"na atıf veriyordu. Bu kılavuz Drive klasörlerinde YOK.
İçeriğin büyük kısmı elimizdeki iki kaynakta doğrulandı ve atıflar
oraya çevrildi:
- `tiroid\tiroid2025_11042025_2.pdf` — TEMD Tiroid 2025, Bölüm 13 (İİAB ve
  diğer örnekleme teknikleri) ve Bölüm 14 (nodüllerde ablasyon tedavileri)
- `İndirilenler\PARATIROIDHASTALIKLARI.pdf` — TEMD Paratiroid Hastalıkları,
  Ankara 2023 (9293 satır; paratiroid İİAB/PTH yıkaması, paratiroid
  kistleri, cerrahi dışı ablasyon)

15/15 soruya `dogrulama` kaydı eklendi. Commit: `870ebfdf`, CI yeşil.

### Aynı doğru harfle yeniden kurulan dört soru

| soru | eski doğru yanıt | neden | istenirse |
|---|---|---|---|
| s1 (C) | apiksaban kesilmeden 24–27 G ile İİAB | Kaynaklarda antikoagülan/antiagregan yönetimine dair hiçbir ifade yok (yalnızca "temel koagülasyon değerlendirilmesi"). İİAB yeterliliğini artırma ölçütlerine çevrildi | Girişimsel ablasyon kılavuzu 2026 ya da Korean Society of Thyroid Radiology 2017 RFA kılavuzu PDF'i |
| s8 (A) | ablasyon öncesi serum kalsitonin | Kaynak TERSİNİ söylüyor: Tablo 14.1'in malign sütunu Tg ve anti-Tg istiyor; kalsitonin ablasyon bölümünde hiç anılmıyor | aynı |
| s11 (A) | tek taraflı ablasyondan sonra karşı tarafın ertelenmesi | Aşamalı iki taraflı ablasyonda erteleme kuralı kaynakta yok; disfonide soğuk irrigasyon + lokal anestezi tercihine çevrildi | aynı |
| s12 (C) | ablasyon sonrası geçici hipertiroidide beta bloker | Kaynak tirotoksikozu yalnızca nadir bir komplikasyon olarak anıyor, yönetimine ("2–4 haftada geriler") dair ifade yok; ICD/gebelikte monopolar RFA'nın önerilmemesine çevrildi | aynı |

### Kaynakta bulunmadığı için çıkarılanlar

- **s2** — Kore Tiroid Radyoloji Derneği 2019 atfı; Riedel tiroiditinde ilk
  tercih olduğu; "iki ardışık tanısal olmayan sonuçtan sonra izlem/cerrahi".
- **s3** — "termal ablasyon kontrendikedir" (kaynağın "cerrahi dışı ablasyon
  yapılmamalı" cümlesine çevrildi); "antirezorptif ilaç".
- **s6** — "%90 üzeri kistikte 10 yıllık küçülme %98", "%50–75'te %79",
  "en az iki dakika", "solid bileşeni %20'yi aşan".
- **s7** — "etkinlik %80 ve üzeri küçülmeye bağlı", "≤3 cm / 10–12 mL",
  "1. yılda TSH normalleşmesi %76", "RFA–RAI meta-analizinde RAI üstün",
  "TMNG ve Graves'te etkinlik çok düşük".
- **s9** — hidrodiseksiyon sıvısı için "soğuk (0–4 °C)" ve "en az 5 mm".
- **s10** — kısa süreli steroid, "2 hafta–3 ay" penceresi, "likefaksiyon
  nekrozu", aspirasyon/insizyon basamakları.
- **s13** — "vasküler ablasyon", "büyüme malignite için zayıf belirteç".
- **s14** — "paratiroid hastalıklarının %0,5'i / kistik boyun lezyonlarının
  %1'i" oranları.
- **s15** — intratiroidal adenom sıklığı "%0,2"; Fransız Endokrinoloji
  Derneği 2025 atfı; "intratiroidal yerleşim en ideal hedeftir"; "daha düşük
  güç ve küçük aktif uç"; YYOU için "%23 tam remisyon".

### Kaynaklar arası fark olarak işaretlendi ("Tercih sizin")

**Hidrodiseksiyon sıvısı (s9).** TEMD Tiroid 2025'in tiroid RFA bölümü
"iyonik sıvıların RF akımını yayma riski nedeniyle salin yerine dekstroz ya
da steril su" diyor ve sayısal mesafe vermiyor. TEMD Paratiroid 2023'ün
paratiroid ablasyon bölümü ise "%5 dekstroz ya da serum fizyolojik" diyor ve
nodülün komşu yapılardan en az 5 mm uzak tutulmasını istiyor.

---

## Tiroid Nodülleri ve Kanserleri — Soru Seti 1 (6 Ara 2026)

`web/content/premium/ydus/quizzes/endokrinoloji/tiroid-nodul-kanser-quiz-1.json`
— 15/15 doğrulandı. Commit `ae909b2b`, CI koşumu 47618962239 **success**.

**Atıf tablosu baştan yanlıştı.** 15 sorunun 10'u `kaynak: "MediSea Kanonik
İçerik — …"` taşıyordu, yani site kendi metnine atıf veriyordu; kalan 5'i
Drive klasörlerinde BULUNMAYAN ATA 2015 (Haugen) ve ATA 2021 (Bible)
kılavuzlarına atıflıydı. İçerik şu üç kaynaktan doğrulandı:
- TEMD Tiroid Hastalıkları Tanı ve Tedavi Kılavuzu 2025 (`tiroid2025_11042025_2.pdf`,
  32 bölüm — Bölüm 12 nodüller, 13 İİAB, 17 DTK sonrası, 18 MTK, 19 ileri
  kanser, 20 genetik, 31 DSÖ 2022 patoloji)
- UpToDate — Diagnostic approach to and treatment of thyroid nodules in adults
  (`İndirilenler`, ACR TI-RADS Tablo 3)
- UpToDate — Overview of the management of benign goiter (`tiroid/tirotoksikoz`)

**İki soru kaynaksız olduğu için aynı doğru harfle yeniden kuruldu.**
- **s6 (B)** — tiroid kanseri alt tiplerinin yüzdesel dağılımı (papiller %85,
  foliküler %10, anaplastik <%1, medüller %5). Bu dağılımın HİÇBİR basamağı
  kaynaklarda yok: kılavuz yalnız MTK için "%4-5", ATK için "%1-1,5" verir;
  papiller ve foliküler için oran vermiyor. Soru ATK'ye çevrildi (%1-1,5 ama
  yıllık tiroid kanseri ölümlerinin yarısından fazlası; foliküler hücre
  progresyonunun son noktası; %75'e varan oranda zeminde diferansiye karsinom).
- **s10 (E)** — "RAİ yalnızca diferansiye kanserlerde etkilidir; medüller ve
  anaplastik iyot tutmaz, RAİ etkisizdir." Bu cümlenin karşılığı yok. Kılavuz
  MTK ve ATK tedavisinde RAİ'ye hiç yer vermiyor ama "iyot tutmaz/etkisizdir"
  de demiyor; yalnızca yüksek dereceli kanserlerde "radyoaktif iyot tutma
  yatkınlığı daha azdır" diyor. Soru, kaydın kendi risk temelli RAİ
  endikasyonu ve TSH hedeflerine çevrildi.

**Kayda AYKIRI çıkan üç iddia** (en değerli bulgular):
1. **s2** — ACR TI-RADS'ta dört özelliğin de "+3 puan" olduğu yazıyordu.
   Kayıt: düzensiz/lobüle kenar **2** puan; 3 puan ekstratiroidal yayılıma ait.
2. **s5** — soğuk nodül için "%5-10 malignite riski". Kayıt bunun yerine
   "hipoaktif nodüllerin büyük çoğunluğu (%80-90) benign, bu bulgunun malignite
   tanısı için duyarlılığı düşük" diyor; sıcak nodülde NPV %96-99.
3. **s14** — ATK'de BRAF V600E pozitifliği "%40-45". Kayıt **%20-50** diyor ve
   bunu tedavinin iki sınırlamasından biri olarak sayıyor.

**Kaynaksız olduğu için çıkarılanlar:** psammoma cisimlerinin "patognomonik"
olduğu (kayıt: olguların %40-50'sinde, ayrıca MTK'de de çoğunlukla görülür) ·
"buzlu cam / Orphan Annie Eye" adlandırması (kayıt aynı bulguyu "nükleoplazmanın
boş veziküler görünümü" diye tanımlıyor) · papiller kanserde "10 yıllık sağkalım
>%95" (kayıt: tiroid kanserlerinin çoğunda %90'ı aşan genel sağkalım, nüks
riski %35'e varabilir) · MTK cerrahisi öncesi feokromositoma taramasının
"hipertansif kriz" gerekçesi — **"hipertansif kriz" ifadesi kılavuzda hiç
geçmiyor**, yerine kaydın kendi cümlesi kondu ("cerrahi öncelik feokromositomada
olmalıdır") · aktif izlemde "6-12 ayda bir boyun USG" aralığı · lateral
diseksiyonda "seviye Vb" (kayıt: PTK'ye bağlı standart diseksiyon seviye I, IIB
ve **V'i kapsamaz**) · benign guatrda "(Grade 2C)" derece etiketleri (kaynak
"we prefer"/"we suggest" diyor) · "US 2 ila 5 yılda bir" (kayıt: **yıllık**) ·
"RAİ sonrası US/İİAB yalancı şüpheli özellik kazanır" (bulunamadı; yerine
kaydın kendi sayısına dayanan çeldirici: RAİ sonrası hipotiroidi %45) ·
lobektomide "1-4 cm" aralığı (kayıt: "küçük, unifokal, intratiroidal").

**Kaynaklar arası / kaynak içi fark olarak işaretlendi (Tercih sizin):**
- **Biyopsi eşiği (s3):** ACR TI-RADS 25/15/10 mm; TEMD'in benimsediği
  EU-TIRADS ise >20/>15/>10 mm. UpToDate ayrıca ACR'ın ATA 2015'ten de daha
  seçici olduğunu kaydediyor.
- **ATK sıklığı (s6):** Bölüm 19 "%1 ila %1,5", Bölüm 31 bir yerde "%5'inden
  azı", başka yerde "dünya çapında %1-4". Üçü de "küçük azınlık" yönünde
  uyuşuyor, tam değer ayrışıyor; soru sayıya değil orantıya dayandırıldı.

**Harf dengesi.** Set 4/3/2/3/3 ile geliyordu. s1'in doğru şık METNİ A'dan C'ye
taşındı (şık yeri değişti, tıbbi içerik değişmedi) ve denge 3-3-3-3-3 oldu.

**Ölçüm notu — `premium-amiral-olcum` S2 kapısı:** s11'in kaynağı
"UpToDate — Overview of the management of benign goiter" olduğu için yıl
içermiyordu ve S2 (kaynakta yıl var) düşüyordu. UpToDate konuları sürekli
güncellendiği için PDF'in kendi başlığındaki erişim tarihi eklendi
(erişim 9 Eylül 2026) — uydurma bir yayın yılı değil.

**Not:** `tiroid` klasöründeki 95 PDF'in dizini ve TEMD/Paratiroid metin
dökümleri bu oturumun scratchpad'inde; kalıcı değil.

## hipoparatiroidizm-quiz-1 — 15/15 doğrulandı (6 Ara 2026, `afd8bb5e`, CI 47641296255 success)

Kaynaklar: **TEMD Paratiroid Hastalıkları 2023** (ed. Bekir Çakır; Bölüm 3, 4,
20, 23, 24, 26, 28) + UpToDate *CaSR bozuklukları* (25 Haz 2024),
*Parathyroid hormone secretion and action* (25 Şub 2025), *Hungry bone
syndrome* (19 Oca 2024) — dördü de Drive/Güncel PDF.ler/İndirilenler.

### Künye sorunu
Setin 15 sorusunun TAMAMI Drive'da bulunmayan birincil literatüre
dayandırılmıştı: Nesbit NEJM 1996, Hannan Nat Rev Endocrinol 2018,
Bilezikian JBMR 2022, Brandi JCEM 2016, Husebye Endocr Rev 2019,
Rejnmark JCEM 2014, Witteveen Eur J Endocrinol 2013, Khan/Bilezikian
JBMR 2022 (Second International Workshop), Khan JBMR 2023 (PaTHway).
Üçü (**s9, s10, s14**) ayrıca `Konu anlatımı (MediSea premium)` diyordu —
site kendini kaynak gösteriyordu. Hepsi yukarıdaki dört kayda taşındı.

### Yeniden kurulan iki soru (doğru harf korundu)
| soru | harf | sebep |
|---|---|---|
| s5 | E | Doğru şık "asemptomatikse tedavi başlanmamalı" diyordu; kaynak **Ca <7,6 mg/dL ya da semptom** varsa tedavi öneriyor ve olgunun kalsiyumu **7,0** — ölçüt kayıtla çelişiyordu. Yeni şık kaynağın kendi hedefini veriyor (normalin hemen altı, en düşük etkin doz, 3–6 ayda idrar Ca). |
| s12 | B | "palopegteriparatid" ve "faz 3 PaTHway" Drive'da **hiç yok**. TEMD 2023 TransCon PTH (1-34) için "henüz araştırma aşamasında" diyor ve yalnızca **faz 2 PaTHForward**'ı aktarıyor. Soru, kılavuzun onaylı saydığı **rhPTH (1-84), FDA 2014, 25–100 mcg/gün** üzerine taşındı. |

### Kayıtla çelişen iddialar (düzeltildi)
| soru | sette yazılı | kayıt |
|---|---|---|
| s2 | İV Ca glukonat "100 mg elementer Ca, 10 dk" | **90 mg**, 10–20 dk, ardından 0,5–1 mg/kg/saat |
| s2, s10 | "kalıcılık için 12 ay beklenir (2022 kılavuz)" | TEMD: kalıcı hipoPT **cerrahiden 6 ay sonra** süren tablo; replasman **3–6 haftada** azaltılarak kesilir |
| s10 | erken postop PTH "<15 pg/mL eşiği (kılavuzlarda sıklıkla)" | Eşik kaynakta **yok**; "bazı merkezlerde erken PTH ile risk değerlendirilir", riskli hastada serum Ca'ya bakılmaksızın erken replasman |
| s11 | "PTH tedavisi gebelik ve emzirmede önerilmez" | PTH analogları gebelikte **Kategori C**, gebelik tanısıyla ilk trimestrde kesilmesi önerilir (HCT Kategori B) |
| s13 | yanlış şıkkın gerekçesi "alüminyum birikimi" | Alüminyum kaynaklarda **yalnızca** paratiroid bezinde metal birikimi yapan hipoPT nedeni olarak geçiyor. Şık, kaynakta gerçekten bulunan bir yanlışla değiştirildi (kalsiyumun aç karnına alınması — kılavuz öğünlerle alımın fosfat bağlayıcı etkisini söylüyor); doğru şıkka **fosfor >6,5 mg/dL'de fosfor bağlayıcı** önerisi eklendi |

### Kaynaksız çıkarılanlar
- **s3** "24 saatlik idrar Ca çok düşük — ayırt eden en kritik bulgu": hiçbir
  kaynakta yok. Olgudan ve şıktan çıkarıldı, yerine kaynakta geçen **ALP
  yüksekliği** kondu (risk göstergesi; TEMD ALP >500 IU/L). "Hipertiroidi/Paget
  zemin hazırlar" da çıkarıldı.
- **s4** "PTH analogları bu sorunları ÖNLER" ve "tiyazid PTH analogu kadar
  etkili değil": kılavuz tiyazidin hipoPT'deki klinik yararı için "yeterli
  kanıt bulunmamaktadır" diyor ve ikinci basamakta hasta seçiminde görüş
  birliği olmadığını yazıyor.
- **s6** APS-2'nin "otozomal dominant (CTLA-4, PTPN22)" oluşu ve kandidanın
  "sırayla ilk gelişmesi".
- **s7** "idrar Ca artışı OLMAKSIZIN serum Ca'yı korur" mutlak iddiası: TEMD
  sürekli infüzyonda idrar Ca'nın %50'den fazla düştüğünü ama **günlük çoklu
  dozda** Ca/sitrat oranının yükseldiğini ve renal komplikasyon açısından
  dikkat gerektiğini söylüyor.
- **s9** "PPI bağırsakta TRPM6/7 aracılı Mg emilimini azaltır" mekanizma atfı
  (iki bilgi kaynakta ayrı yerlerde, bağ kurulmuyor) ve "hipomagnezemi
  böbrekten K kaybını sürdürür".
- **s14** "klortalidon" ve NCC/bazolateral Na-Ca değişimi mekanizması.
- **s15** "Barakat sendromu", "GATA3 haployetmezliği", "otozomal dominant
  geçer", "birinci derece akrabalar taranmalıdır".

### Kaynak içi fark — tiyazid ve ADH (s5'e not olarak girdi)
Aynı kaynağın ADH1 bölümü semptomatik bireylere "tiyazid diüretikler,
kalsiyum ve aktif vitamin D desteği önerilebilir" derken, tedavi bölümü
"idrar kalsiyumunu azaltmak için tiyazidlerle kombinasyonu **hipokalemik
eğilimi kötüleştirir**" diyor. Tiyazid doğru şıkka konmadı; **Tercih sizin**
notu eklendi. s14'teki "ADH'de de tiyazid dikkatli izlemle kullanılır"
ifadesi bu yüzden kaldırıldı.

### Doğrulanan ve dokunulmayanlar
s1 (ADH tanısı mutasyon analiziyle; ADH2 hiperkalsiüri/hipomagnezemi
yokluğuyla ayrılır), s3 patofizyolojisi, s6 (AIRE, otozomal resesif,
triyadın ikisi tanı için yeterli; DiGeorge çocukluk hipoPT'sinin ~%60'ı),
s7 mekanizması (kemik rezorbsiyonu + cTAL/DCT'de Ca geri emilimi +
Npt2A/Npt2C fosfatüri + proksimal 1-alfa-hidroksilaz), s8 hedefleri
(düşük-normal 8–8,5 mg/dL, Ca×P <55, idrar Ca >300 eşiği, 250 mg'da
tiyazid), s14 (HCT 12,5–50 mg + sodyum kısıtlaması, hipopotasemi/
hipomagnezemi izlemi, amilorid; APS-1/Addison'da önerilmez),
s15 (genetik değerlendirme ölçütü "aile ve kişisel öyküsü uyumlu ise").

### Durum
Harf dağılımı **3-3-3-3-3** korundu. Kapılar: `soru-denetim` temiz,
`link-denetim` temiz, `premium-amiral-olcum --konu hipoparatiroidizm`
**0 kusur** (15/15 S1–S5). CRLF korundu (535 CR = 535 satır).

Bekleyen: **DeGroot baskı yılı** hâlâ kullanıcıdan istenecek.

## Romatoloji — romatoid artrit soru seti 1 (6 Ara 2026, `7f27a286`)

15/15 soru Drive kaynaklarıyla doğrulandı. Kaynaklar: Harrison 22. baskı
Bölüm 370 + 10 UpToDate konusu (künyeler kayıttan okundu, defter künyesine
güvenilmedi — s4'ün yazarı Matson SM değil **Lake FR** çıktı).

Kayıtta bulunamadığı için çıkarılanlar: Lhermitte fenomeni · fiberoptik
entübasyon · "metotreksat kalıcı bırakılır" · immünglobulin düzeyi ·
CD5/CD7 kaybı · "yalancı Felty" · JAK etiket kısıtlaması · ferritin
<100 ng/mL ve TSAT <%20 eşikleri · "RA kardiyovasküler riski ~2 kat artırır".

Sayı düzeltmeleri: metotreksat gebelik öncesi **3 ay → 1–3 ay** ·
hidroksiklorokin tavanına **400 mg/gün** eklendi · DAS28 düşük aktivite
**≤3,2 → 2,6–3,2** · anti-TNF öncesi koruyucu tedavi **"belirli bir süre"
→ en az 1 ay**.

**s12 yeniden kuruldu.** Setin plevral biyokimya profili (glukoz <30 mg/dL,
pH düşük, lenfosit ağırlıklı) Drive'daki hiçbir kayıtta geçmiyor; Harrison
efüzyonu "eksüdatif, monosit ve nötrofil sayısı artmış" diye tanımlıyor —
yani lenfosit ağırlığı kayıtla ÇELİŞİYORDU. Soru Harrison'ın yazdığı
bulgularla, doğru harf C korunarak yeniden yazıldı.

### Kullanıcıdan istenen kaynak
- **UpToDate — "Overview of pleuropulmonary diseases associated with
  rheumatoid arthritis"**. Drive'da yok. Gelirse s12'ye plevral sıvı
  biyokimyası (glukoz, pH, LDH) geri konabilir; şimdilik o eksen yok.

### Kaynak farkı notları (kullanıcı tercihi)
- **s7** (kaynak içi): UpToDate tüm hastalarda yıllık oküler tarama tercih
  ediyor, AAO düşük riskli hastada 5 yıla kadar erteleyebiliyor.
- **s12** (kaynaklar arası): Harrison "plörit en sık pulmoner bulgu",
  UpToDate İLH konusu "İLH romatoid akciğer hastalığının en sık bulgusu".
- **s15** (kaynaklar arası): UpToDate sıradaki basamakta üçlü konvansiyonel
  kombinasyon ile MTX+TNFi'yi eşdeğer sunuyor; "kötü prognostik etken varsa
  doğrudan biyolojik" kuralı o kesinlikte yok.

## Romatoloji — Behçet hastalığı soru seti 1 (6 Ara 2026, `dc4b4592`)

15/15 doğrulandı. **Setin künyelerinin çoğu Drive'da yok**: EULAR 2018
(Hatemi, Ann Rheum Dis), ISG 1990 (Lancet), Kirino Nat Genet 2013, RELIEF,
ITR-ICBD 2014 — hiçbiri klasörlerde bulunamadı. Doğrulama gerçekten elimizde
olan kayıtlarla yapıldı:

- Harrison 22, Bölüm 376 (Yusuf Yazici)
- Emmi G ve ark. Lancet 2024;403:1093–1108
- Smith EL & Yazici Y, UpToDate — Treatment of Behçet syndrome (9 Eki 2024)
- Guzelant-Ozkose G ve ark. Semin Arthritis Rheum 2025;73:152736
- Lavalle S ve ark. Medicina 2024;60:562

**Dört soru yeniden kuruldu** (doğru harf korunarak): s1 (×5,8 ve ERAP1
haplotip epistazisi kayıtta yok → "beş kattan fazla" + genetik riskin
%20'sinden azı) · s3 (femoral ven ≥0,5 mm eşiği kayıtta yok → duvar
inflamasyonu tromboze olmayan vende bile gösterilebilir) · s4 (eponim hiçbir
kayıtta geçmiyor → yüzeyel tromboflebit PAA dahil damar taraması başlatır,
PAA 5 yıllık mortalite %20–25) · s7 (IL-17 paradoksal alevlenme iddiası
kayıtta yok → GK+AZA yetersizse TNF-alfa inhibitörü).

**Kaydın kendi ifadesine indirilenler:** s6 siklosporin "kesinlikle
kontrendike" → "kaçınılmalıdır, daha fazla nörolojik tutulum epizoduyla
ilişkili bulunmuştur" · s5 antikoagülasyon (UpToDate olay gerçekleştiyse
standart antikoagülasyon verir; Harrison bunu düşük kanama riski VE PAA
yokluğu koşuluna bağlar — ikisi birlikte yazıldı) · s13 ICBD puanlaması ve
%97,6 duyarlılık Lancet 2024'ten birebir.

### Kullanıcıdan istenen kaynaklar
- **EULAR 2018 Behçet önerileri** (Hatemi G ve ark. Ann Rheum Dis 2018;77:808).
  Set bunu 8 soruda künye olarak gösteriyordu ama Drive'da yok. Gelirse
  s11/s12/s14/s15 doğrudan kılavuza dayandırılabilir.
- **ISG 1990 özgün makalesi** (Lancet 1990) ve **ICBD 2014** (JEADV 2014;28:338).
  Şu an ölçütler Harrison tablosu ve Lancet 2024 üzerinden veriliyor.

### Ölçüm notu
Bu turda "künye var ama kaynak yok" ayrı bir kusur sınıfı olarak çıktı:
RA setinde künyeler MediSea'ye kendine gönderme yapıyordu, Behçet setinde
ise **gerçek ama elimizde olmayan** makalelere. İkincisi daha tehlikeli,
çünkü künye doğru göründüğü için denetimden geçiyor.

## eriskin-still-hastaligi-quiz-1 (6 Ara 2026)

Dogrulanan kaynaklar (`G:\Drive'ım\Güncel PDF.ler\Erişkin Still h`, 14 PDF):
EULAR/PReS onerileri (Fautrel B ve ark., Ann Rheum Dis 2024;0:1-14) · kanit
makalesi (De Matteis A ve ark., Ann Rheum Dis 2024, doi:10.1136/ard-2024-225853) ·
UpToDate tani (Mandl LA, 2 Sub 2026) · UpToDate tedavi (Mandl & Nigrovic,
10 Mar 2026) · UpToDate sJIA (Kimura & Schulert, 2 Tem 2025) · ders kitabi
bolum 173 (Riera Alonso & Olive Marques, (c)2026) · bolum 240 (Kastner DL,
(c)2026) · IJMS 2022;23:12810.

Bu tur ilk kez, setin ONE SURDUGU kilavuzun kendisi Drive'da bulundu.

Kayitla DOGRULANANLAR (degistirilmedi): s1'in uc yuzde cifti — miyalji
AOSD 56 (41,71) / sJIA 16 (11,22), bogaz agrisi 57 (47,68) / 27 (16,40),
kilo kaybi 27 (21,33) / 14 (7,23), p<0,01 ve p<0,05 — kanit makalesinin
Sekil 1'i PNG olarak okunarak dogrulandi (duz metinde YOK, yalnizca sekilde).
Ayni sekilde SR1 n=1010 · ADA2 >25,7 U/L 91,0/95,0 · CD38high/HLA-DR+CD8+
>%12,05 100/85,2 · sTNFR-I/II >4,71 100/83,0 (tosilizumab altinda) ·
Yamaguchi olcutlerinin tamami · T2T ara hedefleri (7. gun, 4. hafta,
3. ay <0,1 mg/kg eriskinde, 6. ay steroidsiz) · bogaz agrisi %69 (341 olgu) ·
krikotiroid perikondriti · sulfasalazin toksisitesi · emapalumab.

CIKARILAN (kayitta YOK):
- Yamaguchi %96 duyarlilik / %92 ozgulluk ve Fautrel %98 ozgulluk (s2, s4).
  Kayit tam tersini soyluyor: yedi setin tamami "arastirma icin yararli,
  klinik tani icin gereken duyarlilik ve ozgullukten yoksun"; sayisal deger
  verilmiyor. Cok degiskenli puanlama icin verilen %96,2 / %98,6 de yok.
- Prokalsitonin ekseni (s3, s4) — hicbir kayitta gecmiyor, laboratuvar
  degeri olgu metninden de cikarildi.
- "Aldolaz yuksek, CK normal; aldolaz karaciger kokenli" (s3, s4).
  UpToDate'in kendi cumlesi: kas gucsuzlugu YOK ama "serum creatine kinase
  and aldolase concentrations can be slightly elevated" — iddia tersine.
- H-ferritin / NF-kB pozitif geri besleme (s3, s4) — kayitta yok.
- "FDA onayli TEK biyolojik ajan kanakinumab" (s3, s4) — hicbir Drive
  kaydinda gecmiyor; s3'un yanlislik ekseni kayitta dogrulanan iki
  onermeye tasindi, s4'un C secenegi bastan yazildi.
- Cift quotidian atesin "%20" sikligi ve Kala-azar/Kawasaki listesi (s3).
- Omuz/kalca tutulumu ve >2 yil steroid "kronik seyri ongorur" (s2).
  Kilavuz tam tersini yaziyor: "there is no clear predictor at disease
  onset to identify patients who will develop a chronic disease course".
- Anti-CCP %80-90 / RF %75-80 ve "RA'da glikozile ferritin %50-80" (s2).
- MAS mortalitesi "%10-20" -> kayit "approximately 10%" (s1, s4).
- Glikozile ferritin "%80-93 ozgulluk", S100 "%85-95 duyarlilik",
  IL-18/CXCL9 ">%90 duyarlilik ve ozgulluk" (s1) -> kaydin kendi
  sayilariyla degistirildi (≤%20: 79,5/66,4 · ≤%16: 88,5/63,2 ·
  5 kat ferritinle birlikte 43/93 · CXCL9 >203 ng/mL: 90,0/77,0).
- JAK inhibitorlerinde tofasitinib (s5) — kayitta yalnizca ruksolitinib
  ve barisitinib, o da "birkac olgu sunumu" duzeyinde.
- Strasbourg olcutlerinin madde madde dokumu (s11) — set Drive'da YOK;
  aciklama UpToDate'in ayirici tani kaydiyla sinirlandi, dogru harf korundu.

YUMUSATILANLAR: "interkarpal ankiloz patognomoniktir" -> kayit "ayirici
tani ozelligi olarak ONE SURULMUSTUR" ve "yalnizca azinlikta gorulur" (s2, s12).
Tadekinig alfa "kullanilir" -> "denenmistir" (Drive'da yalnizca kaynakca
basligi). Emapalumab icin "Avrupa'da henuz onayli degil" eklendi (s5, s15).

YENIDEN KURULANLAR:
- s14 (harf D korundu): dayandigi "kalici kasintili papul-plak + ust
  epidermiste diskeratotik keratinosit" bulgusu hicbir kayitta yok ve
  kaynagi site ic gondermesiydi. Yeni soru UpToDate "Rash" bolumunden
  birebir dogrulanan ozelliklere dayaniyor (gecicilik, kasintisizlik,
  Koebner, kemer hatti / meme alti basinc yerlesimi).
- s2'nin D secenegi 2023 EULAR/PReS'e gore yeniden yazildi: eski metin
  "NSAII ilk basamak, ikinci basamakta MTX" diyordu; kilavuz NSAII'yi
  yalnizca tani surecinde semptomatik tedaviyle sinirliyor ve RS7 ile
  IL-1/IL-6 inhibitorunu tani konur konmaz, hastalik siddetinden bagimsiz
  olarak oneriyor. Soru kendi one surdugu kilavuzla celisiyordu.

"TERCIH SIZIN" NOTU: seyir fenotiplerinin dagilimi (s2) — UpToDate
"yaklasik ucte biri" der ve bazi serilerde kronik artikuler kalibin daha
sik oldugunu ekler; EULAR/PReS meta-analizi monosiklik %28, polisiklik %41,
kronik %26, siniflanamayan %10 verir.

HARF DENGESI: A3 B3 C2 D3 E4 idi; s4'te yanlislik ekseni E'den C'ye
tasindi (yeni E, kilavuzun RS7'siyle dogrulanan bir onerme) -> 3-3-3-3-3.

CIKARILAN SITE IC GONDERMELERI: s12, s13, s14'teki "Konu anlatimi
(MediSea premium)" dizeleri; s1-s5'teki bos (undefined) kaynak alanlari.

KULLANICIDAN ISTENEN KAYNAKLAR:
- Strasbourg olcutleri (Simon A ve ark., Allergy 2013;68:562) — s11'in
  tam olcut dokumunu geri koymak icin.
- Fautrel B ve ark., Medicine (Baltimore) 2002;81:194 — Fautrel setinin
  kendi duyarlilik/ozgulluk degerleri icin.
- Still dokuntusunun atipik (kalici, kasintili) formunu ve histolojisini
  anlatan bir kaynak — s14'un onceki ekseni ancak boyle geri gelebilir.

KAPILAR: soru-denetim OK · link-denetim OK · premium-amiral-olcum
--konu eriskin-still-hastaligi S*0 = 0 · CRLF 520/520.

## adpkd-quiz-1 (6 Ara 2026)

Dogrulanan kaynaklar (`G:\Drive'ım\Güncel PDF.ler`, 19 ADPKD kaydi):
KDIGO 2025 ADPKD kilavuzu yurutucu ozeti (Torres VE ve ark., Kidney Int
2025;107:234-254) · UpToDate tani (Torres & Bennett, 31 Tem 2025) ·
UpToDate bobrek bulgulari (Chapman ve ark., 20 Agu 2025) · UpToDate
ekstrarenal (Bennett & Torres, 11 Haz 2025) · UpToDate tedavi (Chapman ve
ark., 22 Oca 2026) · Ren Fail 2025;47(1):2492374.

Setin kendi kunyeleri PRIMER MAKALELERI gosteriyordu (Cornec-Le Gall 2013,
Pei 2009, Irazabal 2015, TEMPO 3:4, REPRISE, DIPAK-1, ALADIN, HALT-PKD) —
bunlarin HICBIRI Drive'da ayri PDF olarak yok. Iddialar bu makaleleri
ozetleyen kayitlara (KDIGO 2025 ve UpToDate) baglandi; okudugum kayit ne
ise kunye o oldu.

KAYITLA DOGRULANANLAR (degistirilmedi): tolvaptan eGFR >=25 mL/dk/1,73 m2
esigi ve MIC'in birincil risk ongorme yontemi olmasi · LFT izlemi (ilk 18
ay aylik, sonra ilac kesilene kadar 3 ayda bir; ALT >3xULN en sik ilk 18
ayda, kesilince 1-4 ayda geriliyor) · REMS (ABD'de zorunlu egitim ve
sertifikasyon; EMA'da risk yonetim plani) · KB hedefi <=110/75 ev olcumu,
18-49 yas, KBH G1-G2, KB >130/85 · lipid cozunur antibiyotik tercihi ·
18FDG PET-BT algoritmasi ve drenaj olcutleri (48-72 saat, >8 cm karaciger
kisti) · Mayo 1C/1D/1E hizli progresyon, PROPKD 7-9 · karaciger kistleri
30 yasina kadar >%80 · CYP3A inhibitoru kontrendikasyonu · gebelikte
12-36. hafta dusuk doz aspirin, <=130/85 hedefi, 24. haftadan itibaren
sFlt-1/PlGF, aylik idrar tetkiki.

KAYIT BASKA SAYI VERIYORDU (duzeltildi):
- PKD1 "%78-85" / PKD2 "%10-15" -> KDIGO tablosu: PKD1 truncating ~%48,
  PKD1 nontruncating ~%19, PKD2 ~%15; ikisi birlikte tanili ailelerin
  >%90'i.
- SDBY "ortalama 55-58 yas" -> "50'li yaslarda" (PKD2 icin "70'li
  yaslarda"); KDIGO ayrica KBH G3 yasini veriyor (~40 ve ~55).
- Bobrek tasi "%20-30" -> UpToDate "up to 20 percent".
- Tas tipi "urik asit kalsiyum oksalatla birlikte en sik iki tip" ->
  UpToDate "MORE THAN ONE-HALF of stones are composed of uric acid, with
  most of the remainder calcium oxalate" — urik asit tek basina en sik.
- Pei-Ravine "15-39 yas" tek bandi -> kaydin tablosu iki ayri bant veriyor
  (15-29 ve 30-39, ikisi de toplam >=3 kist); 40-59 her bobrekte >=2;
  60+ her bobrekte >=4 dogrular, <=1 dislar. Tablo ayrica ailedeki gen
  tipine gore ayrismis ve PPV/duyarlilik veriyor (15-29 bandi: PPV %100,
  duyarlilik %94,3). 35 yasindaki hastada esik degismedigi icin dogru
  harf korundu.

CIKARILAN (kayitta YOK):
- "Ailede oyku varsa intrakraniyal anevrizma riski %25'e cikar" ve "genel
  ADPKD prevalansi %9-12". Kaydin verdigi tek olculmus deger: presemptomatik
  MRA'da 812 kisinin 75'inde (~%9) anevrizma, ortanca cap 4 mm (2-12),
  %88'i on dolasimda. Secenek ve aciklama tarama ENDIKASYONLARI uzerine
  yeniden kuruldu (UpToDate'in listesi) ve yontem KDIGO'dan birebir alindi:
  gadolinyum verilmeden time-of-flight MRA; BT anjiyografi alternatif;
  negatifte 5-10 yilda bir bireysellestirilmis yeniden tarama.
- Kistogenezde "B-Raf/ERK" basamagi. Kayit yalnizca "PKA aktivasyonu ile
  epitel hucre proliferasyonu" diyor.
- Tolvaptan endikasyonunda "siklikla <=55 yas" kosulu.
- Somatostatin analoglarinin ALADIN/DIPAK-1 atfi ve "agir PLD'de secilmis
  cerrahiyle birlikte" cercevesi. KDIGO'nun kendi cumlesi: "should not be
  prescribed for the SOLE PURPOSE of slowing eGFR decline, but their use
  can be considered in people with severe symptoms due to MASSIVELY
  ENLARGED KIDNEYS" — karaciger degil bobrek. Soru govdesindeki "ALADIN ve
  DIPAK 1 calismalarinin sonuclarina dayanarak" ifadesi de kilavuza cevrildi.
- s13'teki "Konu anlatiminda da..." ic gondermesi ve s15'in kaynagindaki
  "Konu anlatimi (MediSea premium)".

OLCUM NOTU — kendi kapimin yanlis pozitifi: oz denetimin yasakli dize
listesine "REMS" koymustum. Kapi s8 ve s9'u dusurdu; kayda bakinca REMS
hem KDIGO'da hem UpToDate'te acikca geciyordu (ABD'de zorunlu egitim ve
sertifikasyon programi). Dizeyi metinden degil listeden cikardim. Ders:
yasakli dize listesi de bir iddiadir, kayitla sinanmadan uygulanmaz.

HARF DENGESI: zaten 3-3-3-3-3 (A s5/s10/s12 · B s1/s6/s15 · C s2/s7/s11 ·
D s3/s8/s13 · E s4/s9/s14) — transpozisyon gerekmedi.

KULLANICIDAN ISTENEN KAYNAKLAR:
- Intrakraniyal anevrizma riskini aile oykusune gore katmanlayan calisma
  (klasik olarak Pirson/Chauveau serileri) — "%25" iddiasini geri koymak
  icin.
- TEMPO 3:4 (Torres VE ve ark., N Engl J Med 2012) ve REPRISE (N Engl J
  Med 2017) tam metinleri — tolvaptanin etki buyuklugunu sayiyla vermek
  icin.
- ALADIN ve DIPAK-1 tam metinleri — somatostatin analoglari sorusunu
  calisma duzeyinde kurmak icin.

KAPILAR: soru-denetim OK · link-denetim OK · premium-amiral-olcum
--konu adpkd S*0 = 0 · CRLF 533/533. CI yesil (df2ed7fb).

## IgA nefropatisi quiz-1 — 7 Aralık 2026 (commit c13fa648, CI 47871809629 yeşil)

**Kaynaklar (hepsi Drive'dan okundu):** UpToDate Clinical features and
diagnosis (Cheung & Barratt, 5 Oca 2024) · Pathogenesis (Cheung & Barratt,
5 Şub 2025) · Treatment and prognosis (Cattran, Appel, Coppo, 4 Mar 2026) ·
Front Immunol 2024;15:1436923 (Filippone) · Semin Nephrol 2025;44:151573
(Cheung & Barratt) · 44:151564 (Ghaddar).

**Kullanıcıdan istenecek kaynaklar** (bunlar gelirse soru daha iyi kurulur):

1. **UpToDate — "IgA nephropathy: Recurrence after transplantation".**
   Diğer üç konunun içinde yalnızca çapraz başlık olarak geçiyor, indirilmiş
   değil. s14 nakil sonrası rekürrens üzerineydi ve BÜTÜN sayıları
   (Berthoux RR 2.96, %50-60 histolojik rekürrens, TANGO kohortunda
   %7-10 greft kaybı, 0 HLA uyumsuzluğunda risk) kaynaksızdı; soru ikincil
   IgAN üzerine yeniden kuruldu. Bu konu gelirse nakil sorusu geri konabilir.
2. **Berthoux F ve ark.** — transplantasyon anında Gd-IgA1'e özgü IgG
   otoantikor düzeyi ve nüks riski (RR 2.96 iddiasının kaydı).
3. **TANGO kohortu** — rekürren IgAN'ye bağlı greft kaybı oranları.
4. **Haas M ve ark., J Am Soc Nephrol** (Oxford kresent çalışması) ve
   **Trimarchi H ve ark., Kidney Int 2017** (Oxford güncellemesi) — "T skoru
   en güçlü bağımsız belirleyicidir" ve "E1'in olumsuz etkisi
   immünsüpresyonla ortadan kalkar / C2 immünsüpresyondan bağımsızdır"
   iddialarının kaydı. İndirilmiş UpToDate konuları değişkenleri
   SIRALAMIYOR; yalnızca her birinin klinik verilerden bağımsız öngörü
   katkısı verdiğini söylüyor. Bu iki kaynak gelirse s3 ve s12 özgün
   biçimlerine dönebilir.
5. **Lafayette RA ve ark., J Am Soc Nephrol 2017;28:1306** (IgAN'de
   rituksimab RCT'si) — "proteinüri ve eGFR üzerinde hiçbir fayda
   sağlamadı" iddiasının kaydı. UpToDate yalnızca "etkinliğini destekleyen
   açık kanıt bulunmadığı için rutin kullanmıyoruz" diyor; iddia bu
   ifadeye çekildi.

**Kaynaklar arası fark (kullanıcı kararı bekliyor, s5'te "Tercih sizin"
notu olarak yazıldı):** RaDaR çalışması iki kayıtta farklı çerçeveleniyor.
Front Immunol 2024 "<0.88 g/g ~%30, <0.44 g/g ~%20" derken Semin Nephrol
2025 "<0.44 g/g %22 ve 0.44-0.88 g/g arası %31" diyor. Aynı çalışma, iki
farklı kesme biçimi; düşük banttaki oran %20 ↔ %22 arasında oynuyor.

**Kaynak içi doğrulanıp korunanlar** (kayıtla birebir): dört vuruş ve
Gd-IgA1'in mukozal kökeni · CFHR3/CFHR1 delesyonunun koruyuculuğu ·
C1GALT1 (ve IgAN'ye özgü olmadığı şerhi) · MEST-C'nin bütün tanımları
(T0 %0-25 / T1 %26-50 / T2 >%50; C1 en az bir glomerül, C2 ≥%25; fibröz
kresent sayılmaz; <8 glomerül belirsiz değerde) · sinfarenjitik hematüri ·
glomerüler C3 >%90 ve C1q'nun neredeyse her zaman yokluğu · NefIgArd
+5.05 mL/dk/1.73 m² · TESTING'in revize dozu 0.4 mg/kg (maks 32 mg) ve
ilk 3 ay profilaksi · STOP-IgAN'ın 10 yıllık sonucu · S1 + podosit
hipertrofisi/tip lezyonunun glukokortikoid yanıtı · IgAV nefritinin
histolojik özdeşliği · IgA-PGNMID'de monotipik birikim · ikincil IgAN'de
alkolik sirozun ilk sırada olması ve çölyakta üçte bire kadar birikim.

**Ölçüm notu — yasaklı dize listesi de bir İDDİADIR.** ADPKD turundaki
REMS dersi yine çıktı: ilk taslakta `%1-24`, `C5aR` ve `1 mg/kg/gün`
yasaklı listedeydi; üçü de YANLIŞ olarak etiketlenmiş çeldiricinin
kendisiydi, iddia değil. Listeden çıkarıldılar, metinden değil. İkinci
ders: tarama `dogrulama.yontem` alanını okumamalı — o alan bilerek
çıkarılan dizelerin adını anıyor ("sorudaki '1-3 hafta' kayıtta YOK"),
onu taramak kendi kaydını kusur saymak oluyor (ilk koşumda 12 kusurun
9'u buydu).

---

## Heparin ilişkili trombositopeni (HİT) quiz-1 — 7 Aralık 2026

Commit `a0cb8c5b` (yol sınırlı, 201 ekleme / 126 silme). Harf dağılımı
A3 B3 C3 D3 E3 korundu, hiçbir sorunun doğru harfi değişmedi.

**Okunan Drive kayıtları** (`G:\Drive'ım\Güncel PDF.ler\HİT`, 19 dosya; 10'u
çıkarıldı, ~700 KB düz metin):

1. Arachchillage DJ ve ark. *Diagnosis and management of heparin-induced
   thrombocytopenia: Third edition.* Br J Haematol 2024;204:459-475 (BSH)
2. Pishko AM & Crowther M, UpToDate — *Clinical presentation and diagnosis
   of HIT* (son güncelleme 29 Tem 2026; literatür taraması Ağu 2026)
3. Crowther M & Pishko AM, UpToDate — *Management of HIT* (9 Eyl 2026)
4. Ortel TL & Welsby IJ, UpToDate — *Management of HIT during cardiac or
   vascular surgery* (13 Eki 2025)
5. Scully M & Lester W. *Demystifying autoimmune HIT.* Hematology Am Soc
   Hematol Educ Program 2024:403-409
6. Warkentin TE. *Heparin-Induced Thrombocytopenia.* Bölüm 131, Hoffman
   *Hematology: Basic Principles and Practice*, 8. baskı, Elsevier 2023
7. Pou S & Reagan JL. ClinicalKey Clinical Overview (yayım 1 Oca 2026)
8. Smith SM & Reagan JL. Ferri's Clinical Advisor (ClinicalKey, 22 Eyl 2026)
9. Stojadinovic M ve ark. Eur J Clin Pharmacol 2025;81:1759-1772
   (fondaparinuks–hemodiyaliz sistematik derlemesi)
10. *Laboratory Control* (antikoagülan tedavi bölümü) — bu turda kullanılmadı

Künye durumu: setin 15 sorusunun tamamı okunan kayıtlara yeniden bağlandı.
Eski künyelerde Drive'da bulunmayan birincil literatür yoktu — set zaten
UpToDate/BSH'yi anıyordu — ama dokuz soruda `Konu anlatımı (MediSea premium)`
atfı vardı ve çıkarıldı.

### Kaynakla TERS çıkan iki iddia

| soru | setin dediği | kaydın dediği |
|---|---|---|
| s11 | bivalirudin baypasta "ACT hedefi >480 saniye" | UpToDate'in kendi bivalirudin tablosu: **"ACT değerleri KPB sırasında antikoagülasyon DERECESİNİ izlemek için kullanılmaz"**; ACT ile ilaç konsantrasyonu arasında doğrusal ilişki yok (ekarin pıhtılaşma zamanının tersine, o da nadiren bulunur); bazal ACT'nin iki katına çıkması yalnızca ilacın dolaşıma girdiğini gösterir; tablodaki dozlar **ampirik** |
| s5 | "diyaliz devresinin kendisi için heparin yerine sitrat kullanılır" | BSH: aktif HİT'te hemofiltrasyon gerekiyorsa **sitrat yerine** argatroban ya da danaparoid (2B); HİT öyküsü olanlarda argatroban/danaparoid/sitrat birlikte sunulur (1C) |

Bu, IgA turunda da görülen sınıfın tekrarı: **set kendi andığı kılavuzun
tersini söylüyor.** İkisinde de düzeltme kaydın cümlesiyle yapıldı.

### Kaydın kendi sayısına çekilenler

- **s5** argatroban yarı ömrü "40-50 dakika" → **24 dakika** (kararlı duruma
  1-3 saatte ulaşılır, kesildikten sonra aPTT iki saatte normale döner)
- **s3** PF4:heparin molar oranı "1:1-1:2" → **1:1** (PF4 tetramerleri /
  heparin molekülleri)
- **s2** ELISA duyarlılığı ">%98" → **%91 ile %97'nin üzeri**
- **s1** yüksek 4Ts bandı riski "%50-64" → UpToDate **~%50**; ~%64 ayrı bir
  şey: yüksek skorun fonksiyonel test pozitifliği için PPD'si (0,64) ve
  Ferri kaydındaki Textbook of Critical Care 8. baskı (2024) tablosunda aynı
  bandın PPD'si. İkisi de yazıldı + "Kaynaklar arası fark" notu
- **s1** "heparin kesilse bile yarısında yeni tromboz" → kaydın oranları
  **%45 ve %34**, olayların **%61 ve %40'ı** heparin kesildikten 24 saat sonra
- **s6** bivalirudin "karaciğer yetmezliğinde doz ayarı GEREKMEZ" → kayıt
  hepatik bozuklukta **0,14 mg/kg/saat** verir (standart ~0,15; aPTT bazalin
  1,5-2,5 katı); argatroban için tek sayı 0,5 yerine kaydın aralığı
  **0,5-1,2 µg/kg/dk** (bilirubin >1,5 mg/dL, birleşik hepatik/renal
  bozukluk, kalp yetmezliği, ağır anazarka, kardiyak cerrahi sonrası)
- **s12** "çakıştırmada >4,0 INR hedefi + 4-6 saat sonra doğrulama +
  kromojenik Faktör X" → kayıt **sayı vermez**: kurum kendi PT/INR
  reaktiflerine göre bir çakıştırma hedefi belirler, öyle ki argatroban
  kesildiğinde INR **2-3** olsun
- **s13** "anti-IIa kromojenik düzey" → kaydın sözcüğü **argatroban
  konsantrasyonu ölçümü**; hedefler **0,4-1,5 µg/mL** (İsviçre kılavuzu) ve
  **0,25-1,5 µg/mL** (Fransız kılavuzu; bazal aPTT uzamışsa aPTT ile izlem
  **güvenli değil**). 133 hastalık tek merkezli çalışma: kromojenik kolda
  doz gereksinimi **~%67** azaldı, tromboz artışı ve kanama farkı yok
- **s8/s9** IVIG "toplam 2 g/kg" → kaydın iki kipi: **1 g/kg × 2 gün** ya da
  **0,4 g/kg × 4-5 gün**; kayıt tedavi yanıtı birkaç gün sürdüğü için
  ikinciyi tercih edebileceğini söyler, kipleri karşılaştıran kanıt yok
- **s11** preop IVIG "1-2 g/kg" → kaydın verdiği **tek olgu bildirimi**
  (90 g/gün, iki gün); plazmaferez için tek seansta titrede **~%50-80**
  azalma (11 kardiyak cerrahi olgusu)
- **s10** antikorlar "50-100 gün" → **yaklaşık üç ay, 100 güne kadar**;
  klinik anlamlı antikorlar ~100 gün kalır, **daha uzun da sürebilir**

### Kaynakta BULUNMADIĞI için çıkarılanlar

- **s1** "tedavi edilmeyen HİT'te günlük yaklaşık %5-10 tromboz riski" —
  hiçbir kayıtta yok
- **s3** "SRA pozitiflik eşiği >%20" — kayıtlar eşiği **yüzdeyle değil
  heparin konsantrasyonu örüntüsüyle** tanımlıyor (0,1-0,3 U/mL'de güçlü
  aktivasyon, 0 ve 10-100 U/mL'de minimal). Kayıtlardaki **tek** yüzdelik
  eşik olan **>%80 tepe salınımı** klasik HİT pozitifliği değil, Warkentin'in
  **spontan HİT** ölçütlerinden biri — @E bunu öğretecek şekilde yazıldı
- **s4** "Protein C yarı ömrü yaklaşık 6 saat" (kayıt sayı vermez, yalnızca
  faktör II ve X'e göre "kısa" der) ve "INR >4,0-5,0 Protein C çöküşünü
  yansıtır" (kayıtta böyle bir eşik yok)
- **s5/s6** bivalirudin "%80 enzimatik / %20 renal" ve "plazma esterazları" —
  ikisi de hiçbir kayıtta yok; kayıtların verdiği mekanizma **proteolizdir**
  (Hoffman: proteolize uğradığı için durgun kanda pıhtı riski)
- **s9** "aşıdan 5-30 gün sonra" zaman penceresi ve VITT tanısı için "akım
  sitometrik P-selektin ekspresyon tayini" — BSH kaydı P-selektin akım
  sitometrisini **genel HİT fonksiyonel testi** olarak anlatır, VITT'e özgü
  değil. Kaydın kendi ifadesi: hızlı PF4/heparin testleri VITT'te sıklıkla
  negatiftir, **heparine bağlı olmayan** hızlı PF4 testleri yardım edebilir
- **s7** "trombopoietin reseptör agonistlerinin HİT'te yeri yoktur" — hiçbir
  Drive kaydı TPO reseptör agonistinden söz etmiyor; @D kaydın kendi olgusuna
  dayandırıldı (trombositopeni heparin kesildikten sonra **tipik olarak yedi
  gün içinde, sıklıkla daha erken** düzelir)
- **s15** danaparoidin "birincil seçenek" olduğu ve "heparinle ~%3 çapraz
  reaktivite" — BSH argatroban, danaparoid ve fondaparinuksu **sırasız**
  sayar (2C). Kaydın gerçek verileri: danaparoid 91 gebelikte güvenli
  görünüyor, plasenta bariyerini **geçmiyor** (n=6), anne sütünde yok (n=5);
  fondaparinuks in vivo **küçük bir ölçüde geçiyor** ama klinik önemi
  beklenmez (FondaPPP, 120 kadın); argatroban az sayıda olgu bildirimi, IV
  ve taburculuk öncesi köprülenmeli
- **s11** plazmaferezde "albümin değil taze donmuş plazma — donör poliklonal
  IgG2'si FcγRIIa'yı kompetitif bloke eder" mekanizması

### Şıkkı yeniden yazılan sorular (doğru harf değişmedi)

s6/C · s9/B · s11/A · s12/C · s13/B · s15/E — altısında da gerekçe aynı:
şıkkın metni kaydın vermediği bir sayı ya da mekanizma iddia ediyordu.

**s6 en çok değişen soru.** UpToDate yönetim konusu belirgin hepatik
bozuklukta (böbrek işlevi normalken) **danaparoid (varsa), fondaparinuks
veya bivalirudini** terapötik dozda önerir ve **"argatroban başka seçenek
yoksa kaçınılmalıdır"** der. Eski şık C bivalirudini "doz ayarı gerekmez"
diye öne çıkarıyordu; kayıt hepatik doz verdiği için bu tutmuyordu. @B de
yeniden yazıldı: fondaparinuks karaciğer bozukluğunda **doz ayarı
gerektirmez ve kaydın listesinde yer alır** — yanlışlığı "en güvenli ajan"
superlatifinde ve uzun yarı ömür / antidotsuzluk kısıtında.

### Kaynaklar arası fark notları (kullanıcı kararı bekliyor)

1. **s1** — yüksek 4Ts bandı (6-8 puan): UpToDate "HİT riski yaklaşık %50"
   der; Textbook of Critical Care 8. baskı (2024) tablosu aynı bandın
   **pozitif prediktif değerini ~%64** verir (orta bant ~%14).
2. **s5** — fondaparinuks ve ağır böbrek yetmezliği: UpToDate tablosu
   "CrCl <30 mL/dk ise **kullanılmamalı**" der; Eur J Clin Pharmacol 2025
   sistematik derlemesi **37 hemodiyaliz HİT olgusunu** toplar (en sık doz
   2,5 mg/gün, çoğunda trombosit toparlanması, kanama %10,8, tromboz %5,4,
   ölüm %16,2; sürekli olmayan diyaliz kiplerinde devre pıhtılaşması %18,9)
   ve onu "**birinci seçenek ajanlar bulunamadığında** potansiyel alternatif"
   sayar.

### Kaydın doğruladığı ve olduğu gibi kalanlar

4Ts tablosunun dört bileşeni ve puanları · bantlar (≤3 <%1, 4-5 ~%10, 6-8)
· NPD 0,998 (%95 GA 0,97-1,0) · OD bantlarının beşi de birebir · OD 0,40-1,99
"belirsiz" ve ≥2,00 (yüksek 4Ts'te ≥1,50) doğrulayıcı · tikagrelorun
fonksiyonel testi yalancı negatif gösterebilmesi · venöz uzuv gangreni
mekanizması ve **nabızların palpabl kalması** (Hoffman birebir) · K vitamini
5-10 mg IV, 30-60 dakikada · varfarinin yeniden başlatma kuralı (trombosit
>150.000, ≤5 mg, ≥5 gün çakıştırma) · trombosit transfüzyonu yasağı ve 6332
hastalık derlemenin sayıları (arteriyel tromboz %6,9'a karşı %3,1; düzeltilmiş
OR 3,4, %95 GA 1,2-9,5; venöz farksız) · "atese yakıt eklemek" · vena kava
filtresi yasağı ve gerekçesi · Tip I/Tip II karşılaştırma tablosunun tüm
sayıları · spontan HİT'in Warkentin beş ölçütü · aHIT alt tipleri · VITT'te
hızlı kemilüminesans testinin ilk kohortların **tamamında** negatif olması ·
subakut HİT A/B ve remote evre tanımları · bivalirudin KPB dozları
(1 mg/kg + 2,5 mg/kg/saat + prime'a 50 mg; pompa dışı 0,75 ve 1,75) ·
epoprostenol seçeneği · aPTT karıştırıcıları (DİK, varfarin, karaciğer
hastalığı, antifosfolipid sendromu, lupus antikoagülanı, yüksek Faktör VIII).

### İstenirse (Drive'da bulunmayan, sorunun eski kurgusunu geri getirecek kayıtlar)

- **SRA'nın klasik HİT için yüzdelik pozitiflik eşiğini** veren bir birincil
  kayıt (ör. Warkentin TE & Greinacher A, *Heparin-Induced Thrombocytopenia*
  kitabının laboratuvar bölümü) — gelirse s3 ">%20" eşiğiyle yeniden
  yazılabilir.
- **Bivalirudinin eliminasyon yolu dağılımını** (enzimatik/renal yüzdeler)
  veren bir farmakoloji kaydı — gelirse s5/s6'daki "%80/%20" geri yazılabilir.
- **VITT'in aşı sonrası zaman penceresini** veren kayıt: UpToDate'in
  *Virus-induced immune thrombotic thrombocytopenia (VITT) and VITT-like
  disorders* konusu klasörde YOK, yalnızca çapraz atıf var — gelirse s9'a
  5-30 gün penceresi ve PF4 eklenmiş fonksiyonel testlerin ayrıntısı girer.
- **Danaparoidin heparinle çapraz reaktivite oranını** veren kayıt (Chong BH
  ve ark. serisi BSH kaynakçasında var, PDF değil) — gelirse s15'e ~%3
  rakamı girer.
- **Protein C yarı ömrünü** sayıyla veren kayıt — gelirse s4'e 6 saat girer.

### Ölçüm notu — bu turun iki dersi

1. **"Kılavuzu anan soru kılavuzun tersini söyleyebilir" iki kez daha
   ölçüldü** (s11 ACT, s5 sitrat). İkisinde de iddia makul geliyordu ve
   künye doğruydu; yanlış olan şey kaydın o konudaki cümlesiydi. Künyenin
   doğru olması iddianın doğrulanması DEĞİL.
2. **CI bu commit için koşum ÜRETMEDİ.** `a0cb8c5b` origin/main'de
   (`git rev-parse origin/main` doğrulandı) ama
   `gh api .../actions/runs?head_sha=a0cb8c5b…` → `total_count: 0`; push
   yinelendiğinde "Everything up-to-date". Paralel oturumun `d3d174a9`
   koşumu (Tur 158) yeşil tamamlandı, benimki hiç başlamadı. Yerine CI'ın
   **22 içerik kapısı** yerelde sürüldü, hepsi OK. `lint`/`typecheck`/`build`
   sürülmedi — premium quiz JSON'u bunların okuduğu bir girdi değil ve
   ebeveyn commit'in koşumu yeşildi. **Sonraki tur bunu bilsin: yeşil koşum
   göreceksin diye bekleme, koşumun VAR olduğunu doğrula.**

## KLL soru seti — 19 Ara 2026 (commit b9cfb7ba)

14 Drive kaydıyla doğrulandı (11 UpToDate konusu + ClinicalKey/Cecil/sitogenetik).

**Kullanıcıdan istenen kayıtlar (hiçbiri engelleyici değil):**
- Nowakowski GS ve ark., *Mayo Clin Proc* 2007;82:449 — "Using smudge cells on
  routine blood smears to predict clinical outcome in CLL". UpToDate yalnızca atıf
  listesinde anıyor, metin smudge oranı ile sonuç arasında bir YÖN bildirmiyor.
  Bu yayın gelirse s4'e yön eklenebilir.
- Oscier D ve ark., *Br J Haematol* 2016;174:767 — prolenfosit oranının klinik
  önemi (LRF CLL4). ">%10 daha agresif" bulgusunun kendi kaydı.
- MCL/KLL ayrımında siklin D1 pozitif KLL olgularının asıl kaynakları
  (Bosch 1994 *Blood* 84:2726; Mozos 2009 *Haematologica* 94:1555 — SOX11).
- Richter dönüşümü PET meta-analizi (UpToDate ref. 40) — SUVmax >5/>10 test
  ölçülerinin özgün yayını.

**Kullanıcı kararı bekleyen "Tercih sizin" maddeleri:**
- s5 — >%55 prolenfositli olgunun ADI: ICC "B-PLL", DSO 5. baskı "belirgin
  nükleollü splenik B-hücreli lenfoma/lösemi". Kaynağın kendi görüşü ICC yönünde.
- s14 — ibrutinib ilişkili AF'de iki yol: sınıf içi geçiş (akalabrutinib/
  zanubrutinib + DOAC) ya da siniftan çıkış (venetoklaks + obinutuzumab; kayıt
  bunu AF öyküsü/antikoagülan kullananlarda tercih edilebilir sayıyor).
- s15 — Richter sıklığı: dönüşüm konusu %2-9, komplikasyonlar konusu %1-10.

**Ölçüm notu:** Drive'daki `Güncel PDF.ler` klasörü 7-19 Aralık arasında yeniden
düzenlenmiş; konu klasörleri artık branş klasörlerinin altında
(`HematoDrive/KLL`, `GöğüsDrive/sarkoidoz`, `KardiyoDrive/aks` …). Eski düz
klasör adlarıyla arama boş döner.

---

## Sarkoidoz seti (23 Aralık 2026) — `gogus-hastaliklari/sarkoidoz-quiz-1.json`

Kaynak: `GöğüsDrive/sarkoidoz` (45 PDF). 15/15 soru doğrulandı, CI yeşil
(commit `f8265f62`).

**Kullanıcıdan istenecek birincil yayınlar** (iddia kayıtlarda geçiyor ama
yayının kendisi klasörde yok; künyeler, okunan kayıtların referans
listelerinden alındı):
- Adams JS ve ark., *J Clin Invest* 1985 — sarkoidozda makrofaj kaynaklı
  kalsitriol üretimi. **s7'nin eski hâli bunu kaynak gösteriyordu ve
  iddiası hiçbir kayıtta doğrulanamadı**; yayın gelirse interferon-gama ile
  1-alfa-hidroksilaz bağını soran soru geri konabilir.
- Inui N, Murayama A, Sasaki S, ve ark. *Am J Med* 2001;110:687 — alveolar
  makrofajlarda 25-hidroksivitamin D3 1-alfa-hidroksilaz gen ekspresyonu ile
  sarkoidoz aktivitesinin korelasyonu. Böbrek kaydının mekanizma referansı.
- Singer FR, Adams JS. *N Engl J Med* 1986;315:755 — sarkoidozda anormal
  kalsiyum homeostazı.
- Dhooria S, Sehgal IS, Agarwal R, ve ark. *Eur Respir J* 2023;62:2300198 —
  **SARCORT** çalışmasının kendisi. Sonuçları UpToDate kaydından okundu; asıl
  yayın gelirse yan etki karşılaştırması birinci elden teyit edilebilir.
- Kahlmann V, Janssen Bonás M, Moor CC, ve ark. *N Engl J Med* 2025;393:231 —
  **PREDMETH** çalışmasının kendisi. Metotreksat doz şeması kayıtlarda yok,
  bu yüzden setten çıkarıldı; yayın gelirse geri konabilir.
- Crouser ED, Maier LA, Wilson KC, ve ark. *Am J Respir Crit Care Med*
  2020;201:e26 — **ATS 2020** kılavuzunun tam metni. Tabloları ve bazı
  cümleleri UpToDate kayıtlarında yeniden basılmış hâlde okundu, kılavuzun
  kendisi klasörde yok.
- 2014 Heart Rhythm Society kardiyak sarkoidoz uzlaşı bildirisi (Birnie DH
  ve ark.) — UpToDate kaydı kendi yaklaşımının buna "benzer ama ondan
  farklı" olduğunu söylüyor; karşılaştırma için bildirinin kendisi gerekli.
- Chronic beryllium disease (berylliosis) — UpToDate konusu. s12'nin ayırıcı
  tanısı bu konuya atıf yapıyor ama konu klasörde yok; berilyum lenfosit
  proliferasyon testinin test ölçüleri oradan gelirdi.
- Hypercalcemia in granulomatous diseases — UpToDate konusu. s3 ve s6'nın
  tedavi tarafı (ketokonazol, glukokortikoid) bu konuya atıflı.

**Kullanıcı kararı bekleyen "Tercih sizin" maddesi yok** — bu sette kayıtlar
arası ya da kayıt içi çelişki çıkmadı. İki iddia kayıtla ÇELİŞTİĞİ için
(SARCORT yan etkisi, lupus pernioda infliksimab etkinliği) tartışmaya değil
düzeltmeye gitti; ayrıntısı commit mesajında.

**Ölçüm notu — alt dize tuzağı:** s12'nin meslek listesini ölçerken `dental`
ve `aerospace` taramada eşleşmiş göründü. Eşleşme sahteydi: `incidentally`
sözcüğünün içindeki `dental` alt dizesiydi. Kelime sınırı elle kurulunca
gerçek eşleşme sıfır çıktı. İngilizce kayıtlarda da alt dize tuzağı var;
Türkçeye özgü değil.

**Ölçüm notu — UpToDate PDF'leri homoglif kullanıyor:** `sarcoidosis`,
`ICD`, `syncope` gibi sözcüklerde Kiril ve Ermeni harfleri geçiyor
(`ѕаrϲοiԁοsiѕ`, `ІСD`, `syոϲope`). Düz `grep` bu sözcükleri bulamıyor.
Çare: metni ASCII'ye indirgeyen bir harita kurup öyle aramak
(`scratchpad/ara.py`). Bir tur `ICD therapy for primary prevention` araması
bu yüzden boş döndü.

## AKS soru seti (23 Aralık 2026) — commit `8d4b58b6`

Kaynak: `KardiyoDrive/aks`, 60 PDF. Set 15 soru, hepsi doğrulandı.

### Kullanıcıdan istenecek kayıtlar

1. **ESC 2023 AKS Kılavuzu — Supplementary data online, Bölüm 8.2.2.3
   ("Bleeding risk assessment").** s11'in açıklaması ARC-HBR'nin majör ve
   minör ölçütlerini tek tek sayıyordu (transfüzyon gerektiren yakın dönem
   kanama, Hb <11 g/dL, eGFR <30, yaş ≥75 minör). Kılavuzun ana PDF'i bu
   listeyi TAŞIMIYOR — kayıt ölçütleri açıkça kendi ek verisine bırakıyor.
   Liste çıkarıldı ve yerine kaydın "bir majör ya da iki minör" çerçevesi
   yazıldı. Ek veri getirilirse ölçütler kayda dayanarak geri konabilir.
2. **Bölüm 35'in kitap kimliği ve baskı yılı.** s14'ün anatomik gerekçesi
   ("posteromedial papiller kas, tekil kan desteği nedeniyle anterolateral
   kastan daha sık yırtılır") ve Tablo 35.10 bu bölümden geldi. PDF
   ClinicalKey üzerinden indirilmiş bir bölüm kopyası; kendi kitap başlığını
   ve baskısını BASMIYOR. Künye şimdilik "Bölüm 35 — ST-Elevation Myocardial
   Infarction: Management, Tablo 35.10 (Elsevier, 2026 telif)" olarak yazıldı.
   Kitabın adı ve baskı numarası teyit edilirse künye tamamlanır.
   (Bölüm numaralanması — 34: STEMI Pathophysiology, 35: STEMI Management,
   37: Stable Ischemic Heart Disease, 70: ACS Therapy — Braunwald's Heart
   Disease düzenine uyuyor ama kayıt bunu kendisi yazmıyor, o yüzden
   iddia edilmedi.)
3. **Adams JS, J Clin Invest 1985** (sarkoidoz turundan kalan istek, hâlâ
   geçerli) ve **DeGroot'un baskı yılı** (birkaç turdur bekliyor).

### "Tercih sizin" — kaynaklar arası fark (s2'ye not olarak eklendi)

Üçlü tedavinin (OAK + aspirin + P2Y12) süresi iki kılavuzda ayrışıyor:

| kayıt | varsayılan üçlü tedavi süresi |
|---|---|
| ACC/AHA 2025 | PCI sonrası **1-4 hafta** içinde aspirin kesilir |
| ESC 2023 (Şekil 12) | **1 haftaya kadar** (Sınıf I); 1 aya uzatma Sınıf IIa |

Sonrası iki kayıtta da aynı: 12 aya kadar NOAK + tek antiplatelet, 12 aydan
sonra NOAK monoterapisi. Metne dokunulmadı, not eklendi.

### Ölçüm notları

- **UpToDate PDF'lerinde homoglif tuzağı.** Sözcük İÇİNDE Kiril/Ermeni/Yunan
  harfleri geçiyor (`syոϲope`, `НԼΑ`, `ІСD`, `pregոaոϲy`, `Hepariո`). Düz
  `grep` sessizce boş dönüyor — "kayıtta yok" sanılır. Arama, homoglifleri
  ASCII'ye indiren bir betikle yapıldı
  (`.../scratchpad/ara.py`, sarkoidoz turunda yazıldı).
- **Türkçe Drive yolları Python'a bozuk geliyor** — 60 PDF önce bash ile
  scratchpad'e `a1…a60` adlarıyla kopyalandı. Hangi dosyanın hangi kayıt
  olduğunu bulmak için her PDF'in ilk sayfası çıkarılıp haritalandı
  (`akspdf/HARITA.txt`); bu adım olmadan 47 kayıt isimsiz kalıyordu ve
  s12/s13/s14'ü çözen üç kayıt (AHA 2026 premenopozal bildirisi, Bölüm 35,
  Beşinci Evrensel Tanım) bulunamazdı.
- **"Kaynaklar arası fark" notu da bir iddiadır.** s3'te hazır bir not vardı:
  "19 gün 2025 kılavuzundan, ESC 45 gün diyor, tercih sizin." Not iki kılavuzu
  da yanlış aktarıyordu — ACC/AHA 2025 de 45 gün diyor ve hiçbir kayıtta
  "19 gün" geçmiyor. Var olan bir "Tercih sizin" notu, farkın gerçekten var
  olduğunu kanıtlamıyor; iki tarafı da kayıttan okumak gerekiyor.
- **Beşinci Evrensel Tanım (2026) sınıflamayı değiştiriyor.** Tip 1/2/4a/4b/5
  numaralandırması yerine **birincil · ikincil · işleme bağlı** miyokart
  enfarktüsü geçiyor (Kutu 3, 4, 5 ve ICD-11 kodları). Bu set için tanı
  ölçütü düzeyinde bir çelişki doğurmadı (s5 @E zaten Kutu 3 ile doğrulandı),
  ama **"Tip 4a periprosedürel MI" gibi eski adlandırmayı kullanan başka
  premium sorular varsa gözden geçirilmeli.** s5 @D'de "Tip 4a" ifadesi
  duruyor — bu set için değiştirilmedi, çünkü soru 2018 terminolojisiyle
  yazılmış ve tek başına yanlış değil; terminoloji kararı kullanıcınındır.

### 23 Aralık "kök kaynak" kuralıyla gerilim (karar bekliyor)

Kitapta ve sitenin konu sayfalarında artık PDF değil, **PDF'in atıf verdiği
asıl yayın** listeleniyor. Premium soru setlerinin `kaynak` ve
`dogrulama.kaynak` alanlarında bu kural HENÜZ UYGULANMIYOR: oraya okunan
kaydın kendisi yazılıyor (ESC 2023 kılavuzu, UpToDate konusu, Bölüm 35).
Bunun bir gerekçesi var — doğrulama kaydı "hangi belgeyi okudum" sorusunun
cevabıdır, "bilginin kökü nedir" sorusunun değil. Ama iki alan ayrışıyor.
Kullanıcı kararı bekliyor.

## DeGroot baskı yılı — KAPANDI (24 Aralık 2026, commit dd1ad8ed)

Kullanıcı bildirdi: **DeGroot's Endocrinology 8. baskı, 2023.** Birkaç turdur
bekleyen madde kapandı; bir daha sorulmasına gerek yok.

Ölçüm: depo bu kitabı iki kaynakça kaydında **2022** olarak taşıyordu
(hipofiz ailesi: Acromegaly / Cushing's Disease / Clinically Nonfunctioning
Sellar Masses; hipertiroidi ailesi: Graves' Disease / Graves' Orbitopathy).
Bu değer hiçbir kayıttan okunmamıştı — `kaynak-esleme/envanter.md` künyeyi
`[bulunamadı]` ile işaretliyordu ve önceki not "baskı yılı PDF'te YOK,
Crossref'te 7. baskı (2016) ama eldeki baskı o değil" diyordu. İkisi de
2023'e çevrildi, envanterdeki işaret `[kullanıcı bildirdi]` oldu (dayanak
kayıt değil, kullanıcının kendi kitabı — işaret bunu açıkça söylüyor).
ISBN 978-0-323-69412-4 ve yayımcı sayfası değişmedi.

Kapı: `kaynak-denetim` kusur yok · `--negatif` geçti · CI yeşil
(koşum 51557059666; dd1ad8ed'in kendi koşumu başka bir oturumun push'uyla
iptal olduğu için içerildiği doğrulanıp sonraki koşum izlendi).

## Antikoagülasyon soru seti (24 Aralık 2026) — commit c7c91199

Kaynak: `HematoDrive/antikoagülanze`, 40 PDF. 15/15 soru doğrulandı, harf dizisi
değişmedi (CBBBCDAECBDEACB; A2 B5 C4 D2 E2). CI yeşil (koşum 51581708069;
kendi koşumu başka oturumların push'uyla **dört kez üst üste** iptal oldu —
içerildiği `git merge-base --is-ancestor` ile doğrulanıp sonraki koşum izlendi).

### Kullanıcıdan istenecek kayıtlar (bu set için)

1. **API-CAT çalışmasının kendisi (NEJM 2025)** — s7 tümüyle buna dayanıyor.
   Klasörde yok; sayılar iki ikincil kayıttan (ClinicalKey ve ESPEN) alındı.
   Birincil yayın gelirse künye ona çevrilebilir.
2. **TRAPS (Pengo V ve ark., Blood 2018)** ve **RAPS** çalışmalarının kendisi —
   s9'un dayanağı şu an ClinicalKey'in bu iki çalışmayı özetleyen bölümü.
3. **2019 tarihli erişkin antifosfolipid sendromu önerileri** — s9'daki hedef INR
   (2,0-3,0 / 3,0-4,0) ve "INR 2,0-3,0 + düşük doz aspirin" seçenekleri bu
   belgeye dayanıyordu; **kırk kaydın hiçbirinde yok**, o yüzden çıkarıldı.
   Belge gelirse hedef INR seçenekleri geri yazılabilir.
4. **UpToDate, "Management of warfarin-associated bleeding or supratherapeutic
   INR"** — s13 bu konuya künye veriyordu; klasörde yok. Doğrulama kitap
   bölümünden (Bölüm 28, transfüzyon) ve perioperatif konusundan yapıldı.
5. **UpToDate, "Abnormal uterine bleeding in nonpregnant reproductive-age
   patients: Management"** — s3 doğrulandı ama k27 bu konuya yönlendiriyor.

### Tercih sizin

- **s9 hedef INR.** Kayıt (ClinicalKey) üçlü pozitif antifosfolipid sendromunda
  DOAC'ları önermiyor ama **hedef INR vermiyor**. Şık C'de "hedef INR 2.0-3.0"
  bırakıldı, parantez içindeki "daha yüksek hedef ya da aspirin eklenmesi"
  çıkarıldı. Yukarıdaki 3. maddedeki belge gelirse tam seçenek listesi yazılır.
- **s13 K vitamini süresi — kaynaklar arası fark.** Kitap bölümü intravenöz
  K vitamini için **pik etki 12-14 saat** diyor; perioperatif UpToDate konusu
  **"vitamin K effect takes 12 to 24 hours"** diyor. İkisi de metne yazıldı
  (biri pik, öteki etki süresi olarak); aralarında seçim yapılmadı.

### Ölçüm notları

- **"ara.py" çıktısı Python'un cp1254 stdout'unda çöküyor** (`●` gibi
  karakterde `UnicodeEncodeError`). Eşleşme 1'den sonra kesiliyor ve tarama
  sessizce eksik kalıyor. Çare: `export PYTHONIOENCODING=utf-8`. Bu tuzak
  bu turda bulundu.
- **"ESLESME YOK" satırı da bir satırdır.** `ara.py | grep -c .` ile sayım
  yapılırsa eşleşmeyen dosya "1" döner; kırk dosyanın kırkı da en az 1 verir ve
  tablo tümüyle yanıltır. Sayım yerine ilk satırın `ESLESME*` olup olmadığına
  bakılmalı.
- **Beş dosyalık örneklemden "hiçbir kayıtta yok" sonucu çıkarılamaz.** Bu turda
  "unresected" beş dosyada aranıp "yok" denildi; kırk dosyanın tamamında
  arandığında **k8'de vardı** ve s6'nın çekirdek gerekçesi oradaydı. Kapsamı say.
- **İngilizcede de alt dize tuzağı var.** `TTR` deseni `attributed` içinde
  eşleşiyor; 27 dosya "VAR" verdi, gerçek eşleşme altı dosyadaydı.
- **Künyedeki yüzdeyi kaydın hangi sonlanımına ait olduğunu görmeden alma.**
  k35'te API-CAT bloğunda "12,1 vs 15,6" önce nüks sanıldı; geniş pencereyle
  okununca **kanama** sonlanımı olduğu, nüksün "2,1 vs 2,5" olduğu görüldü.

### Bu sette düzeltilmeyen, kapsam dışı

- Set başlığı "Hematoloji ve İç Hastalıkları **Board** — …" diyor. Hafızadaki
  sınav kelimeleri kararı (27 Eyl) soru ve konu metnini kapsıyordu; set başlığı
  o turda elenmemiş. Kaynak doğrulama işi olmadığı için dokunulmadı — ayrı bir
  karar.

## FMF soru seti (24 Aralık 2026) — commit 07aca335

Kaynak: `NL/FMF`, 43 PDF. 15/15 soru doğrulandı, harf dizisi değişmedi
(BCDEABCDEADBEAC; A3 B3 C3 D3 E3). CI yeşil (koşum 51634915784). Kendi koşumumda
28 kapının hepsi geçti ama **Build iptal edildi** — başka oturumların push'u
yüzünden art arda **beşinci** iptal; içerildiği `git merge-base --is-ancestor`
ile doğrulanıp sonraki koşum izlendi.

### Kullanıcıdan istenecek kayıtlar (bu set için)

1. **EULAR 2016 FMF yönetim önerileri (Ozen S ve ark., Ann Rheum Dis 2016;75:644-51)**
   — setin on beş sorusunun yedisi bu belgeye künye veriyordu. Klasörde yok;
   doğrulama, önerileri madde madde aktaran bir derlemeden (Diagnostics 2025)
   yapıldı. Belgenin kendisi gelirse künyeler doğrudan ona bağlanabilir.
2. **Eurofever/PRINTO 2019 sınıflama ölçütleri (Gattorno M ve ark., Ann Rheum Dis 2019)**
   — s13'ün tamamı buna dayanıyor. Ölçüt tablosu iki kayıtta birebir aktarıldığı
   için doğrulanabildi, ama birincil yayın klasörde yok.
3. **Apostolidou E ve ark., Ann Rheum Dis 2016;75:269-77** (NET'lerin FMF'te
   IL-1β aracılı inflamasyonu düzenlemesi) — s4'ün mekanizması. Derleme bu
   çalışmaya atıf veriyor ve bulgusunu aktarıyor; yayının kendisi yok.
4. **CLUSTER çalışması (De Benedetti F ve ark., N Engl J Med 2018)** — s14'ün
   künyesi. Sayıları bir kayıttan (Clin Exp Rheumatol 2022) alındı.
5. **Reygaerts T ve ark., Rheumatology 2024;63:882** (E148Q'nun in cis etkisi)
   — s2'nin çekirdek iddiasının birincil dayanağı; Harrison bu yayına atıf
   veriyor, kendisi klasörde yok.
6. **İKİ KİTABIN KİMLİĞİ.** İki Elsevier bölümü ClinicalKey'den tek tek
   yazdırıldığı için PDF'te kitap adı geçmiyor; künyeye bölüm düzeyinde
   girildi. Kullanıcı söylerse tamamlanır:
   - "Monogenic autoinflammatory diseases", **Bölüm 174**, Kısım 15 "Other
     Systemic Illnesses", s. 1519-
   - Barron K, Kastner DL. "Periodic Fever Syndromes and Other Inherited
     Autoinflammatory Diseases", **Bölüm 39**, Kısım V, s. 525-
   - "The vasculopathic reaction pattern", **Bölüm 9**, s. 259-
   (ACS setindeki **Bölüm 35** sorusu da hâlâ açık.)

### Tercih sizin

- **s9 gebelikte kolşisin — kaynaklar arası fark.** Bir kayıt gebe kalma,
  gebelik ve laktasyonda kesilmemesini öneriyor ve amniyosentezi gereksiz
  buluyor; bir başkası "güvenli, hatta gebelik sonucunu iyileştirir" diyor;
  Harrison ise "genellikle sürdürülür" diyor ve **gebe kalma sırasında
  ebeveynlerden herhangi biri tarafından alındığında trizomi 21 riskinde küçük
  bir artış** bildiriyor. Metne üçü de yazıldı, aralarında seçim yapılmadı.
  Doğru şık her üç kayıtta da geçerli.
- **Tek mutasyon oranı:** iki kayıt ~%30, bir kayıt ~%25. Metinde %30 kaldı.
- **Direnç oranı:** iki kayıt %5-10, bir kayıt %5-15. Metinde %5-10 kaldı.
- **TRAPS'ta amiloidoz oranı:** bir kayıt %10, Harrison %15 diyor. Soru bu
  sayıyı vermediği için metne girmedi; ileride girerse fark not edilmeli.

### Ölçüm notları

- **PDF satır sonu tiresi birebir aramayı deliyor.** `approximately 25%` deseni
  "ESLESME YOK" döndü; metinde `approxi- mately 25%` yazıyordu. Bu tek seferlik
  değil, PDF'ten çıkarılan her metnin yapısal özelliği — çok sözcüklü deseni
  arayan her tarama ya kısa jetonla ya da tire+boşluğu tolere eden desenle
  sürülmeli. Antikoagülasyon turundaki "ESLESME YOK bir satırdır" tuzağının
  kardeşi.
- **`python -I` yalıtılmış kipte `PYTHONIOENCODING`'i YOK SAYAR.** Geçen tur
  bulunan cp1254 çökmesinin çaresi `-I` ile birlikte işe yaramıyor;
  `python -I -X utf8` gerekiyor. Çökme yalnızca eşleşme VARKEN olduğu için
  tarama sonuçlarını bozmadı, ama pasaj okumalarını tümüyle engelledi.
- **Kaydın hangi BÖLÜMÜNDE olduğuna bak.** "Amiloidozu olan hastada hedef SAA
  <10 mg/L" cümlesi bir kitap bölümünde **TRAPS** başlığı altındaydı; FMF hedefi
  diye alınsaydı yanlış kaynak gösterilmiş olurdu. FMF için aynı eşik başka bir
  kayıtta, kendi gerekçesiyle (%60 gerileme şansı) bulundu.
- **Künye gerçek olabilir ama İDDİA ters olabilir.** s3 "Booty et al. 2009"a
  künye veriyor ve "henüz tanımlanmamış ikinci mutasyon" açıklamasını sunuyordu;
  Booty tam da ikinci mutasyonu ARAYIP BULAMAYAN çalışmadır. Künyenin varlığı,
  iddianın o kayıttan çıktığı anlamına gelmiyor.
- **ClinicalKey tek sayfalık yazdırmalar.** Dört kayıt (k4, k13, k17, k35)
  yalnızca birinci sayfa olarak kaydedilmiş; k17 doğrudan "FMF klinik genel
  bakış" olmasına rağmen yalnızca tanım ve eşanlamlıları taşıyor. Dosya küçüklüğü
  ayıklama hatası değil, kaydın kendisinin eksikliği — sayfa sayısını doğrula.

### Bu sette düzeltilmeyen, kapsam dışı

- **Şık açıklamaları bu dosyada `DOGRU —` / `YANLIS —` diye, BÜYÜK HARF ve
  diakritiksiz yazılmış.** Doğrusu "Doğru" / "Yanlış"; antikoagülasyon seti
  zaten o biçimi kullanıyor. Yeniden yazdığım açıklamalarda dosyanın kendi
  düzenini korudum ki dosya içinde iki biçim olmasın. 75 dizeyi birden
  normalleştirmek kaynak doğrulama işi değil, ayrı bir yazım kararı — karar
  verilirse tek betikle yapılır.

---

## İnvaziv fungal enfeksiyonlar soru seti (25 Aralık 2026) — commit `6f41f5fa`

**Kaynak:** `Güncel PDF.ler/Enfeksiyon Hastalıkları/Mantar2` (41 PDF) +
`Mantar2/Mantar 3` (21) + `Enfeksiyon Hastalıkları/C.auris` (19) = **81 kayıt**,
hepsi pymupdf ile metne çevrildi ve 81 dosyada birden tarandı. Kayıtların
çoğunluğu UpToDate (erişim 23 Haziran 2026) ve ClinicalKey; C.auris klasöründe
2026 tarihli özgün derlemeler var (mBio, PLoS Pathog, Clin Microbiol Infect,
Antibodies, Infect Drug Resist, Front Cell Infect Microbiol).

### Ölçüm tablosu

| soru | verdikt |
|---|---|
| s1 C. auris adezinleri | içerik DOĞRU, ifade düzeltildi: "nötrofiller saldırmaktan kaçınır" → fagositoz/öldürülmeye direnç + azalmış toplanma; mekanizma mannozilasyon (PMR1/VAN1); nötrofil tüketimi fungal yükü ARTIRIYOR |
| s2 IFN-γ paradoksu | **birebir DOĞRULANDI** (üç bileşen de); APECED paraleli ve IL-17'den ayrıştırma deneyi eklendi |
| s3 BDG duyarlılığı | **SAYI ve MEKANİZMA yanlış.** "%51-63" kayıtta yok; kayıt tür tür: albicans %82,9 · N. glabratus ~%74 · krusei %76 · tropicalis ~%70 · **parapsilosis %61-63** · **auris %40-60**. Mekanizma TERS: parapsilosis DAHA AZ mannoprotein ifade ediyor, düşük duyarlılık salınım azlığından |
| s4 plazma cfDNA/mNGS | **İDDİA TERS.** Kayıt: küfte duyarlılık %51 (3 günde %61), hematolojide %44, özgüllük %95-96,6; "rutin testler negatifken rolü BELİRSİZ", "tek başına dışlayıcı değil". Tek desteklenen üstünlük: Aspergillus-dışı hastalık |
| s5 TR34/L98H | mekanizma DOĞRU; **kök hatalıydı** — "flukonazol dirençli A. fumigatus" (kayıt: "fluconazole lacks activity against molds") → "vorikonazol dirençli". "Global kriz" yerine ölçüm: Hollanda %25+ direnç, klon yıllık %7 (2012-2016) |
| s6 ibrexafungerp | **"farklı bağlanma yeri" YANLIŞ** — kayıt "only PARTIALLY overlaps"; FKS mutasyonları ibrexafungerp direnci de yapabilir. Pfaller: 36 FKS-mutant izolatın %75'i duyarlı; C. glabrata FKS2 Phe659del MİK50'yi >121 kat yükseltiyor |
| s7 Candida endokarditi | iskelet DOĞRU (L-AmB 3-5 ± 5-FC 25 mg/kg qid ya da kaspofungin 150 / mikafungin 150 / anidulafungin 200; protez kapakta ömür boyu supresyon). **Kaynak içi fark:** cerrahi "önerilir" ama ICE 70 vakada mortalite %38↔%34 fark yok. Flukonazol 400-800 mg ve "cerrahiden SONRA ≥6 hafta" eklendi |
| s8 Candida menenjiti | **DOZ YANLIŞ**: "3-5 mg/kg" endokardit dozu; SSS'te kayıt metni ve Tablo 1 **5 mg/kg**. Flukonazol basamak-inme 400-800 mg eklendi |
| s9 fusariosis | sporülasyon-kan kültürü bağı DOĞRULANDI (aerop şişede 1-4 gün). **TEDAVİ SIRASI TERS**: çok sayıda deri lezyonu/kritik hastada BAŞLANGIÇ = lipid AmB + IV vorikonazol KOMBİNASYONU; monoterapi diğer hastalarda. Doz 3-5 mg/kg (böbrek normal ya da SSS → 5) |
| s10 akciğer nakli | **SAYI YANLIŞ KAPSAMDA**: "%3-42" TÜM SOT'a ait, kayıt en yüksek sıklığı **akciğer VE karaciğer**te gösteriyor. Mekanizma kaydın üçlüsüyle değişti (bozuk silia · hava yolu iskemisi · alveoler makrofaj disfonksiyonu). **Profilaksi ajanı yanlıştı**: ABD merkezlerinin çoğu 6 ay-1 yıl **nebülize amfoterisin ± azol** |
| s11 kandidemi basamak-inme | DOĞRULANDI; "5-7 gün" → kayıt "beş gün sonra", göz muayenesi "7. gün dolayı" (ikinci kayıt "ilk hafta içinde" → kaynaklar arası fark), süre "en az 14 gün" |
| s12 izavukonazol + QTc | **birebir DOĞRULANDI**: "isavuconazole is preferred for patients with a prolonged QTc"; QT kısaltması "klinik önemi belirsiz", ailesel kısa QT'de kontrendike. SECURE künyesi kaydın kaynakçasından (Maertens, Lancet 2016;387:760-769) |
| s13 mukormikoz | **birebir DOĞRULANDI**: Tablo 118.2 "L-AmB 5-10 mg/kg/gün IV", ISA/PCZ alternatif, "cerrahi tedavinin ayrılmaz parçası, mortaliteyi azaltır", ECMM/MSG 2019 künyesi kayıttan |
| s14 kriptokok KİB | çekirdek DOĞRU (seri/günlük LP, %50 azaltma, dren/şant). **DÖRT iddia kayıtta YOK**: ≥25 ve <20 cmH₂O eşikleri · asetazolamidin zararlılığı (bir kayıt onu süregelen hipertansiyonda ANIYOR) · deksametazon-kötü sonuç · araknoid villus mekanizması ve "ART 4-6 hafta ertelenir" sayısı |
| s15 C. auris yönetimi | IPC bölümü Tablo 2'den **birebir DOĞRULANDI** (tek kişilik oda · temas önlemi · klor/H₂O₂ · "avoid quaternary ammonium"). Direnç klad bazlı: klad I/III %90-95+ azol, AmB %30-40, ekinokandin <%5 (CDC: 2021'de üçe katlandı). **"5 günden uzun kültür pozitifliği" eşiği hiçbir kayıtta yok** — 5 gün yalnız YENİDOĞAN Candida endokarditi risk etmeni |

**Doğru harf dizisi değişmedi:** ABDABABCDECEDEC. Kapılar temiz, CI koşumu
`51747024432`.

### Bu turda eklenen ölçüm tuzakları

- **Doğru sayı, yanlış kapsam.** `%3-42` aralığı gerçekti ama TÜM solid organ
  nakline aitti, akciğere özgü sanılmıştı. Bir sayıyı kayıtta bulmak yetmiyor;
  kaydın o sayıyı hangi POPÜLASYONA bağladığını da oku.
- **Aynı ilacın farklı endikasyonunda farklı doz.** L-AmB endokarditte
  3-5 mg/kg, SSS kandidiyazisinde 5 mg/kg. Soru doğru ilacı doğru dozla ama
  YANLIŞ ENDİKASYONUN dozuyla veriyordu.
- **Mekanizma ters olabilir, sonuç doğru kalabilir.** s3'te "negatif BDG
  kandidemiyi dışlamaz" doğruydu; gerekçesi (mannoprotein maskelemesi)
  C. parapsilosis için kaydın söylediğinin TAM TERSİYDİ. Doğru şıkkı
  işaretlemek, gerekçenin doğrulandığı anlamına gelmiyor.
- **"Daha üstün" iddiaları sayıyla sınanmalı.** s4 mNGS'i konvansiyonele üstün
  gösteriyordu; kayıt duyarlılığı %44-51 ölçüp rolünü "belirsiz" diyor. Yeni
  teknoloji anlatan sorularda duyarlılık/özgüllük sayısını MUTLAKA ara.
- **Soru kökündeki ilaç adı da bir iddiadır.** "Flukonazol dirençli
  A. fumigatus" — A. fumigatus flukonazole zaten doğal dirençli. Şıkları
  doğrularken kökteki farmakolojik varsayımı atlama.
- **`3.{0,3}(to|-|–).{0,3}42` gibi gevşek sayı desenleri işe yaramıyor:**
  81 dosyanın 23'ünde eşleşti, hepsi "3 to 4" gürültüsüydü. Sayı ararken
  birimiyle ya da çevresindeki sözcükle ara.
- **Betiğin yasaklı dize listesi, kendi yeni metnini de vurabilir.**
  `mannoprotein maskeleme` listeye konunca s3'ün DÜZELTİLMİŞ metni (kayıt bu
  terimi N. glabratus/C. auris için doğruluyor) kapıda düştü. Yasaklı dize
  TERİM değil, yanlış İDDİANIN kendisi olmalı.

### Bu setten kullanıcıdan istenecek kayıtlar

1. **Perfect JR ve ark., IDSA Kriptokok Hastalığı Kılavuzu, Clin Infect Dis
   2010;50:291-322** — s14'ün ≥25 cmH₂O eşiği ve <20 cmH₂O hedefi bu kılavuzdan
   geliyor olabilir; kayıt kümesinde yalnızca ikincil aktarımı var.
2. **DSÖ 2022 Kriptokok Hastalığı Kılavuzu** — aynı eşikler ve deksametazon
   önerisi için.
3. **Beardsley J ve ark., N Engl J Med 2016 (deksametazon çalışması)** — s14'ün
   "deksametazon kötü sonuçlarla ilişkili" iddiasının asıl kaynağı; hiçbir
   kayıtta yok, iddia çıkarıldı.
4. **Pappas PG ve ark., IDSA Kandidiyazis Kılavuzu 2016, Clin Infect Dis
   2016;62:e1** — tam metin; şu an yalnızca UpToDate ve ClinicalKey aktarımları
   üzerinden doğrulandı.
5. **Cornely OA ve ark., ECMM/MSG Küresel Mukormikoz Kılavuzu, Lancet Infect Dis
   2019;19:e405-e421** — tam metin (s13 künyesi kaydın kaynakçasından alındı).
6. **CDC Candida auris klinik ve enfeksiyon kontrol önerileri** — s15'in özgün
   künyesiydi; IPC önerileri okunan kayıtlardan doğrulandı ama CDC belgesinin
   kendisi kayıt kümesinde yok.
7. **Johnson CJ ve ark. (C. auris nötrofil kaçışı)** ve **mannozilasyon/PMR1-VAN1
   çalışması** — s1'in mekanizma ayrıntısı iki derlemeden ikincil olarak alındı.

### Bu sette düzeltilmeyen, kapsam dışı

- Şık açıklamaları bu dosyada da `DOGRU —` / `YANLIS —` biçiminde (büyük harf,
  diakritiksiz). FMF setindeki aynı madde gibi: dosyanın kendi düzeni korundu,
  normalleştirme ayrı bir yazım kararı.

---

## Çölyak hastalığı soru seti (25 Aralık 2026) — commit `d8ac7b8e`

**Kaynak:** `Güncel PDF.ler/GastroDrive/Celiac D` — **31 PDF**, hepsi pymupdf ile
metne çevrildi ve 31 dosyada birden tarandı. Çekirdek kayıtlar: ESsCD 2025
erişkin kılavuzunun iki bölümü (c1: Part 1 Diagnostic Approach, United European
Gastroenterol J 2025;13:1855-1886; c2: Part 2 Management, Follow-Up and Complex
Disease Courses, 2026), ACG 2023 güncellemesi (c30), ESPGHAN pozisyon
yazıları (c3, c8, c14) ve altı UpToDate konusu (c5, c6, c7, c13, c19, c20).

### Ölçüm tablosu

| soru | verdikt |
|---|---|
| s1 risk grubu taraması | **LİSTE FAZLA GENİŞTİ.** ESsCD Tablo 2 iki kategoriyi ayırıyor: "test edilmesi gerekenler" (Tip 1 DM, Hashimoto, Graves, Sjögren, otoimmün hepatit, PBK, selektif IgA eksikliği) ↔ asemptomatik "taranması gerekenler" (yalnız Down/Turner/Williams + **birinci** derece akrabalar). Kayıt ikinci derece akrabaların **daha az** risk taşıdığını yazıyor; juvenil idiopatik artrit tabloda yok. ACG 2023 "consider" diyor, mutlak dil yumuşatıldı |
| s2 IgA eksikliği | çekirdek DOĞRU; kaydın iki eki yazıldı: negatif IgG tanıyı DIŞLAMAZ (IgG anti-DGP duyarlılığı %74,4-86,0) · malabsorpsiyon bulgusunda IgG'den bağımsız biyopsi |
| s3 biyopsi protokolü | yamalı tutulum DOĞRU; **sayıda kaynaklar arası fark**: ESsCD 2025 distal duodenumdan ≥4 + bulbustan **iki**, ACG 2023 bulbustan "bir ya da iki". İfade korundu, fark notu eklendi. Ölçümler eklendi: <4 örnekte tanı %0,7↔%1,8 · yalnız %39'unda ≥4 örnek · atrofi %9-13 olguda yalnız bulbusta · hedefli bulbusla duyarlılık %96 |
| s4 HLA tiplemesi | ">%99 hastada izin verici genotip" DOĞRU; **"NPD %99" ve "toplumun %30-40'ı" kayıtta bu biçimde yok**. Kaydın kendi ölçümü yazıldı: taşıyıcıların ~%3'ü hastalanır, %97'si hastalanmaz. Toplum yaygınlığı ESsCD'nin kitlesel tarama ölçümüyle (4438 çocuğun %40,2'si) dayandırıldı |
| s5 ESPGHAN pediatrik | **birebir DOĞRULANDI**: >10 kat ULN + ayrı örnekte EMA-IgA; HLA zorunluluğu ve semptom şartı kaldırılmış. Ölçümler eklendi (%98+ uyum; duyarlılık %69,3 / özgüllük %96,8 / PPD %99,6; malabsorpsiyonla %100) ve kaydın iki çekincesi (EMA PPD'yi yükseltmiyor; biyopsi azami kesinlik) |
| s6 ESsCD erişkin biyopsisiz | **beş koşulun beşi de DOĞRULANDI** (≥10 kat, ikinci örnekte doğrulama, ikinci basamak, paylaşılan karar, kırmızı bayrak yok, **<45 yaş**). Yaş gerekçesi (694 hastalık izlem, kötü mukozal iyileşme, kanser riski) ve dengeleyici ölçüm (biyopsisiz tanıda daha seyrek diyetisyen izlemi, daha sık yakınma, daha fazla stres) eklendi |
| s7 Marsh-I | eşik DOĞRU; işaret kaydın yazımına çekildi (>25 → **≥25**). Kaydın "Marsh-I ÖZGÜL DEĞİLDİR" uyarısı eklendi: biyopsilerin %1,3-6'sı; nedenler çölyak dışı buğday hassasiyeti, buğday alerjisi, H. pylori, ilaç reaksiyonu |
| s8 DXA | **ZAMANLAMA YANLIŞ**: soru "diyetin 1. yılında" diyordu, ESsCD Bölüm 2 "**AFTER 1 year** on a GFD" diyor. Risk faktörü listesi kayıttan birebir; ek faktörü olmayanda rutin tarama zorunlu değil, 35-40 yaş üstünde düşünülebilir, FRAX. Pediatrik "rutin DXA yok" UpToDate tablosunda "PRN" ile doğrulandı |
| s9 RCD tanımı | 12 ay eşiği DOĞRU; tanım düzeltildi — kayıt yalnız seroloji negatifleşmesini değil **semptom ve atrofinin sürmesini/yinelemesini** esas alıyor. Histolojik iyileşme %50-83 (1-5 yıl), sıkı diyette %10-20 süregiden yakınma eklendi |
| s10 RCD-II | **İDDİA KAYITTA YOK, BİR KAYIT TERSİNİ YAPIYOR.** "Azatiyoprin lenfoma riskini artırabileceği için önerilmez" hiçbir kayıtta geçmiyor; UpToDate erişkin yönetimi tip 2 refrakter sprue'da **prednizolon + azatiyoprin/6-MP 2 mg/kg/gün** başlayıp idamede sürdürmeyi öneriyor. Soru kökündeki ön kabul kaldırıldı; E şıkkı ESsCD sırasına getirildi (önce EATL dışlama + komplike çölyak merkezi → hafif-ortada **açık kapsül budesonid** → seçilmiş hastada kladribin/fludarabin ± otolog nakil ya da JAK). Aberran IEL ≥%20 ve "EATL hastaların yarısına kadarında" DOĞRULANDI |
| s11 gluten yüklemesi | **sayılar birebir DOĞRULANDI** (≥3 g/gün, 6 hafta, önce HLA). Düzeltilen: kayıt tercih edilen **son noktanın duodenal histoloji** olduğunu söylüyor, C şıkkı serolojiyi öne koymuştu. tTG ≥10 kat ULN istisnası eklendi |
| s12 dapson · G6PD | **DOĞRULANDI ve güçlendirildi**: kayıt dapsonu G6PD eksikliğinde **KONTRENDİKE** sayıyor ("ağır seyredebilir"den daha güçlü). İzlem aralıkları ve agranülositozun 2-12. hafta penceresi eklendi |
| s13 yanıtsız çölyak | **birebir DOĞRULANDI** (önce özgün tanıyı doğrula + gluten maruziyetini değerlendir). ACG'nin gluten immünojenik peptid çekinceleri eklendi: idrar testi 25 mg'ı saptıyor (toksisite eşiğinin altında olabilir), süregiden yakınması olanlarda saptanabilir parçacık **daha seyrek** |
| s14 potansiyel çölyak | tanı DOĞRU, **iki koşulu eksikti**: kayıt pozitifliğin **sürekli** olduğunun gösterilmesini ve **HLA taşıyıcılığını** şart koşuyor; vakada tek ölçüm var, HLA bakılmamış. İzlem düzeltildi: klinik **ve endoskopik**; hastaların **üçte biri** ilerleyebilir ya da serokonversiyon gösterir |
| s15 RCD-I tedavisi | **birebir DOĞRULANDI** (açık kapsül budesonid birinci basamak; aberran eşik ≥%20). Eklendi: hiçbir RCD tedavisi kontrollü çalışmayla desteklenmiyor; tiyopürin eklenirse 2-3 yıllık kararlılıktan sonra bırakma yeniden değerlendirilmeli; hafif-orta RCD-II'de de budesonid |

**Doğru harf dizisi değişmedi:** BCDEBABCAECEADD. Kapılar temiz, CI koşumu
`51762643145`.

### Bu turda eklenen ölçüm tuzakları

- **Aynı dosyadaki iki soru birbiriyle çelişebilir.** s15 RCD-I'i doğru
  anlatırken (budesonid birinci basamak) s10 onu "azatiyoprinle tedavi edilen
  hastalık" diye tarif ediyordu. Bir seti doğrularken soruları tek tek değil,
  **aynı konuyu anlatan soruları yan yana** oku — "iki gerçeklik" sınıfı bir
  dosyanın içinde de kuruluyor.
- **Soru kökü de bir iddia taşır, hem de en kötüsünü.** s10'da "azatiyoprin
  neden önerilmez?" sorusunun kendisi desteksizdi; şıkları düzeltmek yetmezdi,
  kökteki ön kabulü kaldırmak gerekti. Kök düzeltilmeden şık düzeltilirse soru
  kendi içinde tutarsız kalır.
- **Kılavuz, bir öneriyi iki ayrı kategoriye bölmüş olabilir.** s1'de "test
  edilmeli" ile "asemptomatik taranmalı" ayrı listeler; soru ikisini tek liste
  yapınca ikinci derece akrabalar da tarama kapsamına girmiş görünüyordu.
  Tablodan iddia çıkarırken **hangi sütun/kategori altında olduğunu** da oku.
- **"1. yılında" ile "1. yılından sonra" farkı klinik bir farktır** ve iki
  kelimelik bir düzeltmeyle kapanır — ama ancak kaydın zaman belirtecine
  (`AFTER 1 year`) bakılırsa görülür.
- **Yasaklı dize listesi kendi yeni metnini ÖN EK olarak vurabilir.**
  `"diyetin 1. yılında"`, düzeltilmiş `"diyetin 1. yılından sonra"` ifadesinin
  önekidir; kapı düştü. Yasaklı dizeyi **tam iddia** olacak kadar uzat
  (`"diyetin 1. yılında DXA"`). Fungal turunda da aynı sınıf vurmuştu (terim
  yasaklamak) — bu tur **önek** biçimi çıktı.
- **Betik kapısı "hangi dizeyi" söylüyordu ama "hangi alanı" söylemiyordu.**
  Alan adını da basacak biçimde değiştirildi; teşhis bir turda bitti. Yeni
  düzeltme betiklerinde kapı **alan adıyla** rapor versin.
- **Yeni yazılan Türkçe metin diakritiksiz kalabilir.** Bu turda betiğin ilk
  sürümü imlâsız yazıldı ve dosya yazıldıktan sonra fark edildi (yedekten geri
  alındı, betik yeniden yazıldı). Betiğe bir **imlâ nöbetçisi** eklendi: metinde
  `kayit`, `kilavuz`, `tani`, `disla`, `olcut`, `yukleme` gibi ASCII
  yazımlar geçerse yazmadan düşüyor. Nöbetçiyi kurarken de dikkat: `biyopsiyle`
  zaten doğru Türkçe, listeye konunca yanlış pozitif verdi.

### Bu setten kullanıcıdan istenecek kayıtlar

1. **Husby S ve ark., ESPGHAN 2020 çölyak tanı kılavuzu, J Pediatr
   Gastroenterol Nutr 2020;70:141-156** — s5'in özgün künyesiydi; ölçütler
   UpToDate üzerinden doğrulandı ama kılavuzun kendisi kayıt kümesinde yok.
2. **Ludvigsson JF ve ark., Oslo tanımları, Gut 2013;62:43-52** — s14'ün
   sınıflama künyesi; potansiyel çölyak tanımı ESsCD 2025 üzerinden doğrulandı.
3. **Oberhuber G ve ark., Eur J Gastroenterol Hepatol 1999;11:1185-1194**
   (modifiye Marsh sınıflaması) — s7'nin künyesi; eşik ESsCD üzerinden
   doğrulandı, özgün yayın kümede yok.
4. **Malamut G, Cellier C. Refractory Celiac Disease. Gastroenterol Clin North
   Am 2019** — s9, s10 ve s15'in ortak künyesi; üçü de ESsCD 2025 Bölüm 2 ile
   doğrulandı ama bu derleme kümede yok.
5. **Al-Toma A ve ark., ESsCD 2019 kılavuzu, United European Gastroenterol J
   2019;7:583-613** — s14'ün künyesi; 2025 sürümü kümede var, 2019 yok.
6. **Selby PL ve ark., J Bone Miner Res 1999;14:652** — s8'in sekonder
   hiperparatiroidizm mekanizması bu çalışmaya dayanıyor, yalnızca UpToDate
   kaynakçasından biliniyor.

### Bu sette düzeltilmeyen, kapsam dışı

- Şık açıklamaları bu dosyada da `DOGRU —` / `YANLIS —` biçiminde (büyük harf,
  diakritiksiz). Fungal ve FMF setlerindeki aynı madde gibi: dosyanın kendi
  düzeni korundu, normalleştirme ayrı bir yazım kararı. **Üç sette üst üste
  çıktı** — tek betikle toptan düzeltilebilir, kullanıcı kararı bekliyor.
- s1-s10 arası soruların gövdesi kılavuz dilinden çok "ders anlatımı" tonunda
  (çok uzun, tek doğru şık belirgin biçimde daha uzun). Harf kilidi sorunu yok
  ama **şık uzunluğu kilidi** ölçülmedi; ayrı bir ölçüm işi.

---

## MEN1 sendromu soru seti — 25 Aralık 2026

**Dosya:** `web/content/premium/ydus/quizzes/endokrinoloji/men1-sendromu-quiz-1.json`
**Commit:** `5740febe` · **CI:** koşum 51765222219
**Kayıt kümesi:** Drive · Güncel PDF.ler · EndokrinDrive · MEN 1 — 25 PDF, hepsi çevrildi ve tarandı.

### Ölçüm tablosu

| eksen | değer |
|---|---|
| soru | 16 |
| doğrulanan, değiştirilmeyen iddia | s1'in 3 RR'si · s2'nin OR'u · s1'in 4 timektomi oranı · s6'nın 3 eşiği · s11'in PET başarımı · s14'ün fenokopi tanımı — **birebir** |
| düzeltilen soru | 14 (s1-s13, s15, s16; s14 yalnız kaynak künyesi) |
| künye hatası | 3 (iki yanlış dergi + bir adsız kohort) |
| kayıtta karşılığı olmayıp çıkarılan sayı | 6 (s4 %10-30 · s12 %20-70 ve iki eşik · s13'ün beş eşiği · s15 60 mg ve <5 mEq/saat · s5 30 yaş) |
| yapısal kusur | 3, hepsi s16'da (aciklama_kisa YOK → sayfada "undefined"; kaynak YOK; şık açıklamaları YOK) |
| harf dizisi | DDEACBEADCBEADBA — değişmedi |
| üç kapı | temiz (soru-denetim · link-denetim · amiral S1-S5 16/16) |

### Bu turda ölçülen yeni tuzaklar

1. **Yuvarlanmış künye, gerçek dergiyi gizliyor.** "English et al. **Surgery** 2025"
   ve "Toraih et al. **Surgery** 2025" — ikisi de *Surgery* dergisinde değil
   (Lancet Diabetes Endocrinol ve World J Surg Oncol). İki ayrı makalenin aynı
   yanlış dergiye yazılması, künyelerin kayıttan değil hatırlamadan kurulduğunun
   imzası. Aynı sette üçüncü bir biçim: "AFCE/GTE Cohort Study" — bu bir künye
   değil, bir kohortun lakabı; gerçek kayıt Santucci ve ark. Ann Surg
   2024;279:340-345. **Ders:** derginin adı tek başına doğrulanmalı; yazar + yıl
   doğruyken dergi yanlış olabiliyor.

2. **Birincil yayın kümede yokken sayı doğru olabilir.** Santucci 2024 PDF'i
   kümede yok; ama Gheorghe 2025 (J Clin Med) onun tablolarını aktarıyor ve
   %68.5 / %45 / OR 2.19 oradan birebir çıkıyor. Okunan kayıt Gheorghe'dir,
   künyeye o yazıldı ve Santucci parantez içinde adıyla anıldı. **Birincil
   kaydı istemeden sayıyı yazmak** ile **aktaran kaydı künyeye yazmak** aynı şey
   değil; ikincisi doğrulanabilir.

3. **Kayıt "olabilir" derken soru "neredeyse yalnız" diyor.** s7: kayıt sigarayı
   "risk faktörü olabilir" (*may be a risk factor*) diye bildiriyor, erkek
   baskınlığını ise ayrı ve ölçülmüş bir bulgu olarak veriyor. Soru ikisini
   birleştirip "neredeyse yalnız sigara içen erkeklerde görülür" demişti. **Bu,
   sayı hatası değil kesinlik hatası** — tarama deseniyle yakalanmaz, kaydı
   okuyunca görülür.

4. **"undefined" basan alan kapıdan geçiyor.** s16'nın `aciklama_kisa` alanı hiç
   yoktu; `soru-denetim` bunu kusur saymıyor, ama premium konu sayfası alanı
   basınca kullanıcı "undefined" görüyor. Kapıyı `premium-amiral-olcum`un S1/S3
   ölçütleri yakaladı (kaynak ve şık açıklamaları da yoktu) — **ama S1-S5
   ölçütleri arasında "aciklama_kisa var mı" yok.** Yeni bir ölçüt adayı.

5. **Nöbet, dosyanın kendi yazımını öğrenmeli.** Şık açıklamaları bu depoda
   diakritiksiz `DOGRU — ` / `YANLIS — ` ile başlıyor. Nöbeti `DOĞRU`/`YANLIŞ`
   bekleyecek şekilde yazınca 139 sahte kusur verdi. Ayrıca **olumsuz kök**
   sorularında (s3: "hangisi yanlıştır?") doğru şık `YANLIS`, diğerleri `DOGRU`
   etiketi taşıyor — etiketin doğruluğunu yeniden yargılamak yerine
   `premium-amiral-olcum.cjs`e bırakıp, nöbeti yalnızca **"benim düzeltmem
   etiketi ters çevirmedi mi"** sorusuna indirmek doğru çözüm oldu.
   (CLAUDE.md: *ölçütü yeniden yazma, uygulamanın kendisini sür*.)

6. **İmlâ nöbetinde "olum" yanlış pozitif verdi** — "olumsuz" zaten doğru Türkçe.
   Aynı sınıf "biyopsiyle" ile çölyak turunda da çıkmıştı: **nöbet sözcüğü bir
   doğru sözcüğün ön eki olmamalı.**

7. **Kabukta `git commit -- <yol> -m "..."` çalışmıyor** — `--`den sonrası yol
   sayılıyor, `-m` pathspec olarak reddediliyor. Doğrusu `-F <dosya>` ya da
   `-m` önce, `--` en sonda. Uzun Türkçe mesajı Write ile dosyaya yazıp `-F`
   vermek hem bu tuzağı hem kaçış tuzağını birden çözüyor.

### Kullanıcıdan istenecek kayıtlar (bu turda eklenenler)

- **Thakker RV ve ark. Clinical practice guidelines for multiple endocrine
  neoplasia type 1 (MEN1). J Clin Endocrinol Metab 2012;97:2990-3011.** Sette
  yedi soru bu kılavuzu kaynak gösteriyordu ama kılavuzun kendisi kümede YOK;
  içeriği yalnızca UpToDate konu metinleri üzerinden dolaylı okunabildi. Bu
  yüzden s5'in "30 yaş" eşiği ve s12'nin ">1 cm / >4 cm" eşikleri
  doğrulanamadı ve metinden çıkarıldı. PDF gelirse üçü de geri yazılabilir.
- **Endocrine Society 2009 erişkinde hipoglisemi kılavuzu (Cryer PE ve ark.
  J Clin Endocrinol Metab 2009;94:709-728)** — s13'ün sayısal tanı eşikleri
  (insülin ≥3 µU/mL, C-peptid ≥0.6 ng/mL, proinsülin ≥5 pmol/L, β-hidroksibütirat
  ≤2.7 mmol/L, glukagona ≥25 mg/dL yanıt) yalnızca burada. UpToDate'in
  *Insulinoma* konu metni bu eşikleri vermiyor, başka bir konuya yönlendiriyor
  (*Hypoglycemia in adults without diabetes mellitus: Determining the etiology*)
  — o konu metni de kümede yok. İkisinden biri yeterli.
- **Osilodrostat kısa ürün bilgisi ya da bir Cushing/hipofiz kılavuzu** — s16'nın
  açıklaması 11-deoksikortikosteron birikimine ve osilodrostatın QT uzatıcı
  etkisine dayanıyor; 25 kayıtlık kümede osilodrostat yalnız Grosu 2026'da geçiyor
  ve orada ne DOC ne hipokalemi ne QT var. Sorunun metninde eksik açıkça yazıldı.
  Sorudaki "TEMD Hipofiz 2022" atfı da kümede yok.
- **Santucci N ve ark. Ann Surg 2024;279:340-345** — sayıları Gheorghe 2025
  üzerinden doğrulandı; birincil yayın gelirse künye doğrudan ona bağlanır.

### Kapsam dışı bırakılanlar (karar kullanıcıda)

- **s16 markdown ile yazılmıştı** (`**kalın**`, `•` madde imleri), setteki diğer
  15 soru düz metin. Bu turda temizlendi; ama **başka setlerde de olabilir** —
  premium genelinde `aciklama_detay` içinde `**` araması yapılmadı. Tek satırlık
  bir tarama işi.
- **Dosya biçimi karışıktı:** `etiketler` dizilerinin bir kısmı tek satıra
  sığdırılmış, bir kısmı açılmıştı; round-trip tutmuyordu. Bu turda kanonik iki
  boşluklu JSON'a normalleştirildi (diff 226 ekleme / 69 silme; anlamsal fark 75
  alan). **Önceki üç sette biçim zaten kanonikti** — yani karışıklık bu dosyaya
  özgü, ama premium geneli ölçülmedi.
- **Soru gövdeleri çok uzun** (s1 bir paragraf laboratuvar + görüntüleme). Harf
  kilidi yok; şık uzunluğu kilidi yine ölçülmedi — çölyak turunda da açık kalmıştı.

---

## Bruselloz soru seti (enfeksiyon/bruselloz-quiz-1) — 25 Ara 2026

**Commit:** `fac44357` · 24 soru · 22 Drive kaydı (`Enfeksiyon Hastalıkları/Bruselloz`)
**Harf dizisi değişmedi:** `CADBEBDACEBEACDBDCEABDAC` · `dogrulama` 24/24
**Üç kapı:** soru-denetim temiz · link-denetim temiz · amiral `S.0` = 0

### Setin tamamını kapsayan yapısal kusur: atıf sitenin kendisiydi

24 sorunun **24'ü** `kaynak` alanında "MediSea Kanonik İçerik — …" yazıyordu ve
**~40 şık açıklaması** gerekçesini *"kanonik metin şöyle der"* diye kuruyordu.
Bu, önceki üç turdan (fungal, çölyak, MEN1) farklı bir ölçekte: orada tek tük
sayfa atfı vardı, burada setin tamamı kendi sitesine dayanıyordu.

**En ağır sonucu s12'de:** doğru şık tümüyle sitenin kendi dört maddelik
listesiyle tanımlanmıştı — *"bu, tanımlanan dört mekanizmadan biri DEĞİLDİR"*.
Soru tıbbi bilgiyle yanıtlanamıyor, yalnızca o listeyi ezberleyerek
yanıtlanabiliyordu. **Bu, YDUS'a hazırlanan birine öğretilecek bir şey değil.**
Gövde ve şıklar kayıtlara oturtuldu.

> **Sınıf (yeni):** *"doğru şık sitenin kendi listesiyle tanımlanıyor"* — bir
> soru "aşağıdakilerden hangisi … sayılanlar arasında YER ALMAZ?" diye
> soruyorsa, o sayım bir KAYNAKTA olmalı. Site kendi metnini ölçüt yaparsa
> soru, bilgiyi değil o sayfayı sınar. Sonraki setlerde "sayılanlar arasında /
> tanımlanan dört / belirtilen üç" kalıbını aramaya değer.

**İkinci kusur aynı soruda:** s12'de desteksiz İKİ şık vardı. Eski D şıkkı
sitopeniyi *"bakteriyel LPS benzeri yapıların hematopoetik kök hücreler
üzerinde doğrudan inhibitör etkisi"*ne bağlıyordu; Mandell Bölüm 231 ise
**"Brucella tanımlanmış herhangi bir endotoksine sahip değildir"** diyor. O şık
kayıtta belgelenen hemofagositozla değiştirildi — yoksa tek doğru yanıt
kalmıyordu.

### Ters çevrilmiş mekanizma: s7 eritritol

Doğru şık (D), gebelikteki riski *"plasentadaki eritritol bakteriyel tropizmi
artırır"* diye açıklıyordu. Mandell **tersini** söylüyor:

> "Eritritol bir plasenta karbonhidratıdır ve **hayvanlarda** brucellaların
> karbon kaynağı olarak hizmet eder. … Brucella enfeksiyonunun insan
> abortusundaki **daha az** rolünden sorumlu olduğu bilinen iki neden vardır:
> (1) **insan plasentası eritritolden fakirdir ya da eritritol içermez** ve
> (2) insan amniyon sıvısındaki anti-Brucella etkinliğinin koruyucu etkileri
> olabilir."

Yani eritritolün insan plasentasında **eksik** olması, hayvanlardaki toplu
abortus tablosunun insanda görülmemesinin gerekçesi. Risk artışı gerçek ama
mekanizma değil sayıyla verilmeli: *gebeyken enfekte olan kadınların üçte biri
ile yarısında, özellikle ilk iki trimesterde*. Dört şık açıklaması da bu ters
mekanizmadan besleniyordu (A, B, C, E) — hepsi düzeltildi.

### Sayısı doğru, sebebi/sınıfı yanlış olanlar

| soru | iddia | kayıt |
|---|---|---|
| s9 | "%18.2'ye karşı %6.7 **relaps** oranı" | başarısızlık **VE** relapsın BİRLEŞİK oranı (2012 meta-analizi, 9 çalışma, 930 hasta, OR 3.17 [2.05-4.91]); kayıt ayrıca doksisiklin-rifampisinin kolaylık/tolerabilite/maliyet nedeniyle sık tercih edildiğini söylüyor |
| s5 | "cerrahi mortaliteyi %33→%7 düşürür, **acil cerrahi gerektirir**" | %32.7→%6.7 **Keshtkar-Jahromi'nin** bulgusu; 207 olguluk derleme kendi verisinde cerrahi etkisini **gösteremedi** ve "cerrahi girişimin ne zaman düşünüleceği konusunda uzlaşı ya da kılavuz önerisi yok" |
| s5 | "vakaların **%84**'ünde mortalite nedeni" | endokardit bruselloz **mortalitesinin %80'ini** oluşturuyor (farklı ifade, farklı payda) |
| s17 | "akut fazda tutulum **%77.6-90**" | 22 kaydın hiçbirinde yok — **77.6 sayısı yalnızca bir olgu sunumunda hastanın CRP değeri** (77.6 mg/L) |
| s4 | "en sık **L4-L5**" | kayıt yalnızca "lomber vertebralar torasik ve servikalden daha sık" diyor, düzey vermiyor |
| s4 | osteoartiküler tutulum "**%10-85**" | fokal brusellozun en sık biçimi, **%70'e varan**; sakroiliak eklemler onun %80'i, spinal %54'ü |
| s3 | "kayıt ateşi **dalgalı** diye tanımlar" | kayıt paterni **DEĞİŞKEN** buluyor (sıçrayıcı/yineleyici/hafif/uzamış); "dalgalı ateş" hastalığın **eski adı** |
| s15 | "PAP **baskılanmış**" | TAT 35.4 ng/mL (normal 0-4, ~9 kat), PAP 2.951 µg/mL (normal 0-0.8, ~3-4 kat) — asimetri var ama **ikisi de yüksek** |
| s21 | eBCV belirteçleri "LAMP-1/EEA-1/**CD63**/Rab7" | belirteç paneli kayıtta yok; dahası **CD63 aynı kayıtta EGRESYON belirteci** — listede yanlış evredeydi |
| s16 | "**B. abortus** organize granülom yapar" | kayıt granülomu **B. melitensis VE B. abortus**'a atfediyor; fark büyüklükte (melitensis'te "çok küçük"). B. suis'e kronik apse eşlik ediyor ✓ |
| s13 | OİHA "**sıklıkla B. melitensis** ile ilişkili" | olgu kaydı OİHA ile tür ilişkilendirmiyor; yalnızca melitensis+abortus'un insanda en sık tür olduğunu söylüyor |
| s14 | "etoposide **hiç gerek duyulmaz**" | kaydın kendi literatür derlemesinde **deksametazon+etoposid** alan olgular var; mutlaklık yumuşatıldı, klinik çıkarım korundu |

### Birebir doğrulananlar (değiştirilmedi)

"Büyük taklitçi" nitelemesi · 550 hastalık Makedonya serisinin (Bosilkovski,
Croat Med J 2010;51:327) tüm sıklıkları: artralji %80, ateş %76, gece terlemesi
%72, halsizlik %68, hepatomegali %50, splenomegali %29, ALT %33, anemi %27,
göreli lenfositoz %24, trombositopeni %12, lökopeni %9, **lökositoz %8**,
pansitopeni <%1 · küf benzeri gece terlemesi kokusu · nörobruselloz BOS
(10-200 lökosit ağırlıklı mononükleer, protein 330±490 mg/dL, hipoglikoraji,
BOS adenozin deaminaz yardımcı test) ve 6.-8. sinir · SAT ≥1:160 ölçütü,
dört kat artış, kronik hastalıkta Brucellacapt/Coombs/2-ME/ELISA IgG ·
**RB51 profilaksisi doz doz**: doksisiklin 100 mg 2×1 + TMP-SMX 160/800 mg
2×1, üç hafta (standart: doksisiklin + rifampisin 600 mg 1×1) · relaps %5-15,
ilk altı ay (12 aya kadar), direnç kaynaklı relaps **nadir**, öngörenler ateş
≥38.3°C / semptom <10 gün / bazal kan kültürü pozitifliği · kar tanesi
kalsifikasyonu görseli (UpToDate Görsel 2, Ariza 2001) ve o olgunun serolojisi
**Rose Bengal negatif, aglütinasyon negatif, Coombs 1/80 → "tanılar gecikti"** ·
22 SBP olgusu: yaşlı sirotik erkek (ort. 55.2), kan kültürü %72.7 (p=0.016),
mortalite %13.6; PDrP kolunda mortalite %0, kateter çıkarma %36.4 ·
nadroparin kalsiyumla pro-trombotik DİK yönetimi, transfüzyonsuz düzelme,
ISTH 6 · LBPA/CD63 egresyonu + **gentamisin-Triton X-100 deneyi** · Warburg
benzeri değişim (M1 glikoliz+laktat, M2 yağ asidi oksidasyonu) · NyxA/NyxB
→ SENP3 → Bif (RPL5, NVL); NyxA aktarımı VirB bağımlı, NyxB değil.

### Kullanıcıdan istenecek üç kayıt

1. **Akut faz karaciğer tutulum oranı (%77.6-90) ve klinik hepatit (~%3)** —
   hangi yayın? Kayıt gelirse s17'ye künyesiyle geri konur.
2. **"Enzimler normalin 5 katını aşınca ilacı kes" eşiği** — s20'nin gövdesi bu
   eşiği kullanıyor; 22 bruselloz kaydının hiçbirinde yok, ilaca bağlı karaciğer
   hasarı literatüründen geliyor. Hangi kılavuz?
3. **BCV evre belirteçleri** (EEA-1, Rab7, Sec61B, kalneksin, kalretikulin, LC3,
   G1 arresti) — Curr Opin Microbiol 2024 derlemesi bunları vermiyor; asıl
   yayın(lar) gerekiyor.

### Yöntem notu — nöbetçi yine kendi metnimi yakaladı (4. kez)

`YASAK` listesine `"%77.6-90"` konunca, o sayının **kaldırıldığını anlatan**
kendi açıklamam da düştü. Kural bir kez daha doğrulandı: **yasaklanan şey terim
ya da sayı değil, TAM İDDİA olmalı** (`"%77.6-90 arasında"`, `"%77.6-90'a
kadar"`, `"(%77.6-90)"`).

Bu turda nöbetçi ayrıca **asıl işini gördü**: ilk koşumda 57 kusur bastı ve
bunların 40'ı benim hiç dokunmadığım şık açıklamalarındaki site atıflarıydı —
yani yalnızca "düzelttiğim soruları" denetleseydim setin yarısı kendi sitesine
atıf yapmaya devam edecekti. Onları okumak, yanlarına yapışmış **dört maddi
hatayı** (ateş paterni, %10-85, %84, LPS zinciri) da açığa çıkardı.

Dosya bu dosyada da geçerli olan kuralı bir kez daha doğruladı: **etiket yazımı
dosyadan okunur.** MEN1 dosyası `DOGRU —`/`YANLIS —` (ekssiz) kullanıyordu, bu
dosya `DOĞRU —`/`YANLIŞ —` kullanıyor. Nöbetçi iki yazımı birden tanıyacak
biçimde yazıldı; taban etiketi dosyanın kendisinden alınıyor.

---

## CRKP seti (enfeksiyon/crkp-karbapenem-direncli-klebsiella-quiz-1) — YARIM BIRAKILDI, 25 Ara 2026

**Durum:** doğrulama yarıda kaldı (kullanım sınırı). Dosyaya DOKUNULMADI,
commit yok. Kayıtlar hazır: `scratchpad/kpr/k1..k21.txt` (+ `HARITA.txt`,
tarayıcı `scratchpad/supk.sh`).

**Dosya özellikleri:** 15 soru · harf `ABCDEABCDEBDAEC` · `dogrulama` 0/15 ·
**CR 458 — dosya tümüyle CRLF, round-trip false.** Yazarken CRLF korunmalı,
yoksa 458 satır sonu birden değişir.

**Bu set bruselloz'dan FARKLI:** site atfı YOK, atıflar gerçek görünüyor
(Russo & Marr 2019, Bush & Bradford 2019, Tamma 2024 IDSA…). Ama künyelerin
çoğu **başlıksız** (yazar+dergi+yıl+parantez içinde konu) — osteoporoz
dersine göre bu, başlıkla tanımanın mümkün OLMADIĞI zor hâl. Üstelik atıf
verilen yayınların çoğu klasörde YOK (IDSA 2024, Russo & Marr vb.); klasörde
UpToDate CRE (k4) ve K. pneumoniae (k7) var ve bunlar IDSA'yı özetliyor.

**Doğrulananlar (k4 = UpToDate CRE, 2026):**
- **s12 (sistit):** "Fosfomisin monoterapisi YALNIZCA E. coli'nin yol açtığı
  basit sistitte kullanılmalı; E. coli dışı organizmalarda intrinsik direnç
  bulunabilir ve klinik başarısızlığa yol açar"; ABD ve Avrupa standartlarına
  göre fosfomisin duyarlılığı yalnız E. coli için raporlanabilir. → B şıkkının
  yanlışlığı kayıt temelli ✓. TMP-SMX duyarlı CRE izolatlarında kullanılacak
  ajanlar arasında ✓.
- **s13 (OXA-48):** "OXA-48 tipi karbapenemaz taşıyan izolatlar için tercih
  edilen antibiyotik **seftazidim-avibaktamdır**; sefiderokol kabul edilebilir
  alternatif." Ayrıca "OXA-48 tipi CRE izolatlarında meropenem-vaborbaktam ve
  imipenem-relebaktam direnci YÜKSEK oranda" (duyarlılık %45-50 ve %15-33) →
  B şıkkı kayıt temelli yanlış ✓. **Eklenecek:** ilk OXA-48 Türkiye'de bir
  K. pneumoniae izolatında tanımlandı ve en yüksek yaygınlık Türkiye ile
  Akdeniz ülkelerinde. Hematolojik malignitede 31 hastalık çalışmada CAZ-AVI
  kür %86, alternatif %35.
- **s9 (MBL):** "aztreonam-avibaktam YA DA seftazidim-avibaktam ARTI aztreonam
  kombinasyonu tercih edilir"; "seftazidim-avibaktam (monoterapi),
  meropenem-vaborbaktam ve imipenem-relebaktamın MBL üreten organizmalara
  etkisi YOKTUR" ✓. **Eklenecek güncelleme:** aztreonam-avibaktam FDA'dan
  2025'te onay aldı; 422 hastalık onay çalışmasında MBL'li Enterobacterales
  yalnız 6 hastada doğrulanmıştı (ikisi kür).
- **s10 (sefiderokol):** "siderofor sefalosporin, tüm majör karbapenemazlara
  etkili" ✓. **Eklenecek nüans:** kayıt onu "her şey başarısız olunca kurtarma"
  diye değil, MBL/OXA-48 için SAKLANMASI gereken ajan diye konumluyor.
- **s8 (polimiksin/tigesiklin):** polimiksinler için "gözlemsel veriler ve
  randomize çalışmalar karşılaştırma ajanlarına göre artmış MORTALİTE ve RENAL
  TOKSİSİTE gösteriyor"; uzmanlar duyarlılık sınır değerlerini kaldırdı;
  ABD'de hiçbir izolat kolistine "duyarlı" sayılmıyor ✓. (Şıktaki "sinir
  sistemi" toksisitesi bu kayıtta geçmiyor.)
- **s14 (kombinasyon):** KPC'de tercih edilen ajanlar CAZ-AVI ya da
  meropenem-vaborbaktam ✓; aminoglikozidler "mümkünse kaçınılır" ve "üriner
  dışı enfeksiyonlarda tek ajan olarak kullanılmamalı" → gentamisin eklemenin
  yanlışlığı destekli. Açık yeşil ışık cümlesi ("ikinci ajan ekleme") henüz
  bulunamadı.

**Doğrulanmayı BEKLEYENLER:** s1 (CR-hvKP, string testi, plazmit — k3/k8/k10/k15),
s2 (MBL çinko bağımlılığı — k4/k14), s3 (çift karbapenemaz — **k11 tam bu
konuda**), s4 (OmpK35/36 + AcrAB-TolC — k14), s5 (**"YBÜ bakteriyemilerinin
ÇOĞU bağırsak rezervuarından" — sayısal üstünlük iddiası, Gorrie 2017 klasörde
YOK, yumuşatılması gerekebilir**), s6 (Tek Sağlık — k5), s7 (CRISPR/LAMP
<1 saat yatak başı — k klasöründe karşılığı aranmadı), s11 (ampirik tedavi),
s15 (enfeksiyon kontrolü + dekolonizasyon ÖNERİLMEZ — ESCMID-EUCIC klasörde yok).

**Yöntem hatırlatması:** fix betiği `TABAN_ETIKET` etiket nöbeti + ALAN ALAN
yasak dize raporu + `IMLA_NOBETI` ile yazılmalı; yasak dize TAM İDDİA olmalı,
terim/sayı değil (bu turda 4. kez yakalandı). Bu dosya COMMIT EDİLMEZ.

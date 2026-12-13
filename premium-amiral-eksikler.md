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

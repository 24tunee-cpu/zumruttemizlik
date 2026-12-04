# Zümrüt Vadi Temizlik — GSC / Yerel SEO Raporu

**Mülk:** https://www.zumrutvaditemizlik.com  
**Kaynak:** `gsc/` dışa aktarımları + canlı ana sayfa kontrolü (2026-11-19)  
**Skill’ler:** `.agents/skills/seo-local`, `.agents/skills/seo-audit` (npx kurulumu `.cursor` değil `.agents` altına indi; içerik oradan okundu)  
**Anayasa üstünlüğü:** `AGENTS.md` — AggregateRating JSON-LD, sahte yorum, yeni ince şablon sayfa önerilmez.  
**Garanti yok:** Sıralama / trafik artışı vaadi yok; örneklem küçük, yorumlar temkinli.

---

## Özet

1. Performans penceresi (kök `Grafik.csv`): **2026-07-08 → 2026-11-17**; anlamlı trafik ~Temmuz ortasından itibaren. Toplam ~**239 tıklama / 11.460 gösterim** (grafik toplamı).
2. Türkiye ağırlıklı (236 tık / 11.154 gösterim); mobil tıklamada baskın, masaüstünde CTR biraz daha iyi ama ortalama pozisyon daha zayıf.
3. Ana sayfa tıklamada lider (67); blog gösterimde çok büyük (482 URL / ~6.675 gösterim) ama ticari dönüşüm sayfalarına göre dağınık ve konu dışı sorgu sızıntısı var.
4. Yerel para sorguları (Maslak/Zekeriyaköy/Sarıyer + şirket/firma) **gösterim alıyor, neredeyse tıklama yok**; pozisyonlar çoğunlukla 20+.
5. Fiyat blogları (öz. inşaat/ofis) pozisyon 6–8 bandında ama **CTR çok düşük** (<%1).
6. Dizin: `gsc 4` — dizine eklenen artıyor (~946) ama “dizine eklenmedi” de yüksek (~477); 404, robots, noindex, “tarandı ama dizinde değil” birikimi var.
7. Ana sayfada güven metinleri çelişiyor: Google **12 yorum** vs carousel **1+ yorum** / **12+ memnun müşteri**; hizmet görselleri Unsplash; 7/24 ve aynı gün iddiaları kapasite şartına bağlı.
8. Sorgular↔sayfa eşlemesi GSC’de yok → kannibalizasyon **çıkarım**; kesin eşleme için GSC’den sorgu+sayfa raporu gerekir.

---

## Veri envanteri (Adım 2)

### Ortak filtre (kök, gsc 2, gsc 3)
- `Filtreler.csv`: Arama türü = **Web (metin tabanlı)**; Tarih = **Son 16 ay**
- `Arama görünümü.csv` (yalnız kök): başlık satırı var, **veri satırı yok** (boş export)

### Kök `gsc/` (tam performans)

| Dosya | Satır (yaklaşık) | İçerik | Tarih aralığı / not |
|--------|------------------|--------|---------------------|
| `Filtreler.csv` | 3 | Filtre meta | Son 16 ay, Web |
| `Grafik.csv` | 134 | Günlük tıklama/gösterim/TO/pozisyon | **2026-07-08 → 2026-11-17** |
| `Sorgular.csv` | 511 (507 sorgu) | Sorgu + tık/gösterim/TO/pozisyon | Aynı filtre; **toplam satır tıklaması 17 / gösterim 3.806** → GSC anonimleştirme; cihaz toplamıyla örtüşmez |
| `Sayfa sayısı.csv` | 634 (633 sayfa) | URL + metrikler | Toplam ~241 tık / ~14.027 gösterim (sayfa raporu; cihazla yakın ama birebir değil) |
| `Cihazlar.csv` | 4 | Mobil / Masaüstü / Tablet | Mobil 152/7938; Masaüstü 86/3375; Tablet 1/147 |
| `Ülkeler.csv` | 55 | Ülke kırılımı | TR 236/11154 |
| `Arama görünümü.csv` | 1 | Boş | Veri yok |

### `gsc/gsc 2/` (yalnız gösterim)

| Dosya | Satır | İçerik | Not |
|--------|-------|--------|-----|
| `Filtreler.csv` | 3 | Aynı “Son 16 ay / Web” | |
| `Grafik.csv` | 134 | Yalnız **Gösterimler** | Kök grafik ile aynı gün aralığı; metrik daraltılmış |
| `Sayfa sayısı.csv` | 162 | URL + yalnız gösterim | 161 sayfa; kökün alt kümesi / farklı metrik görünümü |
| `Ülkeler.csv` | 10 | Ülke + gösterim | TR 874 gösterim (kökten çok düşük) |

**Çakışma:** Filtre metni kök ile aynı görünüyor ama hacim çok daha düşük → **export’ta Filtreler.csv’de yazılmayan ek bir kısıt** (veya yalnız belirli bir sekme) olabilir. Kesin sebep veri dosyasından okunamıyor.

### `gsc/gsc 3/`

| Dosya | Satır | İçerik | Not |
|--------|-------|--------|-----|
| `Filtreler.csv` | 3 | Aynı | |
| `Grafik.csv` | 134 | Yalnız gösterim | **gsc 2 ile birebir aynı** |
| `Sayfa sayısı.csv` | 162 | Yalnız gösterim | **gsc 2 ile birebir aynı** |
| `Ülkeler.csv` | 10 | Yalnız gösterim | **gsc 2 ile birebir aynı** |
| `Cihazlar.csv` | 4 | Cihaz + gösterim | Mobil 598 / Masaüstü 281 (tıklama yok) |

**Çakışma:** gsc 2 ≈ gsc 3 (tekrar export); gsc 3’e cihaz gösterim kırılımı eklenmiş.

### `gsc/gsc 4/` (dizin / kapsam)

| Dosya | Satır | İçerik | Not |
|--------|-------|--------|-----|
| `Meta Veri.csv` | 2 | Site haritası = “Bilinen tüm sayfalar” | |
| `Grafik.csv` | 89 | Dizine eklenmedi / Dizine eklenen / Gösterimler | **2026-08-21 → 2026-11-16**; son: ~477 eklenmedi / ~946 eklenen / 208 gösterim |
| `Önemli sorunlar.csv` | 9 | Sebep + sayfa sayısı | Aşağıda |
| `Kritik olmayan sorunlar.csv` | 1 | Boş başlık | Veri yok |

**Okunamayan / boş:** `Arama görünümü.csv` (kök), `Kritik olmayan sorunlar.csv` (gsc 4). Bozuk CSV yok; hepsi UTF-8 okundu.

---

## Bulgular

### 1) Gösterim alıp tıklanmayan / düşük CTR sorgular

**Kanıt:** `gsc/Sorgular.csv` (örnekler; gösterim≥30, CTR düşük veya 0).  
**Etki:** Orta–Yüksek (ticari sorgularda); Düşük (konu dışı gündem).  
**Önemli sınır:** Sorgu raporu toplam tıklamayı eksik gösterir; yine de göreli CTR karşılaştırması kullanılabilir.

| Sorgu | Gösterim | Tık | CTR | Poz. | Öneri (title/desc yönü) |
|--------|----------|-----|-----|------|-------------------------|
| inşaat temizliği fiyatları 2026 | 81 | 2 | 2,47% | 8,23 | Mevcut blog meta: “tahmini aralık + ücretsiz keşif + Sarıyer”; abartılı fiyat vaadi yok |
| kaba inşaat temizliği fiyatları 2026 | 72 | 1 | 1,39% | 9,67 | H1/title’a “kaba inşaat” niyeti; ilk 2 cümlede kapsam farkı |
| ofis temizlik ücreti | 44 | 0 | 0% | 7,16 | Ofis fiyat blog / `/hizmetler/ofis-temizligi` meta: m² + keşif netleştirme |
| villa temizlik fiyatları 2026 | 37 | 0 | 0% | 9,76 | Villa/Sarıyer vurgu; “kesin fiyat keşifte” |
| inşaat sonrası temizlik fiyatları 2026 | 33 | 0 | 0% | 9,18 | `/blog/insaat-sonrasi-temizlik-fiyatlari-2026` title/desc CTR testi |
| sarıyer cam temizliği | 69 | 0 | 0% | 12,71 | `/bolgeler/sariyer/cam-temizligi` title: semt+hizmet+keşif |
| maslak temizlik şirketi | 139 | 0 | 0% | 22,4 | `/bolgeler/sariyer/maslak` güçlendir (yeni sayfa yok) |
| zekeriyaköy temizlik şirketi | 116 | 0 | 0% | 39,6 | `/bolgeler/sariyer/zekeriyakoy` + ilgili hizmet iç link |

**Sayfa tarafı düşük CTR (iyi pozisyon):**  
`Sayfa sayısı.csv` — `/blog/insaat-sonrasi-temizlik-fiyatlari-2026` 1027 gösterim / 8 tık / CTR **0,78%** / poz **7,71**; ofis fiyat blogu 527 / 5 / **0,95%** / 6,85; `/hizmetler/ev-temizligi` 200 / 2 / **1,00%** / 7,22; `/iletisim` 411 / 2 / **0,49%** / 9,09.

**Konu dışı (CTR değil, marka kirlenmesi):** sinema bilet, kış lastiği, vergi randevu, doğalgaz, enflasyon — blog “gündem” içeriklerinden geliyor olabilir. **Etki:** Orta (crawl/gösterim israfı). Öneri: bu yazıları noindex veya güçlü şekilde temizlik hub’ına yönlendirip ticari iç link; yeni gündem üretme.

---

### 2) Ortalama pozisyon 8–20 “vurulabilir” sorgular

**Kanıt:** `Sorgular.csv`; eşik imps≥15, poz 8–20; konu dışı ayrıldı.  
**Etki:** Yüksek (ticari niyet) / Düşük (gündem).  
**Sayfa eşlemesi:** Dosyada sorgu→URL yok; aşağıdaki URL’ler **sayfa raporundan çıkarılan aday sahipler**.

| Sorgu | Poz | Imp | Aday sayfa (çıkarım) |
|--------|-----|-----|----------------------|
| inşaat temizliği fiyatları 2026 | 8,2 | 81 | `/blog/insaat-sonrasi-temizlik-fiyatlari-2026` |
| kaba inşaat temizliği fiyatları 2026 | 9,7 | 72 | aynı blog + `/hizmetler/insaat-sonrasi-temizlik` |
| sarıyer cam temizliği | 12,7 | 69 | `/bolgeler/sariyer/cam-temizligi` |
| bahçelievler cam temizliği | 17,4 | 48 | `/bolgeler/bahcelievler/cam-temizligi` |
| su baskını temizliği | 12,5 | 45 | sel/su hasarı blogu |
| ofis temizliği fiyatları | 14,1 | 38 | ofis fiyat blogu / ofis hizmet |
| villa temizlik fiyatları 2026 | 9,8 | 37 | ev temizliği / Sarıyer hub |
| gaziosmanpaşa cam temizliği | 12,8 | 35 | ilgili bolgeler URL |
| inşaat sonrası temizlik fiyatları 2026 | 9,2 | 33 | inşaat fiyat blogu |
| şişli cam temizliği | 12,7 | 32 | `/bolgeler/sisli/cam-temizligi` |
| pendik ev temizliği fiyatları | 12,0 | 29 | pendik ev pair / fiyat blog |
| beşiktaş ofis temizliği | 17,2 | 20 | `/bolgeler/besiktas/ofis-temizligi` |

**seo-audit / rankings-push uyarlaması (TR):** Önce title+meta A/B (tek değişiklik), sonra eksik bölüm + iç link; 3–4 hafta bekle. Yeni sayfa üretme.

---

### 3) Bölge + hizmet (Zekeriyaköy / Sarıyer / Maslak)

**Kanıt:** `Sorgular.csv` yerel filtre; `Sayfa sayısı.csv` `/bolgeler/...`.  
**Etki:** Yüksek (iş modeli SAB öncelik hattı).

| Sinyal | Veri |
|--------|------|
| maslak temizlik şirketi | 139 imp / 0 tık / poz 22,4 |
| zekeriyaköy temizlik şirketi | 116 / 0 / 39,6 |
| maslak temizlik firmaları | 82 / 0 / 52,2 |
| sarıyer cam temizliği | 69 / 0 / 12,7 |
| sarıyer koltuk yıkama | 57 / 0 / 43,8 |
| sarıyer temizlik şirketi | 41 / 1 / 31,7 |
| sarıyer temizlik | 37 / 1 / 7,1 |
| sarıyer ev temizliği | 20 / 0 / 27,1 |
| `/bolgeler/sariyer/maslak` | 274 imp / 1 tık / CTR 0,36% / poz 32 |
| `/bolgeler/sariyer` | 226 / 1 / 0,44% / 40,9 |
| `/bolgeler/sariyer/zekeriyakoy` | 151 / 3 / 1,99% / 14,1 |
| `/bolgeler/sariyer/cam-temizligi` | 67 / 0 / 0% / 9,6 |
| `/bolgeler/sariyer/ev-temizligi` | 41 / 0 / 0% / 35,8 |

**Öneri:** Yeni semt spam’i yok. Mevcut Sarıyer hub + Zekeriyaköy/Maslak sayfalarına özgün operasyonel blok, net H1/meta, hizmet→semt iç link; “şirket/firma” niyetinde ana sayfa veya hub’ı kanonik sahip yap. Kuru temizleme / güvenlik / tadilat sorguları (alakasız) için negatif değil SEO’da: sayfada yanlış vaat yok; gerekirse ilgili blog noindex.

---

### 4) Dizine eklenmeyen / taranıp alınmayan

**Kanıt:** `gsc/gsc 4/Önemli sorunlar.csv`, `gsc 4/Grafik.csv`.  
**Etki:** Yüksek (keşif bütçesi + ince URL yığını).

| Sebep | Sayfa sayısı | Doğrulama | Yorum / öneri |
|--------|--------------|----------|----------------|
| noindex ile hariç | **187** | Başladı | Bilinçli ise OK; listelenen URL’lerin hangileri olduğunu GSC’den indir — para sayfası noindex olmamalı |
| Keşfedildi – dizinde değil | **106** | Başarılı | Çoğu düşük öncelik / ince sayfa olabilir; yeni URL ekleme |
| Tarandı – dizinde değil | **99** | Başarısız | Kalite/yinelenme sinyali; ince bolgeler/blog gözden geçir |
| 404 | **35** | Başarısız | 301 veya soft-404 temizliği; GSC’de URL listesi yok bu export’ta |
| robots.txt engeli | **31** | Başarısız | admin/api beklenen engeller mi kontrol; yanlışlıkla public path engellenmiş mi |
| Yönlendirmeli sayfa | **19** | Başarısız | Legacy redirect beklenen; index’e alınmaz — sorun değilse kapat |
| Alternatif canonical / kopya | 0 | Başarılı | Bu export’ta sayı 0 |

Grafik: dizine eklenen **482 → ~946** (Ağu–Kas); dizine eklenmeyen **~309 → ~477**. Büyüme = daha çok URL keşfi; indeks oranı iyileşmesi sınırlı.

**URL listesi bu klasörde yok** → hangi 404/noindex olduğu **veri yok**.

---

### 5) Kannibalizasyon / ince şablon

**Kanıt:** `Sayfa sayısı.csv` URL kümeleri; sorgu-sayfa çifti yok.  
**Etki:** Yüksek (fiyat niyeti); Orta (ilçe×hizmet matrisi).

| Küme | Gözlem | Öneri |
|------|--------|--------|
| İnşaat fiyat | Blog fiyat (1027 imp) vs `/hizmetler/insaat-sonrasi-temizlik` (32 imp) vs birçok `/bolgeler/*/insaat-sonrasi-temizlik` | **Kanonik sahip:** hizmet veya Sarıyer pair; blog → hizmete güçlü link; zayıf ilçe pair’leri birleştir/redirect adayı (yeni sayfa yok) |
| Ofis fiyat | Blog 527 imp vs hizmet 36 imp vs birkaç bolge | Aynı: blog destek, hizmet para sayfası |
| Cam ilçe | Birçok `/bolgeler/*/cam-temizligi` düşük tık; sorgu “X cam temizliği” dağınık | İnce olanları hub’a 301 değerlendirmesi; Sarıyer cam’ı güçlendir |
| Ev temizliği | Hizmet + bolgeler + onlarca “*-ev-temizligi-fiyatlari-2026” blog | Fiyat blogları hizmet/semt para sayfasına köprü; mükerrer ilçe blog birleştir |
| Blog gündem | Sinema/lastik/vergi gösterimi | Temizlik dışı → noindex veya sil/redirect (öncelik: konu dışı) |

**Swap-city riski (seo-local):** 18 ilçe şablon pair’ler — GSC’de çoğu düşük gösterim; yeni üretme; zayıf URL’leri budama.

---

### 6) Mobil / masaüstü

**Kanıt:** `gsc/Cihazlar.csv`.  
**Etki:** Orta.

| Cihaz | Tıklama | Gösterim | CTR | Ort. poz |
|--------|--------|----------|-----|----------|
| Mobil | 152 | 7938 | 1,91% | 12,4 |
| Masaüstü | 86 | 3375 | 2,55% | 19,97 |
| Tablet | 1 | 147 | 0,68% | 52,09 |

Mobil daha çok tıklama ve daha iyi ortalama pozisyon; masaüstü CTR biraz yüksek ama sıralama daha geride. CRO/LP mobil-first kalmalı. gsc 3 cihaz (yalnız gösterim) aynı yönü destekler (Mobil 598 vs Masaüstü 281) ama farklı hacim alt kümesi.

---

### 7) Yerel SEO (NAP, schema, lokasyon)

**Kanıt:** `src/config/site-contact.ts`, canlı footer/NAP, `trust-signals.ts`, seo-local checklist (ABD kaynaklı metrikler TR’ye uyarlandı; Whitespark % payları **doğrudan TR kanıtı değil**).  
**Etki:** Yüksek.

| Konu | Durum | Öneri |
|------|--------|--------|
| NAP | Kod: Ferahevler, Şen Aydın Sok. No:10, 34457 Sarıyer; tel 0551 925 09 43 — canlı footer ile uyumlu | GBP panel ile periyodik manuel kontrol (bu raporda GBP paneli okunmadı) |
| İş modeli | Hybrid SAB + görünen adres | Sahte şube yok; areaServed doğru kalsın |
| Schema | LocalBusiness/Organization kökte (AGENTS); **AggregateRating JSON-LD önerme** | HTML’de Google 4.9 · 12 yorum + Maps link yeterli |
| Lokasyon sayfaları | Sarıyer/Maslak/Zekeriyaköy gösterim var, CTR/pozisyon zayıf | Derinlik + iç link; ince ilçe pair budama |
| Yorum | 12 Google yorum (doğrulanmış trust config 2026-11-02) | Gerçek müşteriden dürüst yorum isteği; satın alma/teşvik yok |
| Citation | Bu GSC paketinde yok | Bing/Apple/yerel dizin — ayrı iş; ücretli MCP yok |

**seo-local uyarlanamayan / temkinli:** ABD Yelp/BBB ağırlığı TR’de düşük; TR için Google + Bing Places + Apple + sektör dizinleri.

---

### 8) Ana sayfa görülen sorunlar

**Kanıt:** Canlı site + `src/app/page.tsx`, `Testimonials.tsx`, `seed-services.ts` / `service-images.ts`.  
**Etki:** Yüksek (güven / E-E-A-T algısı).

| Sorun | Kanıt | Öneri |
|--------|--------|--------|
| “Yükleniyor...” | `page.tsx` `SectionLoading` içinde `sr-only` “Yükleniyor...”; Suspense ile bölümler | Görünür loading metnini kaldır veya iskelet; kritik içeriği SSR tut (zaten kısmen SSR) |
| Unsplash stok | `seed-services.ts` / `service-images.ts` Unsplash URL’leri; ana sayfa hizmet kartları | Gerçek iş fotoğrafı ile değiştir |
| Çelişen yorum sayıları | Hero/FAQ: **Google 4.9 · 12 yorum**; carousel: **1+ yorum** (Sarıyer odaklı), **12+ memnun müşteri** (`Testimonials.tsx` satır ~385–392) | Tek kaynak: `VERIFIED_TRUST` (12 yorum); “1+” / “12+ müşteri” metinlerini hizala veya kaldır |
| 7/24 | Hero istatistik + FAQ; `support247: true` GBP saat ile uyumlu iddia | “Destek hattı 7/24” ile “ekip her an sahada” ayrımı net yaz |
| Aynı gün | Hero alt metin + hizmet chip “Aynı gün randevu”; FAQ: kapasite şartlı | Chip/hero’yu FAQ ile aynı yap: “kapasite uygunsa” |
| Sigortalı | Bu canlı ana sayfa metninde **net “sigortalı” iddiası görülmedi** | İddia yoksa ekleme; varsa poliçe kanıtı olmadan yazma |

---

## Önceliklendirilmiş yapılacaklar (etki sırası)

1. **Güven metinlerini tekilleştir** — 12 Google yorum; “1+” / “12+ müşteri” çelişkisini kaldır.  
2. **Fiyat blog CTR** — inşaat/ofis fiyat blog title+meta (tek değişken test); hizmet sayfasına belirgin CTA/iç link.  
3. **Sarıyer / Zekeriyaköy / Maslak hub güçlendir** — meta/H1, operasyonel içerik, “temizlik şirketi” niyeti; yeni URL yok.  
4. **`/bolgeler/sariyer/cam-temizligi` (ve benzeri poz~8–13 pair)** — title/desc + semt özgün blok.  
5. **GSC dizin URL listelerini indir** — 404 (35), robots (31), noindex (187), tarandı-değil (99) tek tek sınıflandır.  
6. **Konu dışı blog** — sinema/lastik/vergi vb. noindex veya temizlik hub’ına 301/bağlantı politikası.  
7. **İnce ilçe×hizmet** — düşük gösterimli şablonları birleştir/redirect aday listesi (öz. cam/inşaat pair).  
8. **Unsplash → gerçek foto** — en azından ana sayfa + 7 hizmet kartı.  
9. **“Aynı gün / 7/24” dilini FAQ ile hizala** — belgelenemeyen garanti yok.  
10. **GSC’den Sorgu+Sayfa export** — kannibalizasyonu kanıtla; bu rapordaki çıkarımı doğrula.

---

## Bu verilerle cevaplanamayan sorular

1. Her sorgu hangi URL’de sıralanıyor? (`Sorgular` ≠ sayfa eşlemesi)  
2. gsc 2 / gsc 3 neden kökten ~8–10× daha düşük gösterim gösteriyor (Filtreler aynı görünüyor)?  
3. 404 / noindex / robots engelli **hangi URL’ler**?  
4. Güncel GBP puan/yorum sayısı 12 mi kaldı? (trust config 2026-11-02)  
5. Core Web Vitals field verisi? (bu pakette yok)  
6. Dönüşüm (arama/WA/form) organik tıklamayla nasıl korele? (GA4 bu pakette yok)  
7. “Sigortalı” operasyonel olarak doğru mu?  
8. Hangi ilçelerde gerçekten hizmet veriliyor / verilmiyor? (AGENTS açık soru)  
9. Arama görünümü (rich result) kırılımı? (dosya boş)  
10. Discover / Görsel arama performansı? (export yok)

---

*Rapor yalnızca öneri içerir; kod değiştirilmedi. Sıralama garantisi yoktur.*

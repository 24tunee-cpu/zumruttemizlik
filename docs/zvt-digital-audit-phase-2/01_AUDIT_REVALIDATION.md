# 01 — Phase 1 yeniden doğrulama

**Yöntem:** Orijinal `audit-data/Yeni klasör (2)` + Phase1 `page_performance.csv` + kod salt okuma + Ads haftalık CSV.  
**Script:** `_scripts/phase2-validate.mjs` → `data/phase2_validation.json`

## Genel hesaplama kontrolü

| İddia (Phase1) | Yeniden hesap | Sonuç |
|----------------|---------------|--------|
| GSC filtre Web + Son 16 ay | Filtreler.csv doğrulandı | **OK** |
| Grafik ~261 tık / 13.798 gösterim | Phase1 analysis_summary | **OK** (yeniden toplam script Phase1 CSV üzerinden) |
| 598 sorgu / 726 sayfa | Aynı | **OK** |
| Sorgu satır tık 24 ≠ chart 261 | Anonim/satır limiti | **OK — doğru uyarı** |
| GA4 5 Kas–2 Ara; 31 etkin kullanıcı | Raporlar_anlık + etkileşim CSV | **OK** (etkin kullanıcı) |
| Blog 121 tık / hizmet zayıf | Tip kırılımı | **OK yön**; hizmet sayımı netleştirildi (aşağı) |

## Düzeltilen / nuanlanan yorumlar

### 1) “8 hizmet URL ≈ 6 tık”

**Phase1:** `by_page_type.hizmet` → pages=8, clicks=6.

**Yeniden:**

| Path | Tık | Gösterim | CTR% | Poz |
|------|----:|---------:|-----:|----:|
| `/hizmetler` (hub) | 1 | 392 | 0.26 | 10.9 |
| `/hizmetler/ev-temizligi` | 2 | 254 | 0.79 | 7.12 |
| `/hizmetler/dis-cephe-temizligi` | 1 | 525 | 0.19 | 48.62 |
| `/hizmetler/hali-temizligi` | 1 | 45 | 2.22 | 49.07 |
| `/hizmetler/koltuk-yikama` | 1 | 44 | 2.27 | 7.52 |
| `/hizmetler/cam-temizligi` | 0 | 140 | 0 | 42.22 |
| `/hizmetler/insaat-sonrasi-temizlik` | **0** | 43 | 0 | 31.42 |
| `/hizmetler/ofis-temizligi` | **0** | 37 | 0 | 19.89 |

- Detay toplam: **5 tık / 1.088 gösterim** (7 URL)  
- Hub+detay: **6 tık** → Phase1 toplam **doğru**  
- Yanlış izlenim riski: “8 hizmet sayfası” = hub+7; **7 detay hizmet** var  
- **Kritik nüans:** İnşaat hizmet **0 tık** ama blog `insaat-sonrasi-temizlik-fiyatlari-2026` **8 tık / 1.117 gösterim** → kannibal **güçlendi**

### 2) “81 alakasız sayfa”

Phase1 `offtopic` heuristik tüm tipte 81.  
Phase2 yalnız **blog + aynı regex**: **73 URL**, 27 tık, 2.754 gösterim.  
**102 alakasız sorgu** yeniden **doğrulandı** (924 gösterim, 2 tık).

→ Yön doğru; sayı **73 blog** diye netleştir. “81” abartı değil farklı payda.

### 3) “GA4 lead yok / generate_lead yok”

**Düzeltme (önemli):**

Kodda mevcut (`MarketingEventTracker`, formlar, fiyat WA):

- `phone_click` + `generate_lead` (tel)  
- `whatsapp_click` + `generate_lead` (WA)  
- `generate_lead` ayrıca **`/randevu` ve `/fiyat-hesaplama` link tıklamasında**  
- Form başarı: `generate_lead`  
- Fiyat: `price_calculator_view`, `price_calculated`

Aynı dönemde GA4 export: **17 önemli faaliyet**, uygun/dönüşen lead **0**.

→ “Event hiç yok” **yanlış**. Doğru hüküm:  
**(a)** Lead raporu/key event tanımı panelde muhtemel uyumsuz veya “qualified lead” kriteri boş;  
**(b)** `generate_lead` aşırı geniş (CTA tık = lead) → ölçüm kalitesi şüpheli;  
**(c)** Hacim çok düşük.

### 4) “Ads belirsiz / 6 kullanıcı”

GA4 Paid Search **6 yeni kullanıcı** (28g) doğru satır.  
Ama Ads export **2026-11-11→17**: kampanya harcama **₺869 + ₺160**, **16+3 tık**, arama terimlerinde **0 dönüşüm** — “Ads yok” değil; **harcama var, dönüşüm yok / kirli terim**.

### 5) TECH-001 %5.75 404

`Yanıt tablosu.csv`: oran = crawl istek payı. **Payda URL listesi yok.**  
Phase1 oran **doğru**; “kaç önemli 404 URL” **henüz kanıtlanmadı**. Sample links CSV = dış atıf, 404 listesi değil.

### 6) LOCAL-001 GBP kategori

Phase1 doğru işaretledi: **VERİ EKSİK**. Panel screenshot yok → “risk var” hipotez; AGENTS checklist operasyonel.

### 7) CRO-001 fiyat çelişkisi

**Doğrulandı kaynak kodla:**

- Güncel politika adayı: `src/config/pricing.ts` → 1+1 **3500–4500**  
- Eski band: `src/config/geo-district-faqs.ts` → **750–1.200** (tüm ilçe FAQ şablonu)  
- Canlı Sarıyer FAQ bu şablondan geliyor

### 8) CONT-001 / bahçe

Phase1 “SEO diye çıkarma” değil; **AGENTS + gbp-services-copy + programmatic + llms**: peyzaj **sunulmuyor**. Phase2 hizmet tablosunda “kapsam = yok (anayasa)” diye işlenir; işletme sahibi tersini iddia ederse teyit.

## Öncelik sıralaması değişikliği (özet)

| Phase1 | Phase2 ayarı |
|--------|----------------|
| GA4-001 P0 “ölçüm yok” | P0 kalır ama görev = **doğrulama + event taksonomi düzeltme**, sıfırdan yazma değil |
| ADS-001 P0 “belirsiz” | P0 güçlendi: **kirli search terms + 0 conv + haftalık harcama** |
| GSC-001 P0 | P0; inşaat hizmet 0 tık vurgusu artar |
| TECH-001 P1 | P1 ama “önce URL listesi çıkar” bağımlılığı |
| Offtopic 81 | 73 blog; agresif silme yok → noindex **değerlendir** |

## Hâlâ doğrulanamayanlar

- GBP canlı kategori listesi  
- GSC 404 URL envanteri  
- CWV field  
- Hangi URL Maslak sorgusunda SERP’te (Search Appearance/URL Inspection yok)  
- Backlink  
- Key Event yıldızlarının GA4 panel durumu  

# 05 — Canlı site ve on-page denetimi

**Tarih:** 2026-12-03  
**Yöntem:** Salt-okunur fetch + `docs/seo-page-audit-money-2026-11-04.json` + sitemap kök  
**Örneklem URL:** home hub’ları, `/hizmetler/insaat-sonrasi-temizlik`, `/bolgeler/sariyer`, `/fiyat-hesaplama`, robots, llms.txt  
**Tam site crawl bu turda yeniden koşturulmadı** — 2026-11-04 crawl JSON bağlam.

## 7.1 Site mimarisi

| Katman | Durum | Not |
|--------|-------|-----|
| `/hizmetler/*` | 7 hizmet | Para sayfalar mevcut |
| `/bolgeler/[ilçe]` + pair | 18×7 + semt | Programatik geniş |
| `/cozumler` | Intent landings | |
| `/blog` + drip | Çok yüksek URL sayısı | GSC’de 572 blog satırı |
| `/geo-sss` | AEO | |
| `/fiyat-hesaplama`, `/randevu`, `/iletisim` | CRO | |
| Güven: hakkimizda, referanslar, harita, galeri | Var | |

**İç link:** Money page’lerde CTA (Ara / WA / keşif / fiyat) canlı Sarıyer’de mevcut.  
**Risk:** Blog ölçeği hizmet/bölge tıkını gölgeliyor (GSC tip kırılımı). Doorway riski: ince kopya ilçe sayfası üretimi **önerme** (AGENTS).

## 7.2 On-page (doğrulanan örnekler)

### `/hizmetler/insaat-sonrasi-temizlik` (2026-12-03)

- Title: İnşaat Sonrası Temizlik İstanbul \| Fiyat & Teslim
- H1: İnşaat Sonrası Temizlik — İstanbul
- CTA / NAP / SSS mevcut
- Görsel: Unsplash stok (E-E-A-T zayıf sinyal — GÜÇLÜ BULGU)
- GSC: hizmet tipi toplam 6 tık — sayfa organik olarak zayıf temsil

### `/bolgeler/sariyer`

- Title/H1 Sarıyer + Zekeriyaköy villa odaklı — iyi
- Peyzaj yok açıkça belirtilmiş — AGENTS uyumlu
- **Fiyat SSS çelişkisi:** FAQ “1+1 ~750–1.200 TL” iken `/fiyat-hesaplama` “1+1 3.500–4.500 TL” — **CRO-001 / SEO güven P0 adayı**
- CTA şeridi net

### `/fiyat-hesaplama`

- Tahmini fiyat tabloları + SSS “tahminî” dürüst
- Hediye balkon/buzdolabı vaadi — Ads brief ile uyum kontrol edilmeli
- GSC TO %2.17 @ poz ~17 — iyileştirme alanı

### Money audit JSON (2026-11-04)

Örneklenen Sarıyer hub/pair’lerde: status 200, tek H1, noindex yok, canonical self — teknik on-page temel **sağlam**.

## 7.3 İçerik kalitesi

| Boyut | Değerlendirme |
|-------|----------------|
| Hizmet anlatımı (money) | Operasyonel, checklist dili — iyi |
| Blog ticari | Fiyat rehberleri değerli |
| Blog alakasız (v6 tarzı gündem) | **Marka ve niyet zararlı** — GSC kanıtlı |
| E-E-A-T görsel | Stok Unsplash ağır — gerçek iş foto önerilir |
| Keyword stuffing | Money sayfalarda abartı yok; blog ölçeği asıl risk |
| “Bahçe düzenlemesi” hizmeti | Brief’te var; **AGENTS + llms: peyzaj YOK** — uydurma hizmet önerme |

## 7.4 Dönüşüm odaklı UX (gözlem)

- Telefon + WhatsApp + randevu + fiyat erişilebilir (Sarıyer/inşaat)
- Sticky CTA kod tabanında mevcut (önceki işler) — bu auditte mobil UI screenshot yok
- Fiyat aracı sonrası WA/randevu yolu metinde var
- Güven: Maps 4.9 · 12 yorum iddiası sayfalarda — GBP panel güncelliği **doğrulanmadı**

## Sayfa karar özeti (ön örnek)

| URL | Karar |
|-----|-------|
| `/`, `/bolgeler/sariyer`, inşaat hizmet | **İYİLEŞTİR** (CTR + fiyat tutarlılığı) |
| İnşaat fiyat blog | **İYİLEŞTİR** + hizmete köprü |
| Alakasız gündem blogları | **YENİDEN YAPILANDIR / noindex adayı** |
| İnce uzak ilçe pair | **DOKUNMA** veya yumuşak claim — doorway yok |
| Klinik temizlik ayrı URL | **YENİ SAYFA FIRSATI?** — operasyon doğrulanmadan hayır |

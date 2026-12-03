# ZVT Phase 2 — Execution Report

**Tarih:** 2026-12-03 (remaining tasks + SEO release)  
**Hosting:** Netlify  
**Yapılmadı:** Production merge/deploy, Ads, MEAS, noindex uygulama, sahte görsel, fiyat uydurma

---

## Tamamlanan işler (özet)

| Paket | Durum |
|-------|--------|
| SEO ofis / cam / dış cephe / Maslak / inşaat / Sarıyer / Zekeriyaköy | Kod uygulandı (önceki + bu sprint) |
| BlogMoneyBridge (8 slug) + CRO CTA | Uygulandı |
| PRICE-001 güvenli scrub (eski düşük band + çelişki) | Uygulandı; `pricing.ts` onay bekliyor |
| SEO-004 noindex | **Sadece aday listesi** — uygulama yok |
| CRO-001 gerçek görsel | Envanter: **repo’da gerçek iş fotoğrafı yok** |
| SEO release branch + PR + Preview | Aşağıda (push sonrası doldurulur) |

---

## 1) PRICE-001 — Resmî fiyat onay tablosu

**Politika önerisi:** Tek kaynak = `src/config/pricing.ts` (hesaplayıcı). Sayfa/FAQ/schema’da sayısal band yalnızca bu kaynak onaylandıktan sonra.

| Hizmet | Mevcut rakam (kod) | Dosya | KDV | Çelişki | Sahip kararı |
|--------|-------------------|-------|-----|---------|--------------|
| Ev 1+1 … 5+1 | 3.500–4.500 … 10.500–13.000 TL | `pricing.ts` `ROOM_PRICES` | **Belirtilmemiş** | Eski 750–1.200 (FAQ/snippet) scrub edildi | Bu band resmi mi? KDV dahil mi? |
| Ofis / işyeri | 35–55 TL/m²; taban 2.500–3.500 | `pricing.ts` `M2_RATES` | Belirtilmemiş | Snippet’te 25–45 vardı → scrub | Onay / revize |
| İnşaat sonrası | 75–120 TL/m²; taban 5.500–8.000 | `pricing.ts` | Belirtilmemiş | Bahçeköy FAQ 45–120 + intent `45–120` + taban 8.000 → scrub | Onay / revize |
| Dış cephe | 35–60 TL/m²; taban 1.200–2.000 | `pricing.ts` | Belirtilmemiş | — | Onay |
| Cam ekstra | +600–1.000 TL | `pricing.ts` `EXTRAS` | Belirtilmemiş | — | Onay |
| Koltuk/halı ekstra | +900–1.800 TL | `pricing.ts` | Belirtilmemiş | Schema eski 300–1500 scrub | Onay |
| Schema / Offer | Eski sayısal `priceRange` | `enhanced-schema.ts` | — | Hesaplayıcı ile uyumsuzdu → kaldırıldı | Kalıcı mı? |
| Blog gövdeleri (DB) | Eski tablolar seed’de | `seed-blog*.ts` (DB) | — | Canlı blog HTML’de eski sayı kalabilir | DB içerik audit / reseed onayı |

**Bu turda yayınlanan fiyat yok.** Hesaplayıcı hâlâ `pricing.ts` kullanıyor (önceden canlıydı); resmiyet onayı bekleniyor.

---

## 2) SEO-004 — Noindex aday listesi (UYGULANMADI)

Kaynak: `docs/zvt-digital-audit-phase-2/data/blog_url_action_matrix.csv`  
Backlink kolonu: matrix’te URL bazlı yok (`VERI_YOK`). İç link: tipik blog→hub; money bridge yok.

| # | URL | Tık | Gösterim | Sektör | Kalite | Öneri | Gerekçe |
|---|-----|-----|----------|--------|--------|-------|---------|
| 1 | `/blog/istanbul-sinema-bilet-fiyat-neden-artiyor-2026` | 1 | 588 | Yok | Alakasız gündem | **NOINDEX** | Yüksek gösterim, sıfır ticari |
| 2 | `/blog/istanbul-dogalgaz-faturasi-ne-zaman-2026` | 1 | 236 | Yok | Alakasız | **NOINDEX** | Aynı |
| 3 | `/blog/kasim-indirimleri-2026-en-cok-dusen-urunler` | 2 | 136 | Yok | Alakasız | **NOINDEX** | Aynı |
| 4 | `/blog/otopark-ucretleri-avm-2026-istanbul` | 1 | 134 | Yok | Alakasız | **NOINDEX** | Aynı |
| 5 | `/blog/istanbul-vergi-dairesi-islemleri-2026` | 0 | 125 | Yok | Alakasız | **NOINDEX** | Aynı |
| 6 | `/blog/kis-lastigi-zorunlulugu-2026-istanbul` | 0 | 123 | Yok/düşük | Belirsiz | **NOINDEX** | Temizlik niyeti yok |
| 7 | `/blog/istanbul-thy-mil-programi-rehberi-2026` | 0 | 118 | Yok | Alakasız | **NOINDEX** | Aynı |
| 8 | `/blog/istanbul-emlak-vergisi-artisi-gercek-mi-2026` | 1 | 101 | Yok | Alakasız | **NOINDEX** | Aynı |
| 9 | `/blog/istanbul-kira-fiyatlari-dusuyor-mu-son-durum-2026` | 3 | 89 | Yok | Alakasız | **NOINDEX** | Aynı |
| 10 | `/blog/metrobus-sefer-saatleri-kis-2026` | 0 | 71 | Yok | Alakasız | **NOINDEX** | Aynı |
| 11 | `/blog/istanbul-deprem-zamani-konut-sigortasi-ne-zaman-2026` | 0 | 71 | Yok | Alakasız | **NOINDEX** | Aynı |
| 12 | `/blog/dogalgaz-faturasi-kis-2026-ne-kadar-artar` | 1 | 70 | Yok | Alakasız | **NOINDEX** | Aynı |

**Önerilen paket (onay sonrası):** robots `noindex,follow` (silme/301 yok).  
**Ticari bloglar (ofis/cam/inşaat fiyat vb.):** KORU + money bridge — noindex adayı değil.

---

## 3) CRO-001 — Görsel envanteri

| Kaynak | Bulgu |
|--------|--------|
| `public/` | Yalnızca logo + `og-image.jpg` — iş fotoğrafı yok |
| `public/images/services/` | README only; `LOCAL_SERVICE_IMAGES` boş |
| `prisma` galeri seed | Unsplash stok URL’leri |
| SEO turu | `pickServiceImage` + stok figcaption → `/galeri` |

**Gerçek ZVT fotoğrafı repoda yok → sahte görsel üretilmedi / stok silinmedi.**

| Sayfa | İhtiyaç (öneri dosya) |
|-------|------------------------|
| `/hizmetler/insaat-sonrasi-temizlik` | `public/images/services/insaat-sonrasi-temizlik.webp` |
| Villa / Zekeriyaköy | `ev-temizligi.webp` veya villa iş foto |
| `/hizmetler/ofis-temizligi` | `ofis-temizligi.webp` |
| `/hizmetler/cam-temizligi` | `cam-temizligi.webp` |
| `/hizmetler/dis-cephe-temizligi` | `dis-cephe-temizligi.webp` |

Format: WebP (Next Image AVIF/WebP zaten). Alt: hizmet + semt + marka, stok değilse “temsili” yazma.

---

## 4) SEO release (Git / Preview)

| Alan | Değer |
|------|--------|
| Branch | `seo/zvt-phase2-release` (oluşturuluyor) |
| Commit hash | *(push sonrası)* |
| GitHub PR | *(oluşturulunca)* |
| Netlify Preview | *(PR deploy sonrası)* |
| Production | **YOK** |

**Dahil:** hizmet/bölge SEO, bridges, CTR meta, FAQ/snippet/schema fiyat scrub, CRO CTA, bu rapor.  
**Hariç:** MEAS, blog v11, `gbp-services-copy`, `package.json` v11 script, audit CSV klasörleri, noindex kodu.

---

## Test (lokal)

| Kontrol | Sonuç |
|---------|--------|
| `npm run type-check` | Önceki PASS; release öncesi tekrar |
| `npm run build:app` | Önceki PASS; Preview Netlify build ayrı |
| Mobil CTA | min-h 44px; sticky eşik 100 |

---

## Production öncesi sahip onayları

1. `pricing.ts` bandları + **KDV dahil/hariç** resmi mi?  
2. 12 URL noindex paketi uygulanacak mı?  
3. Gerçek iş fotoğrafları yüklenecek mi?  
4. SEO PR → Preview OK sonrası **production merge**?

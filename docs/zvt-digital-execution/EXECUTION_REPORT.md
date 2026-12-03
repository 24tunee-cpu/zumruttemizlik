# ZVT Phase 2 — Execution Report

**Tarih:** 2026-12-03 (remaining tasks + SEO release)  
**Hosting:** Netlify  
**Yapılmadı:** Production merge/deploy, Ads, MEAS, noindex uygulama, sahte görsel, fiyat uydurma

---

## Tamamlanan işler

| Paket | Durum |
|-------|--------|
| SEO ofis / cam / dış cephe / Maslak / inşaat / Sarıyer / Zekeriyaköy | Kod uygulandı |
| BlogMoneyBridge (8 slug) + CRO CTA | Uygulandı |
| PRICE-001 güvenli scrub | Uygulandı; `pricing.ts` onay bekliyor |
| SEO-004 noindex | **Aday listesi hazır — kodda uygulanmadı** |
| CRO-001 gerçek görsel | Repoda gerçek iş fotoğrafı **yok** |
| SEO release | Branch + commit + PR + Netlify Preview **ready** |

---

## SEO release kimlikleri

| Alan | Değer |
|------|--------|
| Branch | `seo/zvt-phase2-release` |
| Commit | `0bf7098f9f75d77d8057f71caf1e833ab29534ca` |
| GitHub PR | https://github.com/24tunee-cpu/zumruttemizlik/pull/1 |
| Netlify Preview | https://deploy-preview-1--unrivaled-manatee-3702f7.netlify.app |
| Deploy log | https://app.netlify.com/projects/unrivaled-manatee-3702f7/deploys/6b11753b12b71680de6e8018 |
| Production | **YOK** (merge edilmedi) |

**Commit kapsamı:** hizmet/bölge SEO, bridges, CTR meta, FAQ/snippet/schema fiyat scrub, CRO CTA, bu rapor.  
**Hariç bırakılan dirty:** MEAS, blog v11, `gbp-services-copy`, `package.json` v11, audit CSV, Ads.

---

## Build / QA

| Kontrol | Sonuç |
|---------|--------|
| Lokal `npm run type-check` | **PASS** (commit öncesi) |
| Netlify Deploy Preview status | **success / ready** (GitHub commit status) |
| Preview HTTP smoke (agent) | **401** — Deploy Preview ziyaretçi koruması; oturumsuz erişim yok |
| GitHub Actions `quality` | **fail** (~2–4s, boş steps) — Preview build’ten bağımsız; Actions ortamı/izin |
| Mobil / canonical Preview | Sahip Netlify oturumu ile manuel doğrulama gerekli |
| Form / müşteri kaydı | **Yapılmadı** |

---

## 1) PRICE-001 — Resmî fiyat onay tablosu

Tek kaynak önerisi: `src/config/pricing.ts` (hesaplayıcı). Sayısal band yalnızca onay sonrası FAQ/schema’da tekrarlanır.

| Hizmet | Mevcut rakam (kod) | Dosya | KDV | Çelişki / durum | Sahip kararı |
|--------|-------------------|-------|-----|-----------------|--------------|
| Ev 1+1…5+1 | 3.500–4.500 … 10.500–13.000 TL | `pricing.ts` `ROOM_PRICES` | Belirtilmemiş | Eski 750–1.200 scrub (FAQ/snippet) | Band resmi mi? KDV? |
| Ofis / işyeri | 35–55 TL/m²; taban 2.500–3.500 | `pricing.ts` | Belirtilmemiş | Snippet 25–45 scrub | Onay / revize |
| İnşaat sonrası | 75–120 TL/m²; taban 5.500–8.000 | `pricing.ts` | Belirtilmemiş | Bahçeköy/intent 45–120 scrub | Onay / revize |
| Dış cephe | 35–60 TL/m²; taban 1.200–2.000 | `pricing.ts` | Belirtilmemiş | — | Onay |
| Cam ekstra | +600–1.000 TL | `pricing.ts` `EXTRAS` | Belirtilmemiş | — | Onay |
| Koltuk/halı ekstra | +900–1.800 TL | `pricing.ts` | Belirtilmemiş | Schema eski band scrub | Onay |
| Schema Offer | Sayısal `priceRange` kaldırıldı | `enhanced-schema.ts` | — | Keşif dili | Kalıcı mı? |
| Blog DB gövdeleri | Seed tablolarında eski sayı | `seed-blog*.ts` / DB | — | Canlı HTML’de kalabilir | DB audit onayı |

**Yeni fiyat uydurulmadı.** Hesaplayıcı hâlâ `pricing.ts` kullanıyor (önceden canlı).

---

## 2) SEO-004 — Noindex adayları (UYGULANMADI)

Kaynak: `blog_url_action_matrix.csv`. Backlink: URL bazlı yok. Money bridge: yok (alakasız).

| # | URL | Tık | Gösterim | Sektör | Öneri | Gerekçe |
|---|-----|-----|----------|--------|-------|---------|
| 1 | `/blog/istanbul-sinema-bilet-fiyat-neden-artiyor-2026` | 1 | 588 | Yok | **NOINDEX** | Yüksek gösterim, ticari yok |
| 2 | `/blog/istanbul-dogalgaz-faturasi-ne-zaman-2026` | 1 | 236 | Yok | **NOINDEX** | Aynı |
| 3 | `/blog/kasim-indirimleri-2026-en-cok-dusen-urunler` | 2 | 136 | Yok | **NOINDEX** | Aynı |
| 4 | `/blog/otopark-ucretleri-avm-2026-istanbul` | 1 | 134 | Yok | **NOINDEX** | Aynı |
| 5 | `/blog/istanbul-vergi-dairesi-islemleri-2026` | 0 | 125 | Yok | **NOINDEX** | Aynı |
| 6 | `/blog/kis-lastigi-zorunlulugu-2026-istanbul` | 0 | 123 | Yok | **NOINDEX** | Temizlik niyeti yok |
| 7 | `/blog/istanbul-thy-mil-programi-rehberi-2026` | 0 | 118 | Yok | **NOINDEX** | Aynı |
| 8 | `/blog/istanbul-emlak-vergisi-artisi-gercek-mi-2026` | 1 | 101 | Yok | **NOINDEX** | Aynı |
| 9 | `/blog/istanbul-kira-fiyatlari-dusuyor-mu-son-durum-2026` | 3 | 89 | Yok | **NOINDEX** | Aynı |
| 10 | `/blog/metrobus-sefer-saatleri-kis-2026` | 0 | 71 | Yok | **NOINDEX** | Aynı |
| 11 | `/blog/istanbul-deprem-zamani-konut-sigortasi-ne-zaman-2026` | 0 | 71 | Yok | **NOINDEX** | Aynı |
| 12 | `/blog/dogalgaz-faturasi-kis-2026-ne-kadar-artar` | 1 | 70 | Yok | **NOINDEX** | Aynı |

Onay sonrası: `noindex,follow` (silme/301 yok). Ticari fiyat blogları: **KORU**.

---

## 3) CRO-001 — Görsel ihtiyacı

Repoda gerçek ZVT iş fotoğrafı yok (`public/` = logo/OG; galeri seed = Unsplash). Stok silinmedi; sahte foto üretilmedi.

| Sayfa | Önerilen asset |
|-------|----------------|
| İnşaat sonrası | `public/images/services/insaat-sonrasi-temizlik.webp` |
| Villa / ev | `ev-temizligi.webp` |
| Ofis | `ofis-temizligi.webp` |
| Cam | `cam-temizligi.webp` |
| Dış cephe | `dis-cephe-temizligi.webp` |

Kod: `pickServiceImage` + temsili figcaption → `/galeri`.

---

## Production öncesi sahip onayları

1. Preview’ı Netlify oturumuyla aç → ofis/cam/Maslak/Zekeriyaköy/blog bridge kontrol  
2. `pricing.ts` + KDV resmi mi?  
3. 12 URL noindex uygulansın mı?  
4. Gerçek fotoğraflar yüklensin mi?  
5. PR #1 → **production merge** onayı?

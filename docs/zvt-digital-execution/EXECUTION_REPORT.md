# ZVT Phase 2 — Execution Report

**Tarih:** 2026-12-04 (hizmetler A+B+C polish)  
**Hosting:** Netlify  
**Yapılmadı:** Production merge/deploy, Ads, MEAS, sahte görsel, fiyat uydurma, push

---

## Tamamlanan işler

| Paket | Durum |
|-------|--------|
| SEO ofis / cam / dış cephe / Maslak / inşaat / Sarıyer / Zekeriyaköy | Kod uygulandı |
| BlogMoneyBridge + CRO CTA | Uygulandı (+ koltuk/halı) |
| PRICE-001 güvenli scrub | Uygulandı; `pricing.ts` onay bekliyor |
| SEO-004 noindex | **Uygulandı:** 74 alakasız slug `noindex,follow` + sitemap dışı; temizlik niyeti her zaman index |
| CRO-001 gerçek görsel | Repoda gerçek iş fotoğrafı **yok** |
| SEO release | Branch + commit + PR + Netlify Preview **ready** |
| Hizmetler A+B+C (7 slug) | **Uygulandı** (2026-12-04) — commit/push yok |

---

## 4) Hizmetler A+B+C — 7 slug mükemmelleştirme (2026-12-04)

| Katman | Ne yapıldı |
|--------|------------|
| A — Meta/H1 | `SERVICE_CTR_META` + `SERVICE_HERO_OVERRIDES` **7/7** (ev, inşaat, ofis, cam, dış cephe, koltuk, hali). Title ≤60 / desc ≤158. H2 ideal/process hero alanından. |
| B — Pack/FAQ | `SERVICE_CONTENT_PACKS` ev/koltuk/halı derinleştirildi. `SERVICE_LANDINGS` FAQ ev/koltuk/halı 4–5 soru. Sayfa FAQ = LANDINGS + feature FAQ merge (max 5). |
| C — Köprü | `BlogMoneyBridge` koltuk + hali fiyat blogları. İç link: ev↔zekeriyaköy, koltuk↔halı↔ev, inşaat→cam/ev. Cam≠cephe keyword ayrımı. |

**QA:** `npm run type-check` **PASS**. Sahte fiyat / AggregateRating / peyzaj / tekne **yok**.

---

## 5) Lead recovery ship (2026-12-04) — P0 kod

| İş | Durum |
|----|--------|
| Kanonik hizmet gövde (cam≠cephe) + `service-canonical-copy` (DB gecikmesini ezer) | Uygulandı |
| 7/7 hero/meta + FAQ/bridges (önceki A+B+C) | Uygulandı |
| Offtopic blog noindex (74 slug) | Kod hazır — deploy ile canlı |
| llms/identity peyzaj kelime scrub | Uygulandı |
| İletişim + Sarıyer hub CTR meta | Uygulandı |
| Production merge | Bu commit/PR ile |

**GBP panel (manuel, kod dışı):** Peyzaj/Tekne kategori kaldır + yorum hızlandırma.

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

## 2) SEO-004 — Offtopic blog noindex (UYGULANDI)

**Politika:** Temizlik niyeti → her zaman `index`. Net alakasız gündem → `noindex,follow` + blog sitemap dışı. Gri alan → dokunulmadı.

| Dosya | Rol |
|-------|-----|
| `src/config/blog-offtopic-noindex.slugs.json` | 74 onaylı offtopic slug (+ 12 korunan temizlik yanlış etiketi) |
| `src/config/blog-offtopic-noindex.ts` | Runtime güvenlik: cleaning intent ezer |
| `src/app/blog/[slug]/page.tsx` | `robots` meta |
| `src/app/blog/sitemap.ts` | noindex URL sitemap’e girmez |
| `scripts/generate-blog-offtopic-noindex.mjs` | Liste üretici |
| `scripts/validate-blog-offtopic-noindex.mjs` | Sızıntı testi (**PASS**) |

**Korunan (yanlış `alakasiz` etiketi, INDEX kalır):** kira-teslim temizlik rehberleri, taşınma boşaltma, bahar temizliği vb.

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

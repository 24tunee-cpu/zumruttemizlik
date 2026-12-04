# ZVT — Tam Kod Tabanı Derin Audit Raporu

**Tarih:** 2026-12-04  
**Kapsam:** `src/` (API, admin, site, lib, config) + SEO/robots/schema + güvenlik + performans + UX  
**Durum:** Dalga A+B+C uygulandı (2026-12-04) · `type-check` geçti  
**Sıralama / trafik garantisi yok.**

---

## 0. Tek cümlelik hüküm

Auth bypass P0 yoktu; bu turda **login RL, HTML sanitize, blog payload, redirect allowlist, cannibal/canonical, mobil UX, Zod (services), Origin CSRF (redirects)** kapatıldı. Kalan: framer-motion sitewide tam kaldırma (P2 residual), tüm CRUD Zod (kısmi), CSP nonce (P2).

---

## 1. Operasyonel durum

| Madde | Durum |
|-------|--------|
| GEO Paket A | Commit `0dd512d` |
| Mobil UX + audit Dalga A–C | Bu commit’te |
| AggregateRating | Yok — korundu |

---

## 2. Çözüm kaydı (ID → durum)

### Güvenlik
| ID | P | Durum | Ne yapıldı |
|----|---|-------|------------|
| S1 | P1 | **Çözüldü** | `auth.ts` — e-posta başına 8/15dk `checkDistributedRateLimit` |
| S2 | P1 | **Çözüldü** | `sanitize-html.ts` + blog/hizmet render + blog API write |
| S3 | P1 | **Çözüldü** | `safe-redirect.ts` + admin redirects + proxy |
| S4 | P1 | **Çözüldü** | contact/newsletter/auth log’larda PII scrub |
| S5 | P2 | **Kısmi** | `csrf-origin.ts` + admin redirects Origin check |
| S6 | P2 | **Çözüldü** | resolve: CRON_SECRET timing-safe; `'1'` fallback kaldırıldı |
| S7 | P2 | **Çözüldü** | appointments + blog GET distributed RL |
| S8 | P2 | **Çözüldü** | `/api/search` RL + description taraması kaldırıldı |
| S9 | P2 | **Çözüldü** | newsletter generic success; email log yok |
| S10 | P2 | Açık | CSP nonce — sonraki tur |
| S11 | P2 | **Kısmi** | appointments CORS origin; blog GET origin |
| S12 | P2 | **Kısmi** | prod 404 zaten vardı; Bearer timing-safe |
| S14 | P2 | **Çözüldü** | session/JWT 7 gün |
| S15–S21 | P3 | Açık/kısmi | hijyen backlog |

### SEO
| ID | P | Durum | Ne yapıldı |
|----|---|-------|------------|
| T1–T5 | — | PASS | Korundu |
| T6 | P1 | **Çözüldü** | cozumler×ilçe → bolgeler canonical + noindex; sitemap’ten çıkarıldı |
| T7 | P2 | **Çözüldü** | ilçe fiyat blog → pair landing canonical + noindex |
| T8 | P2 | **Çözüldü** | OG url = resolveBlogCanonicalUrl |
| T9 | P2 | Açık | pair içerik derinliği (içerik işi) |
| T10 | P2 | **Çözüldü** | SearchAction kaldırıldı |
| T11 | P2 | Açık | GSC’de -2025 varsa map |
| T12 | P2 | Açık | CTR CSV genişletme |
| T13 | P3 | **Çözüldü** | robots `sitemap:` feed satırları kaldırıldı |

### Performans / UX / API
| ID | P | Durum | Ne yapıldı |
|----|---|-------|------------|
| PERF-01 | P0 | **Çözüldü** | public `/api/blog` content yok; home SSR 6 post |
| PERF-02 | P1 | Açık | framer-motion azaltma (büyük diff) — residual |
| PERF-03 | P1 | **Kısmi** | unused upgrade metadata kaldırıldı |
| PERF-04 | P1 | Açık | çift related query |
| PERF-05 | P1 | **Çözüldü** | layout yorumu düzeltildi |
| PERF-06 | P2 | **Çözüldü** | blog cover `sizes` |
| PERF-07 | P2 | **Çözüldü** | public services list `description` yok |
| M-LOCAL | P0 | **Çözüldü** | mobil chrome/form/LCP bu commit’te |
| UX-01 | P1 | **Çözüldü** | tek MoneyBridge; MobileQuickActions kaldırıldı |
| UX-02 | P2 | **Çözüldü** | Contact select + hero m² `text-base` |
| UX-03 | P2 | **Çözüldü** | ClickToCall her zaman `tel:` |
| UX-04 | P2 | **Çözüldü** | emoji → metin etiket |
| API-01 | P1 | **Kısmi** | services POST Zod |
| API-02 | P1 | **Kısmi** | PII log scrub (S4 ile) |
| API-03 | P1 | **Çözüldü** | distributed RL (blog/search/appointments) |

---

## 3. Kalan backlog (sonraki PR)

1. PERF-02 — Footer/Services framer → CSS  
2. S10 — CSP nonce / unsafe-eval  
3. API-01 — blog/team/faq CRUD Zod  
4. PERF-04 — tek related query  
5. T9/T12 — pair içerik + CTR  
6. T11 — GSC `-2025` doğrula  

---

## 4. Açık sorular

1. Canlı GSC güncel tık (dump tarih aralığı belirsiz)  
2. Blog → hizmet GA4 path  
3. Upstash env prod’da dolu mu (RL backend)  
4. SPF/DMARC DNS panel  

---

*İlk audit + uygulama kaydı birleşik dosya.*

# Outrun AI Brief Analizi — `seo-audit-zumrutvaditemizlik-com.md`

**Kaynak:** Outrun “Download AI brief” (aynı check `8cbf3569`)  
**Skor:** 94% Grade A · 4 Dec 2026  
**Analiz:** 2026-12-04 · AGENTS üstün · brief’teki “fix every issue” **otomatik uygulanmaz**

---

## 1. Bu dosya nedir?

Coding agent için çıkarılmış todo listesi. Web UI ile **aynı ölçüm**; ekstra iş yok. Üstteki cümle (“fix every issue… Do not change Passing”) agent prompt’u — ZVT anayasası değil.

**Kritik:** Brief’i kör uygulamak = SPF/MTA-STS/manifest’i P0 sanmak; asıl AI/lead açığını (yorum, CTR) kaçırmak.

---

## 2. Brief vs gerçek öncelik (AGENTS süzgeci)

| Brief sırası | Madde | SEO/GEO etkisi | ZVT öncelik | Not |
|--------------|-------|----------------|-------------|-----|
| 1 | SPF | Yok (email) | **P1 DNS** | Domain spoof; iş/mail güveni |
| 2 | DMARC | Yok | **P1 DNS** | `p=none` ile başla |
| 3 | CSP present | Orta (güvenlik) | **P1 kod** | Canlıda CSP **boş** (doğrulandı); `next.config` var ama yansımıyor — nginx örneğini kopyalama, Next headers düzelt |
| 4 | Claude-SearchBot robots | Düşük–orta | **P2** | Dakika; Disallow’ları tekrarla |
| 5 | security.txt | Düşük | **P3** | Contact = `vedatgunenn@gmail.com` veya güvenlik alias |
| 6 | PSI Performance 71 | CWV/UX | **P1** | Outrun skoruna az girer; LCP lab ~5.4s — lead için brief’teki SPF’den **daha önemli** olabilir |
| — | SVG favicon + manifest | Low | **P3** | |
| — | 304 conditional | Low | **P3** | Vercel/CDN davranışı; zorla kırma |
| — | MTA-STS | Email Low | **P3 / atla** | SPF/DMARC yokken erken |
| — | `knowsAbout` | Low (vendor teyidi yok) | **P2** | Gerçek konular: ev/ofis/inşaat sonrası, Sarıyer, Zekeriyaköy |
| — | `hasOfferCatalog` / `makesOffer` | Low | **P2 dikkat** | Hizmet adı OK; **kesin TL / AggregateRating yok** (GSC recovery) |

---

## 3. “Passing — dokunma” listesi (brief)

HTTPS, title, meta, OG, Twitter, robots meta, JSON-LD (temel), image, H1, indexability, internal links, URL, 404, sitemap, **llms.txt**, AI bot permissions, citability content, breadcrumbs, blog signals, **Review/Rating Schema** (geçiyor = şu an sorun işaretlenmemiş), video/event N/A tarzı…

**Yorum:** Review/Rating’in “passing” olması yeni AggregateRating ekle demek değil. AGENTS: self-serving AggregateRating **ekleme**.

Consent Mode info: denied defaults — legal/consent stack; skor değil; kör değiştirme.

---

## 4. Brief’in zayıf noktası (ne söylemiyor?)

1. Maps **17 yorum** vs rakipler 60–140  
2. Money page CTR / blog seyreltme  
3. YouTube iş videosu / off-site entity  
4. Domain geneli duplicate (Advanced Check yok)  
5. Rakip stuffed GBP / doorway — kopyalama yok  

→ Brief = “teknik A’yı 97’ye çıkar”; iş hedefi = “öneril + lead”.

---

## 5. Uygulama paketi (onaylıysa)

### Paket A — hızlı / düşük risk (kod)
1. `robots.txt`: `Claude-SearchBot` (+ mevcut Disallow tekrarı)  
2. `knowsAbout` (doğrulanmış konular) root/org schema  
3. `hasOfferCatalog`: 7 seed hizmet adı, fiyat yok  
4. İsteğe bağlı: `public/.well-known/security.txt` + route  
5. SVG favicon + `manifest.webmanifest` (P3)

### Paket B — DNS (panel, kod değil)
1. SPF (gerçek mail sağlayıcı — örn. Google/Workspace veya kullandığınız SMTP)  
2. DMARC `p=none` + rua  
3. MTA-STS sonra

### Paket C — performans (ayrı audit)
1. Anasayfa LCP: hero image, font, JS  
2. `perf:check` / Speed Insights field

### Paket D — CSP
1. Neden canlı header boş? (`headers()` deploy, Vercel override, path mismatch)  
2. Report-Only → enforce; **gevşetmeden** önce gerekçe (AGENTS §11)  
3. Brief’teki nginx `default-src 'self'` örneği **Next/GA/Blob/Cloudinary’yi kırar** — birebir yapıştırma

---

## 6. Sonuç

| Soru | Cevap |
|------|--------|
| Brief doğru mu? | Evet — Outrun A/94 ile uyumlu |
| Hepsini şimdi yap? | Hayır — email/security polish ≠ AI öneri |
| En değerli brief maddeleri | **CSP gerçek export**, **Claude-SearchBot**, **PSI/LCP**, SPF/DMARC |
| En aldatıcı madde | Priority #1–2’yi SEO P0 sanmak |
| Agent talimatı | “Fix every” → **AGENTS filtreli** uygula |

Tam UI analizi: `docs/outrun-geo-check-8cbf3569-2026-12-04.md`

---

## 7. Uygulama (2026-12-04 kod)

| Madde | Durum |
|-------|--------|
| CSP on `/:path*` (+ GA/Vercel/Dexter allowlist) | **Kod** — deploy sonrası canlı header doğrula |
| Claude-SearchBot in robots | **Kod** |
| Organization `knowsAbout` + `hasOfferCatalog` (fiyat/rating yok) | **Kod** |
| `/.well-known/security.txt` | **Kod** (`public/`) |
| SVG favicon + `manifest.webmanifest` | **Kod** |
| SPF / DMARC | **DNS panel** — `docs/dns-spf-dmarc-checklist-2026-12-04.md` |
| MTA-STS / HTML 304 | Bilinçli **atlandı** (düşük değer / erken risk) |
| PSI LCP 5.4s | Ayrı perf pass — bu turda şişirilmedi |

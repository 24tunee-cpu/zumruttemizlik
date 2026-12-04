# Outrun GEO Checker — Rapor Analizi (`8cbf3569`)

**Kaynak:** https://check.outrun.at/?r=8cbf3569  
**Hedef:** `www.zumrutvaditemizlik.com/` (anasayfa, tek sayfa free check)  
**Tarih (rapor):** 4 Dec 2026 · 11:32 UTC  
**Analiz:** 2026-12-04 · AGENTS üstün · sıralama/AI öneri **garantisi yok**

---

## 1. Tek cümlelik hüküm

Outrun’a göre site **teknik SEO+GEO olarak A (%94)** — blocker yok; AI crawler/okuma yolu açık. Bu skor **“AI seni öneriyor” demez**; yalnızca sayfa + robots/llms/schema/security checklist’inin ağırlıklı geçiş oranıdır. Bizim ~38 AI-öneri skoruyla **çelişmez**: biri on-page hazırlık, diğeri off-site entity + yorum + retrieval.

---

## 2. Skor özeti

| Metrik | Değer |
|--------|------:|
| **SEO & GEO grade** | **A · 94%** (186 / 197 pts) |
| Blocker | **0** |
| SEO Fundamentals | **98%** (86/88) · A |
| GEO & AI Readiness | **95%** (36/38) · A |
| Structured Data | **100%** (16/16) · A |
| Technical & Security | **87%** (48/55) · B |
| Email Security | **0%** · F — **skora dahil değil** |

Araç dili: *“In great shape. Nothing blocks search engines or AI assistants from reading this page.”*

---

## 3. Araç ne ölçüyor / ne ölçmüyor?

### Ölçüyor (free check)
- Tek URL HTML + HTTP headers  
- Site genel: `robots.txt`, `sitemap.xml`, `llms.txt`  
- JSON-LD parse / tip / entity alanları  
- Güvenlik header, cache, favicon/manifest, email DNS (ayrı)

### Ölçmüyor (önemli)
- Maps yorum hacmi / GBP prominence  
- Reddit/YouTube/citation  
- Para sayfa CTR / GSC  
- “ChatGPT seni öneriyor mu?” (Advanced Domain Check “coming soon”)  
- Domain geneli duplicate / semt thinness  

→ Rakip batch’te Güldal/Hassas’ın önde olduğu sütunlar burada **görünmez**.

---

## 4. Priority fixes (rapor sırası)

| # | İş | Etki | Puan | AGENTS / ZVT notu |
|---|-----|------|------|-------------------|
| 01 | `robots.txt`’e **Claude-SearchBot** explicit group | Medium | +~1 → ~95.4% | Dakikalar; GPTBot/ClaudeBot zaten var — eksik isim |
| 02 | `/.well-known/security.txt` | Medium | +~1 → ~96.4% | SEO/AI citability değil; güvenlik hijyeni |
| 03 | CSP header “present” fail | Medium | +~1 → ~97.5% | **Kodda CSP var** (`next.config.ts`) — canlı header teyidi gerekir; checker false/edge olabilir |

### Email (skor dışı, Severe)
| # | İş | Not |
|---|-----|-----|
| E1 | SPF TXT kök domain | Domain spoofing riski; AI sıralama değil |
| E2 | DMARC `_dmarc` | Aynı |
| — | MTA-STS | Email; düşük öncelik SEO açısından |

---

## 5. Polish (Low · 5 pts)

1. SVG favicon (`type=image/svg+xml`)  
2. `<link rel="manifest">`  
3. Conditional request → **304**  
4. Org schema’da **`knowsAbout`** array  
5. **`hasOfferCatalog` / `makesOffer`** (en az bir offer)

**AGENTS uyarısı:** Offer/fiyat schema’da kesin TL yazma; “tahmini / keşif sonrası” dili. AggregateRating JSON-LD **ekleme** (GSC recovery).

---

## 6. Full audit fail kategorileri (9)

| Kategori | Alan | Skor | Fail özü |
|----------|------|-----:|----------|
| SPF | Email | 0% | Kayıt yok |
| DMARC | Email | 0% | Kayıt yok |
| Favicons & Manifest | Tech | 67% | SVG favicon + manifest |
| Security Headers | Tech | 80% | CSP “absent” (doğrula) |
| robots.txt | SEO | 83% | Claude-SearchBot adlı değil |
| security.txt | Tech | 0% | Yok |
| MTA-STS | Email | 0% | Yok |
| GEO JSON-LD Quality | GEO | 60% | `knowsAbout` + offer catalog |
| Cache Headers | Tech | 83% | 304 / conditional |

Passing: **23** · N/A/Info: **10** · All categories: **42**

---

## 7. PageSpeed (skor dışı — kritik UX)

| Lab (mobile, simulated) | Değer |
|-------------------------|------:|
| LCP | **5.4 s** (zayıf) |
| CLS | **0** (iyi) |
| FCP | 1.1 s |
| TTFB | 38 ms (iyi) |
| Lab categories | 71 / 97 / 96 / 100 |

**Yorum:** SEO/GEO A iken LCP 5.4s kullanıcı ve Core Web Vitals riski. AI citability’den bağımsız; lead/CWV için P1 aday. Field data (CrUX) bu raporda yok.

---

## 8. Bizim AI-öneri ~38 ile ilişki

| Katman | Outrun | ZVT AI-öneri raporu |
|--------|--------|---------------------|
| Crawler Allow + llms + schema | **A / 94** | Zaten ~90+ |
| Off-site yorum / mention | Yok | Zayıf (~17 yorum) |
| Retrieval / marka | Yok | Zayıf |
| Sonuç | “Sayfa AI-readable” | “AI öneri eşiği aşılmadı” |

**Sonuç:** Bu rapor **P0 teknik GEO’nun büyük ölçüde kapandığını** doğrular. Kalan Outrun puanları çoğunlukla **security.txt / email / polish**. Asıl lead/AI kaldıraçları: yorum, YT iş videosu, money CTR, rezervasyon UX (önceki rakip analizler).

---

## 9. Önerilen aksiyon sırası (ZVT)

| Öncelik | İş | Fayda | Risk | Efor |
|---------|----|-------|------|------|
| P0 (iş) | Organik yorum 30+ | AI/Maps | Düşük | Sürekli |
| P1 (UX) | LCP 5.4s lab → hero/image incele | CWV/lead | Orta | Orta |
| P2 (kolay) | `Claude-SearchBot` robots group | Outrun +1 | Çok düşük | Dakika |
| P2 | SPF + DMARC (DNS) | Email güven | Yanlış kayıt | DNS |
| P3 | security.txt + manifest + SVG favicon | Hijyen / polish | Düşük | Düşük |
| P3 | `knowsAbout` (+ güvenli offer) | GEO polish | Schema drift | Düşük |
| Doğrula | Canlı CSP header | Checker vs kod | CSP kırığı | 5 dk |
| Yapma | AggregateRating; stuffed GBP; doorway | — | Yüksek | — |

---

## 10. Sonuç

Rapor ZVT anasayfası için **üst düzey teknik GEO notu (A/94)** veriyor; blocker yok. Kayıp puanların çoğu **güvenlik/email/polish** — AI “öner” motorunun ana girdileri değil. LCP lab 5.4s skor dışı ama operasyonel olarak daha önemli olabilir. Outrun’u “AI bizi önerecek” diye okuma; “site makine-okunur ve indekslenebilir” diye oku.

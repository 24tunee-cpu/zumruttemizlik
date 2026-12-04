# Claude-SearchBot tarzı eksik audit (Outrun + canlı + kod)

**Tarih:** 2026-12-04  
**Soru:** “Bunlar gibi (Claude-SearchBot) daha eksik var mı?”  
**Yöntem:** Outrun methodology 186 check · canlı `zumrutvaditemizlik.com` probe · lokal kod (henüz deploy edilmemiş diff) · AGENTS  
**Garanti yok.**

---

## 1. Tek cümlelik hüküm

Evet — Claude-SearchBot tipi “**ikiz token / yarım liste / kodda var canlıda yok**” boşlukları var. En büyük küme: **AI crawler ikizleri**, **Organization `knowsAbout`/`hasOfferCatalog`**, **CSP/security/manifest (kod yazıldı, prod’da 404/boş)**, **DNS SPF/DMARC**, **off-site entity (yorum/env URL)**. Outrun A/%94’ü bozanların çoğu deploy + DNS; AI öneriyi bozanlar off-site.

---

## 2. “Claude-SearchBot tipi” ne demek?

| Kalıp | Anlam | Örnek |
|-------|--------|--------|
| **A. İkiz UA** | Eğitim token var, arama/user token yok | Applebot-Extended var → **Applebot** yok (canlı) |
| **B. Outrun üçlüsü** | Named-explicit puanı | OAI + Perplexity var → **Claude-SearchBot** yok (canlı) |
| **C. Schema yarım** | Alan LocalBusiness’ta, Organization’da yok | `knowsAbout` LB’de var → **Org’da yok** (canlı) |
| **D. Kod ≠ prod** | Repo düzeltti, Vercel eski | security.txt / CSP / favicon.svg **canlı 404/boş** |
| **E. Env/graph** | Kayıt var, URL graph’ta yok | Bing/Yandex “kayıtlı” → env/sameAs **pending** |
| **F. Bilinçli N/A** | Çok dilli / MTA-STS / humans | ZVT TR-only → hreflang zorunlu değil |

---

## 3. Canlı probe (2026-12-04, deploy öncesi)

| Kaynak | Canlı durum |
|--------|-------------|
| `/robots.txt` Claude-SearchBot | **Yok** |
| DuckAssistBot / Amzn-SearchBot / Claude-User / … | **Yok** |
| Applebot (tek başına) | **Yok** — yalnızca `Applebot-Extended` (substring tuzak) |
| OAI-SearchBot / PerplexityBot / GPTBot | Var |
| Organization `knowsAbout` | **Yok** (LB’de var) |
| `hasOfferCatalog` | **Yok** |
| `/.well-known/security.txt` | **404** |
| `/manifest.webmanifest` / `/favicon.svg` | **404** |
| CSP header | **Boş/yok** |
| `/llms.txt` | 200 OK |
| `/humans.txt` | 404 (Outrun’da zorunlu skor değil) |

→ Lokalda yazılan paket **henüz prod’a çıkmamış**.

---

## 4. Matris — Claude-SearchBot benzeri gap’ler

### 4.1 robots / AI crawler (tip A–B)

| Eksik (canlı) | Tip | Outrun ağırlık | Kodda şimdi? | Not |
|---------------|-----|----------------|--------------|-----|
| Claude-SearchBot | B | **Medium (named)** | Evet | Asıl puan kaybı |
| Applebot | A | Low (crawl allow; * ile zaten allow) | Evet | Extended ≠ Applebot |
| DuckAssistBot | B-like | Low | Evet | |
| Amzn-SearchBot | B-like | Low | Evet | Amazonbot ≠ search |
| Claude-User / Perplexity-User / Amzn-User | A | Info | Evet | User fetch |
| MistralAI-* / Exa / Diffbot / meta-webindexer | B-like | Yok/Low | Evet | Genişletilmiş Allow |
| YandexBot | — | Yok | Evet | Citation |

**Zaten iyi:** OAI-SearchBot, PerplexityBot, GPTBot, ClaudeBot, Google-Extended, ChatGPT-User, meta-externalagent, Bingbot, Googlebot.

### 4.2 Schema / GEO JSON-LD (tip C)

| Eksik (canlı) | Tip | Outrun | Kodda? |
|---------------|-----|--------|--------|
| Organization.`knowsAbout` | C | Low GEO polish | Evet (diff) |
| Organization.`hasOfferCatalog` | C | Low (LB’de `makesOffer` var ama checker org/offerCatalog ister) | Evet |
| AggregateRating | — | Passing listede dokunma | **EKLEME** (AGENTS) |
| foundingDate / ISO | — | — | **Uydurma yok** |

### 4.3 Teknik header / dosya (tip D)

| Eksik (canlı) | Tip | Outrun | Kodda? | Aksiyon |
|---------------|-----|--------|--------|---------|
| CSP on HTML | D | Medium | Evet (`/:path*`) | **Deploy** |
| security.txt | D | Medium | Evet `public/.well-known/` | **Deploy** |
| SVG favicon + manifest | D | Low | Evet | **Deploy** |
| HTML 304 | — | Low | Hayır | Atla / CDN |
| COOP/CORP | — | Info | Hayır | Opsiyonel; login kırabilir |
| humans.txt | — | Genelde Info/N-A | Yok | Zorunlu değil |

### 4.4 Email DNS (tip E panel)

| Eksik | Outrun | SEO etkisi | Aksiyon |
|-------|--------|------------|---------|
| SPF | Severe (email ayrı) | Yok | DNS checklist |
| DMARC | Severe (email ayrı) | Yok | DNS checklist |
| MTA-STS | Low email | Yok | SPF/DMARC sonrası |

### 4.5 Off-site / AI öneri (Outrun ölçmez — asıl iş)

| Gap | Kanıt | Öncelik |
|-----|-------|---------|
| Maps yorum 17 vs 60–140 | Rakip batch | **P0 iş** |
| Bing/Yandex URL env | `pending_manual` geo-entity | P1 panel |
| YouTube iş videosu | AI final rapor | P1 |
| Money page CTR | Lead audit | P1 |
| LinkedIn peyzaj dili | AI final | P2 scrub |
| LCP lab ~5.4s | Outrun PSI 71 | P1 perf (ayrı) |

---

## 5. Outrun’da “eksik gibi görünen” ama ZVT’de N/A / yanlış alarm

| Check | Neden dokunma |
|-------|----------------|
| hreflang / x-default | Tek dil TR — multilingual yok |
| humans.txt | SEO/GEO zorunlu değil |
| MTA-STS şimdi | Email stack yokken erken |
| Review AggregateRating ekle | GSC parent_node recovery — yasak |
| Keyword-stuffed GBP / doorway / sahte pin | AGENTS hard-stop |
| “Fix every” AI brief | Agent prompt ≠ anayasa |

---

## 6. Öncelik (doğru sıra)

| # | Ne | Neden |
|---|-----|--------|
| 1 | **Deploy** (robots geniş + CSP + security.txt/humans + org schema + favicon/manifest) | Commit/push sonrası Vercel; Claude-SearchBot tipi gap’ler kapanır |
| 2 | DNS SPF + DMARC | Email Severe; SEO değil ama gerçek güvenlik |
| 3 | Bing/Yandex/Apple URL → env + sameAs | Entity graph |
| 4 | Yorum 30+ / YT / CTR / LCP | AI öneri + lead (Outrun dışı) |
| 5 | humans.txt / COOP / 304 / MTA-STS | İsteğe bağlı polish |

---

## 7. Sonuç

| Soru | Cevap |
|------|--------|
| Claude-SearchBot gibi başka eksik var mı? | **Evet** — ikiz UA’lar, Org schema alanları, deploy edilmemiş dosyalar, DNS, off-site |
| Outrun’u %97’ye ne taşır? | Deploy + (opsiyonel) SPF gösterimi |
| AI öneriyi ne taşır? | Yorum + retrieval + CTR — robots listesi tek başına yetmez |
| Şu an kod hazır mı? | Evet (önceki tur + robots genişletme) — **prod eski** |

İlgili: `docs/robots-ai-crawler-gap-2026-12-04.md` · `docs/outrun-ai-brief-analysis-2026-12-04.md` · `docs/dns-spf-dmarc-checklist-2026-12-04.md`

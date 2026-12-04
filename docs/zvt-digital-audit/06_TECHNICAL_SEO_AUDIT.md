# 06 — Technical SEO denetimi

**Kanıt:** canlı robots/sitemap (2026-12-03), GSC tarama CSV, recovery MD, money page audit JSON.

## 8.1 Tarama ve indeksleme

| Kontrol | Sonuç | Kanıt |
|---------|--------|-------|
| robots.txt | Allow /; Disallow admin/api/login/ara/query/_rsc | Canlı fetch |
| AI bot Allow | GPTBot, ClaudeBot, Perplexity vb. Allow | robots |
| Sitemap index zinciri | Ana + bolgeler + blog + cozumler + geo-sss + galeri + feed | robots |
| Canonical money | Self-canonical (2026-11 audit) | JSON |
| Noindex money | false | JSON |
| 404 crawl payı | **%5.75** | Yanıt tablosu.csv |
| 301 | %1.33 | aynı |
| 200 | %92.84 | aynı |
| `_rsc` / query | Disallow mevcut | robots + recovery |

**P1:** 404 oranı yüksek — hangi URL’ler (eski blog yılı, legacy) GSC örnek link + crawl log ile ayrıştırılmalı (bu export’ta URL listesi sınırlı).

## 8.2 HTML / yapı

- Semantik H1 tek (money örneklem)
- OG: bu turda derin tarama yok
- Görsel: Unsplash uzak URL — LCP riski hipotezi (field CWV yok)
- JS App Router: kritik içerik HTML’de görünüyor (inşaat/Sarıyer fetch) — crawlable **olumlu**

## 8.3 Schema

| Beklenti (AGENTS) | Durum |
|-------------------|--------|
| LocalBusiness/Organization root | Kod tabanı + llms uyumu |
| AggregateRating JSON-LD | Bilinçli yok (GSC parent_node recovery) |
| FAQPage | Sayfa FAQ’ları var — rich result uygunluğu panelde boş export |
| NAP tutarlılığı | Ferahevler Şen Aydın No:10 — canlı sayfa + llms **uyumlu** |

Çelişen fiyat aralıkları schema değil içerik sorunu (CRO).

## 8.4 Core Web Vitals

| Veri | Durum |
|------|--------|
| Field (CrUX/GSC) | **Yok** bu pakette |
| Lab | Bu tur koşturulmadı |
| Crawl TTFB proxy | Ortalama yanıt ~yüzlerce ms (tarama grafiği) — kaba |

**Sonuç:** CWV hakkında kesin Pass/Fail **yok**. Stok görsel + JS yükü izleme önerilir.

## 8.5 Güvenlik

- HTTPS varsayılan (canlı www)
- Mixed content: örneklemde tespit yok
- Form/PII: test gönderimi yapılmadı (yasak)

## Öncelikli teknik bulgular

1. **TECH-001** Crawl 404 %5.75 — DOĞRULANDI (oran); URL listesi İNCELENMELİ  
2. **TECH-002** Ölçekli blog URL envanteri — indeks bütçesi baskısı hipotezi (GÜÇLÜ)  
3. **TECH-003** CWV field eksik — VERİ EKSİK  

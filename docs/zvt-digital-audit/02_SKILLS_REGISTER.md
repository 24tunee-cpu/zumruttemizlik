# 02 — Agent Skills kaydı

**Politika:** Yeni uzak skill kurulumuna gerek yok; projede ve user-global’de ZVT pack + Garrett playbook zaten var. AGENTS.md §0 üstün. Ücretli MCP açılmadı.

## Değerlendirme özeti

| Kategori | Kullanılan skill / kaynak | Kurulum | Kullanım bu auditte |
|----------|---------------------------|---------|---------------------|
| SEO OS orkestrasyon | `zvt-seo-os` | Mevcut (`.cursor/skills`, user store) | İş akışı sırası |
| GSC | `zvt-gsc-ops` (+ recipes disiplini) | Mevcut | CSV CTR/sorgu/sayfa |
| GA4 | `zvt-ga4-ops` | Mevcut | Lead/kanal/landing |
| Site / page audit | `zvt-site-audit`, `zvt-page-audit` | Mevcut | Önceki JSON + canlı fetch |
| GEO | `zvt-geo-audit`, `_thesmoke-geo/*` | Mevcut | llms.txt, citability bağlam |
| Local SEO | `zvt-local-seo`, `zvt-garrett-dispatch` | Mevcut | NAP/GBP checklist (panel yok) |
| SEO beast / anti-pattern | `zvt-seo-beast` | Mevcut | Doorway/peyzaj/rating yasakları |
| Change validate | `zvt-change-validate` | Mevcut | Recovery baseline referans |
| Ads (bağlam) | `zvt-google-ads-os` | User store | Lead kriz bağlamı; Ads skorlanmadı |
| Genel SEO audit | `.agents/skills/seo-audit` | Mevcut | Referans |
| Keyword volume tool | Semrush/Ahrefs skills | User-global | **Kullanılmadı** (API/ücret; hacim uydurma yok) |

## Güvenlik

| Madde | Sonuç |
|-------|--------|
| Yeni bilinmeyen GitHub skill | Kurulmadı |
| Ücretli LocalSEOData / MCP | Kapalı |
| Secret / .env okuma | Yapılmadı |
| Canlı kod değişikliği | Yasak — uyuldu |

## Kurulamayan / bilinçli atlanan

| İhtiyaç | Gerekçe |
|---------|---------|
| Resmî GSC MCP | Google resmi yok; CSV yeterli |
| analytics-mcp | Credential; kullanıcı onayı yok |
| Keyword hacim API | Ücret/anahtar; GSC gösterim proxy kullanıldı |

## Sonuç

Skills “kurulmuş gibi” şişirilmedi. Analiz = mevcut ZVT skill disiplini + `audit-data` kanıtı + canlı salt-okunur fetch.

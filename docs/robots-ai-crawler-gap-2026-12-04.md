# robots.txt AI crawler gap — 2026-12-04

**Kaynak:** Outrun methodology · OpenAI · Anthropic · Perplexity · SEJ Nov 2026 list  
**Politika:** Arama + user-fetch + eğitim/grounding **Allow**; admin/api aynı Disallow.

## Outrun’un “named explicitly” kontrolü

Yalnızca şunların **kendi grubunda isimlenmesi** puanlanır:

| UA | Önce | Sonra |
|----|------|-------|
| OAI-SearchBot | Vardı | Vardı |
| Claude-SearchBot | **Eksikti** | Eklendi |
| PerplexityBot | Vardı | Vardı |

## Bu turda eklenen diğer eksikler

| UA | Rol | Neden |
|----|-----|--------|
| Applebot | Apple arama | Önceden yalnız `Applebot-Extended` (eğitim token) vardı |
| DuckAssistBot | DuckDuckGo AI answers | Outrun Low crawl check |
| Amzn-SearchBot | Amazon search | Outrun Low; `Amazonbot` ≠ search |
| Claude-User | Claude user fetch | Anthropic resmi |
| Perplexity-User | Perplexity user fetch | Perplexity resmi |
| Amzn-User | Amazon user fetch | SEJ 2026 |
| MistralAI-User / Index / Training | Mistral | Resmi robots dokümantasyonu |
| meta-webindexer / meta-externalfetcher | Meta AI | Index + user fetch |
| ExaSearchBot / Diffbot | Place/KG discovery | Yerel RAG yüzeyleri |
| Google-Agent / Google-CloudVertexBot | Google AI fetch | Resmi token |
| OAI-AdsBot | ChatGPT ads LP | Zararsız Allow |
| Yandex / YandexBot | Yandex | Citation kayıtlı |
| facebookexternalhit / Facebot | Sosyal önizleme | Paylaşım |
| bingbot (küçük harf) | Bing | Bazı eşleşmeler |

## Bilinçli eklenmeyenler

- Her bilinmeyen scraper UA’sı (gürültü)  
- “Tüm internet botları” spam listeleri  
- GPTBot/ClaudeBot **Disallow** (biz Allow politikası)

## Doğrulama

Deploy sonrası: `https://www.zumrutvaditemizlik.com/robots.txt` içinde `Claude-SearchBot`, `Applebot`, `DuckAssistBot`, `Claude-User` satırları görünmeli.

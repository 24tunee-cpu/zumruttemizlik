---
name: zvt-ai-recommend-gap
description: >-
  Deep diagnosis of why ChatGPT/Perplexity/Gemini/AI Overviews do not recommend
  ZVT. Separates on-site AI-ready hygiene from off-site entity/mention/review
  gaps. Use for “yapay zeka önermiyor”, AI visibility, GEO recommendation gap.
  AGENTS üstün; llms ≠ citation sihri; sahte mention/yorum yasak.
---

# zvt-ai-recommend-gap

Anayasa: `AGENTS.md`. Tamamlayıcı: `zvt-geo-audit`, `zvt-llms-hygiene`, `geo-brand-mentions`, `geo-citability`.

## Çekirdek insight

**Öneri ≠ crawl erişimi.** Site `robots` Allow + mükemmel `llms.txt` olsa bile modeller yerel firma önerirken **Maps yorum hacmi, place kategori doğruluğu, Reddit/YouTube mention, Bing/Apple citation, rakip RAG** ister.

## Pipeline

```text
1. robots.txt AI bot Allow?
2. geo:validate-llms + seo:geo-audit
3. Canlı llms / identity NAP
4. Web: marka exact + Reddit + YouTube (ücretli MCP yok)
5. Place aggregator kategori (peyzaj/dry cleaner?)
6. GSC marka sorguları (varsa)
7. GEO_CITATION_PROMPTS → Admin mention skor (manuel)
8. Rapor: P0–P3 + 90g plan · garanti yok
```

## Skor boyutları (0–100 tahmin)

Crawler · On-site NAP/llms · Citability · Maps review volume · Bing/Apple · Reddit · YouTube · Wikipedia · LinkedIn · Place accuracy · Brand search · Competitive RAG share → birleşik **AI-öneri hazırlık**.

## Hard stops

- Mention farm / PBN / sahte forum / sahte yorum  
- “llms yaz = ChatGPT önerir”  
- Wikipedia notability uydurma  
- Ücretli MCP onaysız  
- Push/deploy kullanıcı istemeden  

## ZVT P0 checklist (tekrarlayan)

- [ ] GBP Peyzaj/Tekne scrub  
- [ ] Yanlış place kategori (Exa vb.)  
- [ ] Yorum 12 → 30+ organik  
- [ ] Bing Places + Apple Connect URL  
- [ ] Prompt bankası baseline  

## Çıktı şablonu

```text
Hüküm: …
Birleşik skor: ~/100
P0: …
P1: …
Yeşil (azalan getiri): …
90g plan: …
Garanti yok
```

Referans (nihai): `docs/ai-recommend-final-2026-12-04.md`  
Eski (kısmen yanlış varsayım): `docs/ai-recommend-gap-analysis-2026-12-04.md`

**Doğrulanmış varlık (2026-12-04):** YouTube @zumrutvaditemizlik · FB/IG/Pinterest/LinkedIn · Bing+Yandex kayıtlı · GBP 4.9·17 · Peyzaj/Tekne kaldırıldı (tekrar etme).  
**Kalan gap:** sameAs/trust deploy · YT hizmet videosu · para CTR · yorum 30+ · LinkedIn peyzaj dili scrub.

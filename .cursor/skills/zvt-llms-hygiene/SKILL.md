---
name: zvt-llms-hygiene
description: ZVT llms.txt / llms-full.txt anti-halüsinasyon bakımı — NAP sync, yasaklı iddia scrub, kök→public, offtopic inventory filtresi. Sıralama/citation sihri değil.
---

# zvt-llms-hygiene

Anayasa: kök `AGENTS.md` üstün. Bu skill `geo-llmstxt` + `zvt-geo-audit` tamamlayıcısıdır.

## Ne zaman

- `llms.txt` / `llms-full.txt` / `identity.json` düzenleme
- AI tarama / AEO / “llms mükemmelleştir” istekleri
- NAP veya hizmet listesi değişince

## Hard stops (ASLA)

- `15+ yıl`, `5000+ müşteri`, `foundingDate` / kuruluş yılı uydurma
- Peyzaj / bahçe mimarlığı; tekne temizliği (site hizmeti değil)
- Sahte şube, sahte yorum, kesin fiyat
- Offtopic/gündem bloglarını `llms-full` içine dump
- llms’yi Google ranking veya AI citation garantisi diye satma
- Ücretli MCP / push / deploy kullanıcı istemeden

## Kaynak gerçeği

| Dosya | Rol |
|-------|-----|
| kök `llms.txt` / `llms-full.txt` | **Kaynak** — düzenle burayı |
| `public/llms*.txt` | Canlı (Vercel/Netlify static) — `npm run llms:sync` ile kökten kopyala |
| `src/config/site-contact.ts` | NAP tek kaynak |
| `public/identity.json` | Makine kimlik; NAP ile hizalı tut |
| `/llms-inventory.txt` | Canlı blog/GEO envanter (DB); full’e uzun liste gömme |

## İş akışı

1. `site-contact.ts` + `trust-signals.ts` oku — iddia uydurma.
2. Kök `llms.txt` (kısa, Services/Docs, NAP, yasaklar) ve `llms-full.txt` (protokol) güncelle.
3. `npm run llms:sync` (kök → public).
4. İsteğe bağlı DB: `npm run llms:inventory` (yalnız temizlik niyeti, max 40).
5. `npm run geo:validate-llms` (+ `seo:gates` büyük değişiklikte).
6. Commit/push yalnız açık talepte.

## Format (kısa dosya)

- H1 marka + `>` açıklama (~200 karakter)
- `## Services` — 7 para hizmet URL
- `## Docs` — money + semt landing (yalnız `NEIGHBORHOOD_LANDINGS`)
- Yasak listesi açık yazılsın (15+/5000+/peyzaj/tekne/foundingDate)

## Doğrulama checklist

- [ ] kök === public (`llms:sync` sonrası)
- [ ] Telefon/adres = `site-contact`
- [ ] Google 4.9 · 12 yorum dışında uydurma trust yok
- [ ] Semt: zekeriyakoy, maslak, tarabya, bahcekoy, uskumrukoy (+ derin pair’ler)
- [ ] `llms-full` blog bölümü pointer + temizlik filtresi; pet/kahve/anaokulu yok
- [ ] `geo:validate-llms` geçti

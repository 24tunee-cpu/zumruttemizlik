# 05 — Öncelikli sayfa uygulama kartları

Performans: GSC Son 16 ay Web (`page_performance`). Title/H1: canlı fetch veya 2026-11 money audit. **Uygulama yok.**

---

## Kart A — `/`

| Alan | Değer |
|------|--------|
| Amaç | Marka + Sarıyer/Zeker giriş + fiyat aracı |
| Hedef | İstanbul/Sarıyer temizlik arayan |
| GSC | 73 tık / 2043 imp / CTR%3.57 / poz~3.6 |
| GA4 28g | En çok görüntülenen; önemli faaliyet göreli iyi |
| Title (audit) | İstanbul Temizlik Şirketi \| Sarıyer & Zekeriyaköy |
| Sorun | Güçlü; fiyat SSS alt sayfalarda çelişki yansır |
| Öneri | Fiyat tek kaynak sonrası home calculator zaten pricing.ts kullanır — FAQ ile hizala |
| Öncelik | P1 (koru+fiyat bağımlı) |
| Kabul | Fiyat bandı tek kaynak; CTR izleme |

## Kart B — `/hizmetler/insaat-sonrasi-temizlik`

| Alan | Değer |
|------|--------|
| Amaç | HT inşaat/tadilat/teslim lead |
| GSC | **0 tık / 43 imp / poz~31** |
| Blog kannibal | `/blog/insaat-sonrasi-temizlik-fiyatlari-2026` 8/1117 |
| Title | İnşaat Sonrası Temizlik İstanbul \| Fiyat & Teslim |
| H1 | İnşaat Sonrası Temizlik — İstanbul |
| Kalite | Operasyonel içerik OK; Unsplash stok |
| CTA | Var |
| Sorun | Organik keşif blog’da; hizmet görünmez; poz derin |
| Öneri | Title/H1’e tadilat/teslim/fiyat niyeti; blog→hizmet köprü+snippet; iç link hub’lardan; stok→gerçek foto |
| KW kümesi | inşaat sonrası temizlik, tadilat sonrası, kaba/ince, fiyat, sıfır daire |
| Öncelik | **P0/P1** |
| Kabul | Blog’dan görünür köprü; 30g hizmet tık>0 hedef metodolojik (garanti yok) |
| Zorluk | Orta |

## Kart C — `/bolgeler/sariyer`

| Alan | Değer |
|------|--------|
| Amaç | İlçe hub / şirket niyeti |
| GSC | Bölge tipi toplam zayıf; hub ayrı satır Phase1’de düşük |
| Sorun | FAQ **750–1200 TL** vs `pricing.ts` 3500–4500 |
| Öneri | FAQ `geo-district-faqs` → pricing kaynağı; “temizlik şirketi” niyeti güçlendir |
| Öncelik | **P0** (fiyat) + P1 CTR |
| Bağımlılık | Fiyat politikası onayı |
| Kabul | Canlı FAQ bandı = pricing.ts; çelişki yok |

## Kart D — `/bolgeler/sariyer/zekeriyakoy`

| Alan | Değer |
|------|--------|
| GSC sayfa | 3 tık / 165 imp |
| Sorgu | zekeriyaköy temizlik şirketi 0/130 poz~41 |
| Niyet | Şirket/firma + villa |
| Öneri | H1/title “temizlik şirketi / villa”; yalnız title yetmez — intro + güven + villa checklist |
| Öncelik | P1 |
| Kabul | Title/H1 şirket niyeti; FAQ fiyat hizalı |

## Kart E — Maslak

| URL adayları | `/bolgeler/sariyer/maslak`, ofis pair, Sarıyer hub |
| Sorgu | maslak temizlik şirketi 0/149 poz~25; firmaları 0/82 |
| SERP URL | Inspection yok — **hangi URL gösteriliyor bilinmiyor** |
| Öneri | Önce GSC sayfa×sorgu (panel) ile URL eşle; sonra o URL’de şirket/ofis niyeti |
| Öncelik | P1 |
| Durum | **EK BİLGİ GEREKLİ** (URL Inspection / pages report filter) |

## Kart F — `/fiyat-hesaplama`

| GSC | 11/507 CTR%2.17 poz~17 |
| Kaynak | `pricing.ts` — tutarlı |
| Sorun | CTR; event generate_lead şişmesi |
| Öneri | Snippet CTR; ölçüm taksonomi; WA sonrası net |
| Öncelik | P1 |

## Kart G — İnşaat fiyat blog

| URL | `/blog/insaat-sonrasi-temizlik-fiyatlari-2026` |
| GSC | 8/1117 CTR%0.72 poz~7.8 |
| Öneri | HİZMETE BAĞLA; meta CTR; kannibal azalt |
| Öncelik | P1 |
| Silme | **Önerilmez** — ticari gösterim yüksek |

## Kart H — Ofis / cam

| Ofis hizmet | 0/37 — İYİLEŞTİR P1-P2 |
| Cam hizmet | 0/140 — İYİLEŞTİR; Sarıyer cam pair CTR |
| Ofis fiyat blog | Yüksek gösterim Phase1 — HİZMETE BAĞLA |

## Ortak kabul kriterleri

- Fiyat ifadeleri tek kaynak  
- En az 1 birincil CTA (Ara/WA/randevu) above-the-fold mantığı  
- Stok hero’da Unsplash → gerçek foto planı (P2)  
- type-check + görsel QA uygulama fazında  

# 12 — Master bulgular ve öncelikler

**Skor:** `(Ticari×0.35 + SEO×0.25 + Aciliyet×0.20 + Kanıt×0.20) × 20`  
Zorluk ayrı. P0 uzman override ile.

| ID | Bulgu | Kanıt | T | S | A | K | Skor | Zorluk | Öncelik | Kanıt durumu |
|----|-------|-------|--:|--:|--:|--:|-----:|-------:|---------|--------------|
| CRO-001 | Fiyat aralığı çelişkisi (SSS vs fiyat sayfası) | Canlı Sarıyer FAQ vs /fiyat-hesaplama | 5 | 3 | 5 | 5 | 92 | 2 | **P0** | DOĞRULANDI |
| GA4-001 | Lead/key event ölçümü yok veya 0; kör uçuş | Potansiyel müşteri 0; generate_lead görünmüyor | 5 | 2 | 5 | 4 | 84 | 2 | **P0** | GÜÇLÜ BULGU |
| GSC-001 | Blog tık baskın; hizmet sayfaları ~6 tık | analysis_summary by_page_type | 5 | 5 | 4 | 5 | 96 | 3 | **P0** | DOĞRULANDI |
| GSC-002 | Alakasız gündem içerik ölçeği (niyet kirliliği) | 81 offtopic sayfa; 102 sorgu | 4 | 4 | 4 | 5 | 84 | 3 | **P1** | DOĞRULANDI |
| GSC-003 | Yerel “şirket” sorguları 0 CTR (Maslak/Zeker) | Sorgular.csv | 5 | 4 | 4 | 5 | 92 | 2 | **P1** | DOĞRULANDI |
| GSC-004 | İnşaat fiyat blog yüksek gösterim, düşük CTR; hizmet kannibal | 1117 imp %0.72 | 5 | 4 | 3 | 5 | 86 | 2 | **P1** | DOĞRULANDI |
| TECH-001 | Crawl 404 oranı %5.75 | Yanıt tablosu | 3 | 4 | 3 | 5 | 74 | 3 | **P1** | DOĞRULANDI (oran) |
| LOCAL-001 | GBP kategori/hizmet (Peyzaj/Tekne) panel doğrulanmadı | AGENTS checklist | 4 | 4 | 4 | 2 | 72 | 1 | **P1** | VERİ EKSİK |
| ADS-001 | Paid hacim düşük (6 yeni); Ads live/kalite belirsiz | GA4 kanal; önceki Editor sorunları | 5 | 2 | 5 | 3 | 80 | 3 | **P0** | GÜÇLÜ BULGU |
| CRO-002 | Stok Unsplash — premium HT algısı zayıf | İnşaat sayfa fetch | 3 | 2 | 2 | 5 | 58 | 2 | **P2** | DOĞRULANDI |
| GA4-002 | Admin sayfası analytics’te | Rapor anlık görüntüsü | 2 | 1 | 2 | 4 | 42 | 1 | **P2** | DOĞRULANDI |
| GEO-001 | Fiyat entity çelişkisi AI alıntı riski | CRO-001 ile bağlı | 3 | 3 | 3 | 4 | 64 | 2 | **P2** | GÜÇLÜ BULGU |
| TECH-002 | CWV field yok | Envanter | 2 | 3 | 2 | 5 | 58 | 2 | **P3** | VERİ EKSİK |
| SEO-001 | Marka sorgu çok zayıf | 1 tık / 29 imp | 2 | 2 | 1 | 4 | 44 | 3 | **P3** | DOĞRULANDI |
| CONT-001 | Brief’te bahçe düzenleme; operasyonda yok | Kullanıcı brief vs AGENTS | 4 | 2 | 3 | 5 | 70 | 1 | **P1** | DOĞRULANDI (çelişki) |

## Dağılım

| Öncelik | Adet (bu listede) |
|---------|------------------:|
| P0 | 4 |
| P1 | 6 |
| P2 | 3 |
| P3 | 2 |

## Tekrar sayma notu

Aynı kök sorun (ölçüm, niyet kirliliği, para sayfa zayıf) tek ID altında; raporlarda tekrar anlatım referans içindir.

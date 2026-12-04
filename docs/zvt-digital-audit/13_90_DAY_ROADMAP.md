# 13 — 90 günlük yol haritası

Uygulama bu auditte **yapılmadı**. Onay sonrası geliştirme görevleri.

## İlk 7 gün

| ID | Görev | Öncelik | Etki | Zorluk | Bağımlılık | Kabul kriteri | KPI |
|----|-------|---------|------|--------|------------|---------------|-----|
| D01 | GA4’te tel/WA/randevu/`generate_lead` key event doğrula; test tık kaydı | P0 | 5 | 2 | GA4 erişim | DebugView’da event; key event işaretli | GA4-001 kapanış |
| D02 | Ads: harcama/tık/arama terimi 14g; Presence only; HT kampanya canlı mı? | P0 | 5 | 2 | Ads erişim | Canlı kampanya listesi + search terms CSV | ADS-001 |
| D03 | Sarıyer/FAQ vs `/fiyatlar`/`fiyat-hesaplama` fiyat bandını tek kaynağa hizala (plan + onaylı patch) | P0 | 5 | 2 | İçerik onay | Çelişen aralık kalmadı | CRO-001 |
| D04 | GBP: Peyzaj/Tekne kategori kontrol + kaldır | P1 | 4 | 1 | GBP panel | Kategori listesi screenshot | LOCAL-001 |
| D05 | GSC 404 URL örneklerini listele (Coverage/örnek link) | P1 | 3 | 2 | GSC | 404 top URL tablosu | TECH-001 |

## İlk 30 gün

| ID | Görev | Öncelik | Etki | Zorluk | Bağımlılık | Kabul kriteri | KPI |
|----|-------|---------|------|--------|------------|---------------|-----|
| D06 | `/hizmetler/insaat-sonrasi-temizlik` + Sarıyer pair: title/H1/CTR brief → onaylı meta | P1 | 5 | 2 | D03 | GSC 14g CTR↑ veya tık↑ (garanti yok) | GSC-001/004 |
| D07 | İnşaat fiyat blog → hizmet/randevu köprü + snippet | P1 | 4 | 2 | D06 | İç link + meta canlı | GSC-004 |
| D08 | Maslak/Zeker “temizlik şirketi” niyeti hub/semt | P1 | 5 | 2 | — | Title/H1 niyet eşleşmesi | GSC-003 |
| D09 | Alakasız blog envanteri: noindex veya köprü+prune kuyruğu (onaylı) | P1 | 4 | 3 | İçerik politika | Liste + ilk 20 işlem | GSC-002 |
| D10 | Fiyat aracı `calculator_*` + CTA event | P1 | 4 | 2 | D01 | Event sayacı >0 test | CRO-005 |
| D11 | Ads search terms negatif + HT bid (skills) | P0 | 5 | 3 | D02 | Wasted spend↓ | ADS-001 |

## İlk 60 gün

| ID | Görev | Öncelik | Etki | Zorluk | Bağımlılık | Kabul kriteri | KPI |
|----|-------|---------|------|--------|------------|---------------|-----|
| D12 | Villa/Zekeriyaköy içerik derinliği (özgün operasyon) | P2 | 4 | 3 | Foto | Unique sections | Local |
| D13 | Cam/dış cephe pair CTR turu | P2 | 3 | 2 | D06 | CTR gap listesinde iyileşme izle | GSC |
| D14 | 404 kalıcı redirect/repair | P1 | 3 | 3 | D05 | Crawl 404 oranı↓ | TECH-001 |
| D15 | Gerçek iş foto galeri → money LP | P2 | 3 | 2 | Sahadan foto | Unsplash oranı↓ | CRO-002 |
| D16 | İç trafik filtresi (admin) | P2 | 2 | 1 | GA4 | Admin session ayrıştı | GA4-002 |

## İlk 90 gün

| ID | Görev | Öncelik | Etki | Zorluk | Bağımlılık | Kabul kriteri | KPI |
|----|-------|---------|------|--------|------------|---------------|-----|
| D17 | 90g GSC/GA4 yeniden ölçüm vs bu baseline | P1 | 4 | 2 | D01–16 | Delta raporu | KPI plan |
| D18 | Outreach: müteahhit/site yönetimi listesi (10+) | P1 | 5 | 3 | Operasyon | 10 temas kaydı | CRM |
| D19 | İkinci optimizasyon: kalan CTR gap top 20 | P2 | 3 | 2 | D17 | Yeni backlog | GSC |
| D20 | GEO: llms + fiyat entity sync | P2 | 2 | 1 | D03 | llms tarih + tutarlı band | GEO |

## İlk 10 iş (sıralı cevap)

1. D01 ölçüm  
2. D02 Ads teşhis  
3. D03 fiyat tutarlılığı  
4. D04 GBP kategori  
5. D11 Ads temizlik/HT  
6. D06 inşaat+Sarıyer para sayfa CTR  
7. D08 Maslak/Zeker şirket niyeti  
8. D07 blog→hizmet köprü  
9. D09 alakasız blog prune planı  
10. D18 doğrudan B2B outreach  

Bu 10’lu “bugün itibarıyla” ticari öncelik sırasıdır.

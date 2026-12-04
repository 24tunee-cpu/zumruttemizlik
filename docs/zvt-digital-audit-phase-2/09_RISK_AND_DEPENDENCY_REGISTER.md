# 09 — Risk ve bağımlılık kaydı

| ID | Risk | Etki | Olasılık | Bağımlılık / tetik | Azaltma |
|----|------|------|----------|-------------------|---------|
| R1 | Yanlış fiyat bandı yayınlama | Güven/lead kaybı | Orta | PRICE-001 sahibi onayı | Onay olmadan merge yok |
| R2 | generate_lead tanımı değişince Ads/GA tarih kırılır | Yanlış optimize | Yüksek | MEAS-001 | Not + yeni baseline tarihi |
| R3 | Toplu noindex | Trafik/indeks kaybı | Orta | SEO-004 | URL başına onay; önce düşük ticari |
| R4 | 301 yanlış hedef | Soft 404 | Orta | TECH-001 | Eşdeğer yoksa 410/404 bırak |
| R5 | Ads negatif aşırı | HT kaybı | Orta | ADS-001 | Exact junk önce |
| R6 | Doorway yeni ilçe | Spam riski | Düşük | İçerik istekleri | AGENTS yasak |
| R7 | Peyzaj iddiası brief | Yanlış kategori | Orta | Sahip teyidi | Anayasa: sunulmaz |
| R8 | Maslak yanlış URL optimize | Efor boşa | Yüksek | SEO-003 veri | Önce sorgu→sayfa |
| R9 | Stok foto yasal/algı | Premium | Düşük | CRO-001 | Gerçek foto |

## Kritik yol

`MEAS-001 → MEAS-002` paralel `PRICE-001 onay` → `ADS-001` → `SEO-001/002` → `SEO-003 veri` → prune/404.

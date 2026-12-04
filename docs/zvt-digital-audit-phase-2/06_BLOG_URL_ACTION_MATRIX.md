# 06 — Blog URL karar envanteri

**Kaynak CSV:** `data/blog_url_action_matrix.csv` (**572** GSC blog satırı)  
**Kural:** Silme/noindex otomatik uygulama yok; P1’ler önce manuel inceleme.

## Özet dağılım

| Önerilen işlem | Adet |
|----------------|-----:|
| DOKUNMA | 361 |
| KORU | 155 |
| NOINDEX DEĞERLENDİR | 29 |
| GÜNCELLE | 22 |
| HİZMETE BAĞLA | 5 |

| Öncelik | Adet |
|---------|-----:|
| P1 | 12 |
| P2 | 132 |
| P3 | 428 |

## P1 örnekleri (yüksek gösterim)

| Path | İşlem | Tık | Gösterim |
|------|-------|----:|---------:|
| `/blog/insaat-sonrasi-temizlik-fiyatlari-2026` | HİZMETE BAĞLA | 8 | 1117 |
| `/blog/ofis-temizligi-fiyatlari-2026-istanbul` | HİZMETE BAĞLA | 5 | 584 |
| `/blog/cam-temizligi-fiyatlari-2026-istanbul` | HİZMETE BAĞLA | 3 | 293 |
| `/blog/istanbul-temizlik-fiyatlari-online-hesaplama-2026` | HİZMETE BAĞLA | 2 | 137 |
| `/blog/plaza-dis-cephe-cam-temizligi-…` | HİZMETE BAĞLA | 0 | 87 |
| `/blog/istanbul-sinema-bilet-…` | NOINDEX DEĞERLENDİR | 1 | 588 |
| `/blog/istanbul-dogalgaz-…` | NOINDEX DEĞERLENDİR | 1 | 236 |
| `/blog/kasim-indirimleri-…` | NOINDEX DEĞERLENDİR | 2 | 136 |
| otopark / vergi / thy mil … | NOINDEX DEĞERLENDİR | düşük | 100+ |

## Karar ilkeleri

1. Ticari fiyat blogları **silinmez** — hizmete köprü + CTR.  
2. Alakasız gündem: önce **noindex değerlendir** (geri alınabilir); kalıcı 301 ancak eşdeğer hedef varsa.  
3. Backlink/GA4 URL oturum: **VERİ YOK** — CSV’de işaretli.  
4. Toplu noindex’ten önce Search Console’da URL Inspection örnekleri.

## Dokunulmamalı (şimdilik)

Düşük gösterimli temizlik-ilgili veya belirsiz 361 DOKUNMA + çoğu KORU — bütçe boşa harcanmasın.

# 03 — Google Search Console derin analiz

**Kaynak:** `audit-data/Yeni klasör (2)/` — Web, Son 16 ay  
**Grafik aralığı:** 2026-07-08 → 2026-12-01  
**Metod:** `zvt-gsc-ops` — gösterim≠hacim; pozisyon ortalama; satır toplamı≠panel; son günler eksik olabilir.

## 5.1 Genel performans

| Metrik | Değer | Kaynak |
|--------|------:|--------|
| Grafik toplam tıklama | **261** | Grafik.csv |
| Grafik toplam gösterim | **13.798** | Grafik.csv |
| Sayfa satırları toplam tık | 263 | Sayfa sayısı.csv (726 URL) |
| Sorgu satırları toplam tık | 24 | Sorgular.csv (598) — **kesik/anonim** |
| Cihaz: Mobil | 167 tık / 9.697 gösterim / TO %1.72 | Cihazlar.csv |
| Masaüstü | 93 / 3.939 / %2.36 | |
| Tablet | 1 / 162 | |
| Ülke TR | 258 tık / 13.402 gösterim / TO %1.93 | Ülkeler.csv |

**Trend (30g vs önceki 30g, grafik):**

| Dönem | Tık | Gösterim |
|-------|----:|---------:|
| Son ~30 gün | 75 | 5.774 |
| Önceki ~30 gün | 73 | 3.368 |

Gösterim artmış; tık neredeyse düz → **görünürlük büyüyor, tıklama dönüşümü (CTR) ve/veya niyet kalitesi zayıf**. Kanıt: `data/analysis_summary.json` → `last30_vs_prev30`.

**Marka:** Marka sınıflı sorgu satırlarında ~1 tık / 29 gösterim — marka araması çok zayıf (yerel işletme için normal olabilir; Maps ayrı).

## 5.2 Sorgu analizi

Sınıflandırma (heuristik, `analyze-audit-data.mjs`):

| Sınıf | Sorgu sayısı | Tık | Gösterim |
|-------|-------------:|----:|---------:|
| Ticari (fiyat/firma/inşaat/villa…) | 262 | 15 | 2.840 |
| Yerel | 77 | 9 | 1.158 |
| Alakasız (sinema, lastik, vergi…) | 102 | 2 | 924 |
| Marka | 12 | 1 | 29 |

### Yüksek ticari / yerel — düşük veya sıfır tık (örnekler)

| Sorgu | Tık | Gösterim | Ort. poz | Sınıf | Yorum |
|-------|----:|---------:|---------:|-------|------|
| dış cephe temizliği | 1 | 295 | 27.0 | ticari | Derin sıra + düşük CTR |
| maslak temizlik şirketi | 0 | 149 | 25.0 | yerel+ticari | Snippet/niyet uyumsuzluğu **İNCELENMELİ** |
| zekeriyaköy temizlik şirketi | 0 | 130 | 41.2 | yerel+ticari | Çok geride |
| maslak temizlik firmaları | 0 | 82 | 52.2 | yerel | |
| plaza temizliği | 0 | 82 | 64.7 | ticari | |
| sarıyer cam temizliği | 0 | 69 | 12.7 | yerel+ticari | Pozisyon bandı iyileştirilebilir CTR |
| sarıyer koltuk yıkama | 0 | 62 | 46.2 | yerel+ticari | |
| inşaat temizliği fiyatları 2026 | 2 | 97 | 8.5 | ticari | CTR düşük (~%2) |
| kaba inşaat temizliği fiyatları 2026 | 1 | 82 | 9.7 | ticari | Para niyet |

### Alakasız / marka zayıflatıcı (ölçekli içerik riski)

Örnek sorgular (gösterim): sinema bilet fiyatları, kış lastiği zorunluluğu, ücretsiz müzeler, vergi dairesi, THY mil, metrobus, market fiyatları…  
**Kanıt güvenilirliği: DOĞRULANDI** (Sorgular.csv + organik landing CSV).

Bu sorgular temizlik müşterisi getirmez; crawl/index bütçesi ve marka algısını bozar (Core Update “scaled content” riski — hipotez güçlendirilmiş, sıralama cezası **kanıtlanmadı**).

## 5.3 Sayfa performansı (tip kırılımı)

| Tip | Sayfa | Tık | Gösterim | Not |
|-----|------:|----:|---------:|-----|
| blog | 572 | **121** | 8.485 | Trafiğin çoğu |
| home | 1 | 73 | 2.043 | En iyi tek URL |
| bolge | 68 | 18 | 1.908 | Zayıf tık |
| hizmet | 8 | **6** | 1.480 | **Kritik ticari boşluk** |
| fiyat | 2 | 14 | 806 | |
| donusum (iletisim/randevu) | 2 | 4 | 504 | Düşük CTR |
| cozum | 30 | 3 | 331 | |
| geo-sss | 30 | 7 | 305 | |
| offtopic blog (heuristik) | 81 | 27 | 2.785 | Niyet kirliliği |

### Para / güven URL örnekleri

| URL | Tık | Gösterim | TO% | Poz |
|-----|----:|---------:|----:|----:|
| `/` | 73 | 2043 | 3.57 | 3.61 |
| `/fiyat-hesaplama` | 11 | 507 | 2.17 | 16.89 |
| `/blog/insaat-sonrasi-temizlik-fiyatlari-2026` | 8 | 1117 | **0.72** | 7.81 |
| `/hizmetler/ev-temizligi` | 2 | 254 | 0.79 | 7.12 |
| `/bolgeler/sariyer/zekeriyakoy` | 3 | 165 | 1.82 | 14.27 |
| `/iletisim` | 2 | 432 | 0.46 | 9.1 |
| `/randevu` | 2 | 72 | 2.78 | 24.69 |

**Yorum:** İnşaat fiyat blog’u hizmet sayfasından fazla gösterim alıyor → **kannibalizasyon / yanlış landing** riski (GÜÇLÜ BULGU). Hizmet hub’ları tık üretmiyor.

## 5.4 CTR fırsatları (yüksek gösterim, düşük TO, poz≤25)

Tam liste: `data/gsc_ctr_gaps_pages.csv`

Öncelik örnekleri:

1. `/blog/insaat-sonrasi-temizlik-fiyatlari-2026` — 1117 gösterim, %0.72 TO → title/meta + **canonical köprü** hizmet sayfasına (uygulama sonraki faz).
2. Ofis fiyat blog, cam fiyat blog, hakkimizda, fiyat-hesaplama.
3. Alakasız sinema blog — CTR “düzeltmek” yerine **noindex/prune stratejisi** (öneri; henüz uygulanmadı).

Önerilen title yaklaşımları (uygulama yok — brief):

| Sayfa tipi | Yaklaşım |
|------------|----------|
| İnşaat fiyat blog | “2026 fiyat aralığı + ücretsiz keşif + Sarıyer” — abartısız |
| Maslak/Zeker “şirket” | Hub H1/meta’da “temizlik şirketi” niyeti (önceki recovery notu) |
| İletişim | “Teklif / WhatsApp / aynı gün dönüş” |

## 5.5 Cihaz / ülke

- Mobil tık > masaüstü; mobil TO daha düşük → snippet + mobil SERP rekabeti.
- TR dışı gösterim (özellikle US) tık üretmiyor — öncelik değil.

## 5.6 Teknik GSC raporları (export)

| Konu | Durum |
|------|--------|
| Önemli zengin sonuç sorunları | Export **boş** (2026-11 recovery sonrası ile uyumlu görünüm) |
| Tarama 404 oranı | **%5.75** — P1 incelemeye aday |
| CWV / mobil kullanılabilirlik field | Bu pakette **yok** |

## Özet hüküm

Organik görünürlük **blog-ağırlıklı ve düşük mutlak tık**. Ticari/yerel sorgularda gösterim var, tıklama ve doğru landing zayıf. Alakasız içerik ölçeği ölçülebilir.  
**Müşteri yokluğu yalnızca “SEO yok” değil; yanlış tıklama + para sayfa zayıf CTR + ölçüm/Ads ayrı katman.**

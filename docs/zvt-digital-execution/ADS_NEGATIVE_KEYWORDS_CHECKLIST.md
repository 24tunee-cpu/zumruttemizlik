# Google Ads — Negatif anahtar kelime checklist (ZVT-ADS-001)

**Kaynak:** `reklam verileri/Aramalar*.csv` (11–17 Kas 2026) + mevcut Editor negatifleri  
**Panel erişimi bu oturumda yok** — uygulamayı Ads UI’da siz yapın. Kampanya durdurma / bütçe değişikliği önerisi **karar bekliyor**.

## Kanıtlı israf örneği

| Arama / kelime | Not |
|----------------|-----|
| `inşaat sonrası temizlik iş ilanları` | Harcama + tık, 0 dönüşüm |
| `iş` / `ilanları` parçaları | Aynı sorgu kümesi |

## Önerilen negatifler (Phrase veya Exact — kampanya seviyesinde)

Zaten Editor’da bir kısmı var; **eksik olanları** ve account-level listeyi tamamlayın:

### İş ilanı / istihdam
- iş ilanı, iş ilanları, eleman, eleman ilanı, bayan eleman  
- işçi, işçisi, personel arıyorum, cv, kariyer, maaş, maaşı  
- iş başvurusu, temizlikçi aranıyor, temizlik elemanı  

### DIY / eğitim
- nasıl yapılır, kendin yap, kendim, diy, youtube, tarif, püf noktaları  

### Alakasız dikey (varsa tık)
- kuru temizleme (hizmet dışıysa), güvenlik şirketi, mutfak yenileme, tadilat firması (temizlik dışı müteahhit)

## Kampanya notları (karar sizde)

| Konu | Gözlem | Öneri |
|------|--------|--------|
| İnşaat / proje Search | Organik HT + Ads hizası kritik | Landing: `/hizmetler/insaat-sonrasi-temizlik`; negatif “iş ilanı” öncelik |
| Koltuk kampanyası | Ayrı değerlendir; bu görevde **durdurma yok** | Search terms turu + dönüşüm = form başarı (MEAS sonrası) |
| Presence only | `KONUM-FIX.md` zaten “Yalnızca bu konumdakiler” diyor | Ads UI’da her kampanyada doğrula |
| Dönüşüm | MEAS-001: generate_lead = form başarı | Ads import’un bu event’e bağlı olduğunu panelde kontrol |

## Uygulama adımları (manuel)

1. Ads → Search terms → son 14–30 gün → iş ilanı/DIY filtrele.  
2. Negatif listesini kampanya veya shared list’e ekle.  
3. Presence only konum ayarını doğrula.  
4. İnşaat reklam final URL = hizmet sayfası (blog değil).  
5. Koltuk için ayrı performans notu çıkarın; bütçe kararı işletme sahibi.

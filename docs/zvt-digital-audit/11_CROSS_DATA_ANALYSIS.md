# 11 — Çapraz analiz (GSC × GA4 × site)

**Ortak dönem notu:** GA4 yalnızca 5 Kas–2 Ara; GSC 16 ay. Kesin eşleşme yok — örüntü düzeyinde.

## Senaryo A — Yüksek gösterim, düşük CTR, düşük kalite

| Örnek | GSC | GA4 (28g) |
|-------|-----|-----------|
| Sinema bilet blog | Yüksek gösterim, ~0–1 tık | 0 kullanıcı sık |
| İnşaat fiyat blog | 1117 gösterim, %0.72 TO | 1 kullanıcı, 0 önemli faaliyet |

→ Görünürlük ≠ lead. CTR + niyet sorunu.

## Senaryo B — Potansiyeli olan sayfa tutuyor mu?

| `/` | GSC güçlü tık | GA4 önemli faaliyet 4 — göreli en iyi |
| İnşaat hizmet | GSC zayıf tık | GA4 başlıkta 11 görüntüleme / 5 kullanıcı — site içi ilgi var, organik keşif zayıf |

→ Organik keşfi hizmete kaydırma fırsatı.

## Senaryo C — Trafik var, teklif yok

28g: 31 kullanıcı, **0** “uygun/dönüşen lead” satırı, 17 önemli faaliyet.  
→ Ya ölçüm kırık ya gerçekten lead yok. İkisi de P0 teşhis.

## Senaryo D — Yanlış niyet

Alakasız blog gösterimleri + market/sinema tıkları → temizlik müşterisi değil.  
Blog 121 tık vs hizmet 6 tık (16 ay GSC sayfa satırları).

## Senaryo E — Organik artıyor, lead artmıyor

Gösterim son 30g ↑ (5774 vs 3368); tık düz (~75 vs 73); GA4 lead 0.  
→ Büyüme “müşteri”ye çevrilmiyor.

## Senaryo F — Mobil

Mobil tık oranı yüksek, TO düşük. CRO mobil + snippet P1.

## Senaryo G — Paid vs Organic (GA4)

Paid 6 / Organic 16 yeni kullanıcı. Paid ölçek küçük; Ads live/search terms ayrı audit.  
“Hiç müşteri yok” sadece SEO ile çözülmez.

## Çelişkiler

| Çelişki | Not |
|---------|-----|
| Sarıyer FAQ fiyat vs /fiyat-hesaplama | Site içi güven kırığı |
| Brief “bahçe düzenleme” vs AGENTS/llms | Strateji çelişkisi — peyzaj eklenmez |
| GSC sorgu tık toplamı 24 vs chart 261 | Export satır kesikliği |

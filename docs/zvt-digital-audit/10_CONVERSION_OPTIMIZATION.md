# 10 — CRO / müşteri kazanma

## 12.1 Fiyat hesaplama aracı

| Soru | Bulgu (2026-12-03 fetch) |
|------|---------------------------|
| Bulunabilirlik | Nav + Sarıyer CTA + kendi URL |
| Tahmini vs kesin | Metinde net “tahminî” |
| Hizmet türleri | Ev oda paketi + ofis/inşaat/cephe m² |
| Sonraki adım | WA / iletişim / keşif anlatılmış |
| Mobil UX | Bu turda cihaz testi yok — İNCELENMELİ |
| GSC | 11 tık / 507 gösterim — talep var, CTR zayıf |
| GA4 | 5 görüntüleme / 4 kullanıcı (28g) — düşük hacim |

**CRO boşluğu:** Araç sonrası “şimdi WhatsApp’ta şu 3 bilgiyi gönder” mikro-kopya / event ölçümü doğrulanmalı.

## 12.2 Güven ve ikna

| Unsur | Durum |
|-------|--------|
| Maps yorum | Sayfada iddia; panel doğrulanmadı |
| Stok görsel | İnşaat sayfasında Unsplash — premium algı zayıf |
| Fiyat tutarlılığı | **Kırık:** Sarıyer FAQ 750–1200 vs fiyat sayfası 3500–4500 |
| NAP | Tutarlı |
| Peyzaj | Doğru reddediliyor |

## 12.3 Organik ziyaretçi akışı

Tipik bugün: alakasız veya fiyat blogu → düşük niyet → az para sayfa → ölçülemeyen lead.  
İstenen: yerel/ticari sorgu → Sarıyer/inşaat/villa → fiyat veya keşif → Ara/WA.

## 12.4 CRO backlog (öneri)

| ID | Problem | Etki | Çözüm (sonraki faz) | Öncelik | Ölçüm |
|----|---------|------|---------------------|---------|-------|
| CRO-001 | Çelişkili fiyat aralıkları | Güven kaybı | Tek kaynak fiyat bandı | P0 | SSS vs /fiyatlar diff=0 |
| CRO-002 | Lead event belirsiz | Kör uçuş | generate_lead + tel/WA key event | P0 | GA4 >0 test |
| CRO-003 | Hizmet sayfası az tık | HT kaybı | CTR + blog köprü | P1 | GSC hizmet tık |
| CRO-004 | Stok görsel | Premium algı | Gerçek iş foto | P2 | Galeri/LP |
| CRO-005 | Fiyat aracı event | Funnel kör | calculator_complete event | P1 | GA4 |
| CRO-006 | Admin GA4 gürültüsü | Metrik sapması | İç trafik filtresi | P2 | Admin session↓ |

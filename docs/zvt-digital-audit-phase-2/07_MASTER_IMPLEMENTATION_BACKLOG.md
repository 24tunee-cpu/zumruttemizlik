# 07 — Master implementation backlog

Uygulama **henüz yapılmadı**. Aşağıdaki görevler onay sonrası kod/panel işidir.

---

## ZVT-MEAS-001 — Lead event taksonomisini düzelt

| | |
|--|--|
| **Mevcut** | `MarketingEventTracker` tel/WA + `/randevu`/`/fiyat-hesaplama` tıkta `generate_lead` atıyor; formlar da `generate_lead` |
| **Sorun** | Ana lead şişiyor; GA4 Lead raporu 0 ile çelişki |
| **Kanıt** | Kod satırları 52–99; GA4 17 önemli faaliyet / 0 qualified |
| **Değişiklik** | CTA tık → yalnız `cta_click`; `generate_lead` yalnız form başarı (+ bilinçli quote). Panel Key Event işaretle |
| **Alanlar** | `MarketingEventTracker.tsx`, GA4 panel, opsiyonel GTM |
| **Bağımlılık** | Yok (ilk iş) |
| **Risk** | Ads/GA tarihsel karşılaştırma kırılır — not düş |
| **Kabul** | DebugView senaryoları (spec §02) |
| **Rollback** | Önceki tracker davranışına git revert |
| **KPI** | generate_lead kalitesi; mikro vs ana ayrımı |
| **Öncelik** | **P0** · Zorluk: Orta |

## ZVT-MEAS-002 — GA4 Key Event / Lead raporu panel doğrulama

| | |
|--|--|
| **Mevcut** | Kod event gönderiyor; panel durumu bilinmiyor |
| **Sorun** | Kör uçuş |
| **Kanıt** | Export Lead 0 |
| **Değişiklik** | Panel checklist (ekran kaydı); internal traffic filter admin |
| **Alanlar** | GA4 UI only |
| **Kabul** | Key event listesi dokümante |
| **Öncelik** | **P0** · Düşük |

## ZVT-PRICE-001 — Fiyat bandı tek kaynak

| | |
|--|--|
| **Mevcut** | `pricing.ts` 3500–4500 vs `geo-district-faqs.ts` 750–1200 |
| **Sorun** | Güven / CRO / GEO çelişkisi |
| **Kanıt** | Kod + canlı Sarıyer FAQ |
| **Değişiklik** | FAQ şablonu `pricing.ts`’ten okusun veya “güncel aralık fiyat sayfasında” + eski rakam kaldır. **Sahip onaylı band** |
| **Alanlar** | `geo-district-faqs.ts`, ilgili SSS; blog eski tablolar envanteri |
| **Bağımlılık** | İşletme: hangi band resmi? |
| **Risk** | Yanlış fiyat yayınlanır |
| **Kabul** | Grep ile 750–1200 district FAQ’da yok; pricing ile uyum |
| **Öncelik** | **P0** · Orta |

## ZVT-ADS-001 — Search terms negatif + HT odak

| | |
|--|--|
| **Mevcut** | Haftalık ~₺1k; iş ilanı/DIY terimleri; 0 conv |
| **Kanıt** | Aramalar CSV 11–17 Kas |
| **Değişiklik** | Negatif liste; koltuk bütçe gözden geçir; Presence only doğrula (UI) |
| **Alanlar** | Google Ads UI (kod değil) |
| **Kabul** | Negatifler ekli; iş ilanı tık 0 |
| **Öncelik** | **P0** · Orta |

## ZVT-SEO-001 — İnşaat hizmet sayfası + blog köprü

| | |
|--|--|
| **Mevcut** | Hizmet 0 tık/43; blog 8/1117 |
| **Değişiklik** | On-page niyet (tadilat/teslim/fiyat); blog HİZMETE BAĞLA; iç link |
| **Bağımlılık** | PRICE-001 tercih |
| **Kabul** | Canlı köprü; meta diff onaylı |
| **Öncelik** | **P1** · Orta |

## ZVT-SEO-002 — Sarıyer / Zekeriyaköy şirket niyeti

| | |
|--|--|
| **Kanıt** | Zeker şirket 0/130; Sarıyer cam 0/69 |
| **Değişiklik** | Title/H1/intro; fiyat FAQ hizası |
| **Bağımlılık** | PRICE-001 |
| **Öncelik** | **P1** |

## ZVT-SEO-003 — Maslak URL eşleme + ofis/şirket

| | |
|--|--|
| **Kanıt** | 149+82 imp 0 tık; SERP URL bilinmiyor |
| **Değişiklik** | Önce GSC sorgu→sayfa; sonra o URL CTR |
| **Durum** | EK BİLGİ |
| **Öncelik** | **P1** |

## ZVT-SEO-004 — Alakasız blog noindex kuyruğu (P1 7–12 URL)

| | |
|--|--|
| **Kanıt** | blog matrix NOINDEX DEĞERLENDİR |
| **Değişiklik** | Tek tek onay; robots meta noindex; silme yok |
| **Risk** | Yanlış noindex |
| **Öncelik** | **P1** |

## ZVT-TECH-001 — 404 URL envanteri

| | |
|--|--|
| **Kanıt** | Crawl %5.75 — URL yok |
| **Değişiklik** | GSC + log örnek liste; sonra 301/410 kararı |
| **Öncelik** | **P1** |

## ZVT-LOCAL-001 — GBP panel checklist

| | |
|--|--|
| **Kanıt** | AGENTS; panel yok |
| **Değişiklik** | Kategori/hizmet/foto/post doğrula (manuel) |
| **Öncelik** | **P1** |

## ZVT-CRO-001 — Stok görsel planı

| | |
|--|--|
| **Kanıt** | Unsplash inşaat/blog seed |
| **Değişiklik** | Gerçek iş foto envanteri → money LP |
| **Öncelik** | **P2** |

## ZVT-SEO-005 — Ofis + cam hizmet CTR

| | |
|--|--|
| **Kanıt** | 0 tık; fiyat blogları güçlü |
| **Öncelik** | **P2** (SEO-001 sonrası) |

---

## Yeni öncelik sırası (uygulama)

1. ZVT-MEAS-001  
2. ZVT-MEAS-002  
3. ZVT-PRICE-001 (sahip onayı)  
4. ZVT-ADS-001  
5. ZVT-SEO-001  
6. ZVT-SEO-002  
7. ZVT-SEO-003 (veri)  
8. ZVT-SEO-004  
9. ZVT-TECH-001  
10. ZVT-LOCAL-001  
11. ZVT-SEO-005 / ZVT-CRO-001  

**Neden:** Önce ölçüm güvenilirliği → güven (fiyat) → ücretli israf → HT organik sayfalar → local → prune/teknik.

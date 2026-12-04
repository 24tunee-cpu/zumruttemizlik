# 02 — Dönüşüm ölçümü uygulama spesifikasyonu

**Kod kanıtı (salt okuma):** `MarketingEventTracker.tsx`, `ga4-client.ts`, `HeroPriceCalculator.tsx`, `ContactForm.tsx`, `AppointmentRequestForm.tsx`  
**Export:** GA4 2026-11-05→12-02 — önemli faaliyet 17; uygun/dönüşen lead 0.

## Mevcut durum sınıflandırması

| Event / aksiyon | Kod durumu | GA4 export | Sınıf |
|-----------------|------------|------------|--------|
| `phone_click` | Tetikleniyor (tel: + dataLayer/gtag + backend beacon) | İsimli satır yok; aggregate mümkün | **Tetikleniyor; Key Event paneli doğrulanmadı** |
| `whatsapp_click` | Aynı | Aynı | Aynı |
| `generate_lead` | Tel, WA, **randevu/fiyat CTA tık**, form başarı, fiyat WA | Lead overview 0; önemli faaliyet 17 | **Tetikleniyor ama tanım aşırı geniş / lead raporu uyumsuz** |
| `price_calculator_view` | Var | Export’ta ayrı görünmedi | Tanımlı; panel Key Event değil (olmamalı) |
| `price_calculated` | Var | Aynı | Mikro |
| `form_submit` ayrı ad | Çoğunlukla `generate_lead` ile | — | Form başarı = generate_lead |
| `form_start` | Net ayrı event yok | — | **Eksik** |
| `calculator_complete` | `price_calculated` yakın | — | Yeniden adlandırma opsiyonel |
| Qualified lead (GA4 Lead raporu) | — | **0** | Panel tanımı veya gerçek 0 |

### Kritik tasarım hatası (kanıtlı)

`MarketingEventTracker`: `/randevu` veya `/fiyat-hesaplama` **link tıklaması** → `generate_lead`.  
Bu, teklif tamamlanması değildir. Önemli faaliyet sayısını şişirebilir; “lead=0” ile çelişki yaratır.

## Önerilen sade taksonomi (uygulama fazında)

### Mikro (niyet — Key Event opsiyonel / ayrı)

| Event | Tetik | Tetiklenmemeli | Parametreler | Key Event? |
|-------|-------|----------------|--------------|------------|
| `phone_click` | `tel:` click | Mailto | source, location | Hayır (veya ayrı “contact”) |
| `whatsapp_click` | wa.me click | — | source, location | Hayır |
| `cta_click` | /randevu, /fiyat-hesaplama nav | generate_lead olmamalı | destination | Hayır |
| `calculator_start` | Araç görünür / ilk etkileşim | — | space_type | Hayır |
| `calculator_complete` | Aralık hesaplandı (`price_calculated`) | — | range_min/max | Hayır |

### Ana (doğrulanabilir lead — Key Event EVET)

| Event | Tetik | Tetiklenmemeli | Key Event |
|-------|-------|----------------|-----------|
| `generate_lead` | İletişim formu **başarılı submit**; randevu formu **başarılı**; (opsiyonel) fiyat sonrası WA **bilinçli** “teklif iste” butonu | Saf tel/WA tık; fiyat sayfasına gitmek; form açmak | **Evet** |
| `ads_conversion_…` | Form başarı (mevcut) | CTA tık | Ads tarafı |

**Kural:** WhatsApp/telefon tık = mikro. Gerçek görüşme/CRM iş = GA4 dışı.

## Test yöntemi (uygulama sonrası)

1. GA4 DebugView + Tag Assistant  
2. Tel tık → yalnız `phone_click` (generate_lead yok)  
3. WA tık → yalnız `whatsapp_click`  
4. /fiyat-hesaplama link → `cta_click` only  
5. Hesaplama → `calculator_complete`  
6. Form başarı → tek `generate_lead`  
7. Yinelenme: çift gtag+dataLayer kontrol (mümkün çift sayım riski — tek kanal tercih)

## Kabul kriterleri

- [ ] CTA tık `generate_lead` üretmiyor  
- [ ] Form başarı 1× `generate_lead`  
- [ ] Key Event listesinde yalnız ana lead  
- [ ] 7 gün test kaydı dokümante  
- [ ] “Uygun potansiyel müşteri” tanımı işletme ile hizalı veya rapor kullanılmıyor

## Fiyat aracı akış ölçümü

| Adım | Bugün | Gerekli |
|------|-------|---------|
| Araca ulaşma | page_view + belki view event | OK |
| Başlatma | `price_calculator_view` | Koru / rename start |
| Tamamlama | `price_calculated` | Key Event değil |
| WA’ya geçiş | `generate_lead` (fiyat WA) | Mikro `whatsapp_click` + isteğe bağlı lead |
| Form | Ayrı | Ana lead |

**Çıktı CSV:** `data/conversion_event_matrix.csv`

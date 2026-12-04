# 10 — Nihai karar raporu (Phase 2)

## 1. Phase 1’de doğrulananlar

- Organik tık düşük; gösterim artarken CTR/lead zayıf  
- Blog tık baskın; hizmet detay organik zayıf (**0 tık inşaat hizmet**)  
- İnşaat fiyat blog kannibal / düşük CTR  
- Maslak/Zeker “şirket” 0 CTR (gösterim doğrulandı)  
- Fiyat çelişkisi (**kod kaynağı bulundu**)  
- Crawl 404 **oranı** %5.75  
- Alakasız sorgu kümesi (~102)  
- Unsplash stok kullanımı  
- GBP panel kanıtı yok  

## 2. Düzeltilen / yanlış yorumlar

| Phase1 | Phase2 |
|--------|--------|
| “generate_lead yok / ölçüm yok” | Kodda **var**; sorun aşırı tetikleme + Lead raporu 0 / panel |
| “8 hizmet ≈ 6 tık” belirsiz | Hub+7 = 6 tık; **7 detayda 5 tık** |
| “81 offtopic sayfa” | **73 blog** (heuristik) |
| “Ads belirsiz” | Haftalık **~₺1029 / 19 tık / 0 conv** + kirli terimler |
| 404 “URL sorunu” | Oran var; **URL listesi yok** |

## 3. Hâlâ doğrulanamadı

GBP kategoriler · CWV field · Maslak SERP URL · backlink · Key Event yıldız UI · 404 URL listesi

## 4. En kritik 5 gerçek problem

1. Lead ölçüm kalitesi (şişirme + rapor 0)  
2. Fiyat mesajı çelişkisi  
3. Ads harcama / 0 dönüşüm / negatif terms  
4. İnşaat HT organik hizmet sayfası görünmezliği  
5. Alakasız içerik + yerel şirket 0 CTR  

## 5. En önemli 5 ticari fırsat

1. İnşaat/tadilat Ads + organik hizalama  
2. İnşaat blog→hizmet  
3. Zekeriyaköy/Sarıyer şirket+villa  
4. Maslak ofis/şirket (URL eşleyince)  
5. Fiyat aracı → doğru mikro/ana lead  

## 6. Önce hangi teknik altyapı?

**MEAS-001/002** (event taksonomi + panel) sonra **PRICE-001**.

## 7. İlk geliştirilecek sayfalar

1. Fiyat FAQ kaynağı (Sarıyer/ilçe)  
2. `/hizmetler/insaat-sonrasi-temizlik`  
3. İnşaat fiyat blog köprü  
4. `/bolgeler/sariyer/zekeriyakoy`  
5. `/fiyat-hesaplama` (ölçüm+CTR)  

## 8. Dokunulmamalı

- Düşük gösterimli temizlik blogları (DOKUNMA/KORU çoğunluk)  
- İnce uzak ilçe spam genişleme  
- Peyzaj/bahçe düzenleme yeni hizmet sayfası  
- Toplu blog silme  

## 9. Yeniden değerlendirilecek bloglar

Matrix P1: 5× HİZMETE BAĞLA + ~7 NOINDEX DEĞERLENDİR (sinema, doğalgaz, vergi, thy, indirim, otopark…) — CSV tam liste.

## 10. Google Ads

Negatif (iş ilanı, DIY); HT inşaat öncelik; koltuk gözden geçir; Presence only; dönüşüm = form başarı ile hizala (MEAS sonrası).

## 11. İlk 30 gün sıra

Bkz. `08_30_DAY_EXECUTION_PLAN.md` + backlog sırası `07`.

## 12. İşletme sahibi kararları (uygulama öncesi)

1. Resmi fiyat bandı: `pricing.ts` (3500+) mi, başka mı?  
2. Bahçe düzenleme gerçekten sunuluyor mu? (Anayasa: hayır)  
3. Ads haftalık bütçe tavanı ve koltuk kampanyası devam mı?  
4. Alakasız blog noindex’e onay mı?  
5. Maslak için GSC’den sorgu→sayfa ekranı paylaşımı  

---

## Karar özeti tablosu

| Karar | Görev sayısı | Açıklama |
|-------|-------------:|----------|
| UYGULAMAYA HAZIR | 6 | MEAS-001, MEAS-002, ADS-001 (panel), SEO-001/002/004 (onaylı içerik), PRICE-001 (onay sonrası) |
| EK BİLGİ GEREKLİ | 3 | PRICE band onayı, SEO-003 Maslak URL, LOCAL-001 GBP screenshot |
| TEKNİK ARAŞTIRMA GEREKLİ | 2 | TECH-001 404 URL listesi, Key Event UI teyit |
| ERTELENMELİ | 2 | CRO stok foto geniş, SEO-005 ofis/cam derin |
| ÖNERİLMİYOR | 3 | Peyzaj sayfası, toplu blog silme, doorway ilçe |

**Phase 1 klasörü baseline olarak korundu. Canlı sistemde değişiklik yapılmadı.**

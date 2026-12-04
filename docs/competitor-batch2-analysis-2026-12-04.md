# ZVT — Rakip Batch 2 Derin Analiz

**Tarih:** 2026-12-04  
**Kapsam:** Kullanıcı listesi (7 site) × site HTML + `llms.txt` + place aggregator (Emsalo / LocalTurkey / Exa)  
**Skill:** `zvt-competitor-intel` · AGENTS hard-stops geçerli  
**Garanti yok.** Yorum sayıları aggregator’dan; panel teyidi açık soru.

---

## 1. Tek cümlelik hüküm

Bu yedili ZVT’den **site tekniğinde geride**, ama **Maps yorum hacmi + rezervasyon sürtünmesi + (bazılarında) stuffed GBP adı / semt spam / kurumsal ISO** ile yerel AI/Maps önerisinde **öne çıkıyor**; ZVT’nin asıl boşluğu bu sette yine **17 yoruma karşı 60–140+ yorum** ve **tek tık rezervasyon**.

---

## 2. Matris (özet)

| Sinyal | **ZVT** | Hassas | Son Nokta | Işıltı | Güldal | Bi Ev | Temizlik Gönder | Multex |
|--------|---------|--------|-----------|--------|--------|-------|-----------------|--------|
| Pin | Ferahevler | Pınar/Sarıyer (+şube) | **Ayazağa** | Levent + Bayrampaşa | **Ayazağa** (+Kağıthane footer) | **Ayazağa** | **Maslak OD** | **Orjin Maslak** |
| Maps (aggregator) | **4.9 · 17** | **5.0 · ~103–109** | **4.9 · 62** | **4.8 · ~72–81** | **4.8 · ~143–144** | **4.9 · ~119–129** | **4.7 · ~109** | **5.0 · ~34–39** |
| GBP adı stuffed? | Hayır | **Evet** (“İstanbul Temizlik Şirketi - Sarıyer…”) | Hayır | Hayır | Hayır | Hayır | Hayır | Hayır |
| Model | Yerel hizmet + SEO | Klasik firma | Klasik / 1995 | Klasik + 2 şube | Klasik Sarıyer | **Platform** IST/ANK/IZM | **Platform** | **B2B** + personel |
| Online rezervasyon | Form/WA/tel | Talep | Form | **WA randevu UX** | Teklif | **Online rezervasyon** | **Online rezervasyon** | Kurumsal teklif |
| `llms.txt` | **Hijyenli 3.x** | AIOSEO dump (çok semt) | Yok / erişilemedi | **AIOSEO ~219KB dump** | Yoast ince | **404** | **404** | **404** |
| Semt derinliği | Programatik + özgün | **Çok yüksek (template)** | Düşük | Yüksek blog/ilçe | Orta + Zekeriyaköy copy | Düşük (şehir) | Düşük | Düşük |
| Fiyat citability | Tahmini / keşif | Genel | Zayıf | Fiyat listesi sayfası (TL bu taramada extract zayıf) | Genel | Şeffaf süre modeli | Kapsam listesi | SLA / kurumsal |
| Entity iddiası | Doğrulanmış only | Kurucu hikâye | **1995** | **1997 / ~30 yıl** + ödül | **2016 + “20+ yıl” çelişkisi** | 9 yıl / 3K+ | 11 yıl / 17K+ | **ISO** (Emsalo) |
| Spam / risk notu | Düşük | Doorway semt + stuffed ad | Eski site | Şikayetvar kayıtları | Olumsuz yorum + baskı iddiası (Maps) | Malzeme müşteride | Şikayetvar | Kategori “Dry Cleaner” aggregator |
| ZVT’ye tehdit | — | **Yüksek** (yorum+ad) | Orta (pin+yıl) | Orta-yüksek (UX+şube) | **Yüksek** (yorum+Sarıyer) | **Yüksek** (yorum+platform) | Yüksek (hacim) | Orta (B2B/Maslak) |

---

## 3. Tek tek profil

### 3.1 Hassas Temizlik — `hassastemizlik.com.tr`

**Öne çıkan:** Sarıyer pin + **~100+ Maps yorum** + stuffed işletme adı + AIOSEO ile onlarca ilçe/semt URL + kurucu (Dürdane Demir) citability + çok şube telefonu.  
**Bizden fark:** Yorum hacmi ~6×; semt sayfa **hacmi** bizden fazla ama **özgünlük düşük** (template); GBP adı keyword’lü.  
**Leapfrog (meşru):** Yorum 30–50; stuffed ad **kopyalama**; semt spam **kopyalama**.

### 3.2 Son Nokta — `sonnoktatemizlik.com.tr`

**Öne çıkan:** **Ayazağa** pin (Maslak/Sarıyer koridoru); **1995** kurumsal anlatı; 4.9 · 62.  
**Bizden fark:** Site SEO/GEO zayıf; longevity iddiası güçlü.  
**Leapfrog:** Ayazağa/Maslak ofis para sayfa derinliği (zaten var olanı güçlendir); yıl uydurma yok.

### 3.3 Işıltı — `isiltitemizlik.com.tr`

**Öne çıkan:** Ana sayfada **randevu → WhatsApp** akışı; 2 şube; FAQ; “1997 / malzeme bizden”; llms dump devasa.  
**Bizden fark:** CRO rezervasyon sürtünmesi daha düşük; yorum ~4–5×; llms kalitesi **berbat** (ZVT llms üstün).  
**Leapfrog:** Randevu/WA form UX; fiyat tahmini citability; llms dump kopyalama yasak.

### 3.4 Güldal — `guldaltemizlik.com`

**Öne çıkan:** Bu sette **en yüksek yorum (~144)**; Ayazağa Sarıyer; sitede Zekeriyaköy/Maslak/Göktürk yorum dili; faturalı/sigortalı vurgu.  
**Bizden fark:** Prominence (yorum) açık ara önde; “2016 kuruldu / 20+ yıl deneyim” **iç çelişki**.  
**Leapfrog:** Yorum hızı + semt-keyword’lü gerçek yorum; çelişkili yıl dili **kopyalama**.

### 3.5 Bi Ev Temizliği — `bievtemizligi.com`

**Öne çıkan:** **Platform** (İstanbul/Ankara/İzmir); online rezervasyon; sitede **4.9 / 128 yorum** panosu; 200+ personel anlatısı.  
**Bizden fark:** Ölçek + rezervasyon + yorum; model farklı (malzeme **müşteri hazırlar** — FAQ).  
**Leapfrog:** Rezervasyon sürtünmesini düşür; malzeme-bizden farkını net sat (ZVT avantajı).

### 3.6 Temizlik Gönder — `temizlikgonder.com`

**Öne çıkan:** Platform UX; “17.000+ / 3.000 personel” rakamları; kapsam checklist (cam/ütü dahil dili); Maslak pin; ~109 yorum.  
**Bizden fark:** Hacim iddiası + online booking; llms yok; Şikayetvar risk.  
**Leapfrog:** Kapsam şeffaflığı (ne dahil/değil); uydurma 17K rakamı yok.

### 3.7 Multex Group — `multexgroup.com`

**Öne çıkan:** **B2B** (ofis/endüstriyel + mavi yaka); Orjin Maslak prestij adresi; Emsalo’da **ISO** künyesi; 5.0 · ~34.  
**Bizden fark:** Kurumsal dil + ISO entity; villa/ev B2C’de ZVT daha derin.  
**Leapfrog:** Maslak ofis kurumsal teklif dili; ISO yalnız belge varsa.

---

## 4. Relevance / Distance / Prominence

| Sütun | Bu sette kim kazanıyor? | ZVT |
|-------|-------------------------|-----|
| **Distance** | Ayazağa/Maslak pin’liler (Son Nokta, Güldal, Bi Ev, Temizlik Gönder, Multex) Zekeriyaköy/Maslak sorgusunda yakın görünür | Ferahevler — Sarıyer içinde doğru; semt pin hack yok |
| **Prominence** | Güldal / Hassas / Bi Ev / Temizlik Gönder (100+ yorum) | **17 — en büyük açık** |
| **Relevance** | Hassas/Işıltı semt URL hacmi; Bi Ev “ev temizliği” markası; Multex B2B | Programatik + semt özgünlük **ZVT daha temiz/güçlü** |

---

## 5. Bizde güncelle (P0–P3) — kopyalama yasakları hariç

| Öncelik | İş | Kaynak rakip sinyali |
|---------|----|----------------------|
| **P0** | Organik yorum → **30–50** (semt+hizmet keyword’lü) | Güldal/Hassas/Bi Ev |
| **P1** | Randevu/WA sürtünmesini Işıltı/Bi Ev seviyesine yaklaştır (form→tek adım) | Işıltı, Bi Ev, Temizlik Gönder |
| **P1** | “Malzeme+makine bizden” vs platform “müşteri getirir” farkını money page’de net | Bi Ev FAQ |
| **P1** | Kapsam checklist (dahil/hariç) citability | Temizlik Gönder |
| **P2** | Maslak/Ayazağa ofis + villa para sayfa citability (mevcut URL güçlendir) | Son Nokta, Multex, Güldal |
| **P2** | Bing/Yandex URL graph + YT iş videosu (önceki AI rapor) | Genel prominence |
| **P3** | Kurumsal/SLA dili yalnız B2B sayfada (Multex tipi) — ISO yoksa yazma | Multex |

### Yapma (AGENTS)

- Hassas tipi **stuffed GBP adı**  
- Hassas/Işıltı tipi **ince semt doorway**  
- Güldal tipi **çelişkili “20 yıl”** / uydurma kuruluş  
- Multex **ISO** belge yokken  
- Sahte pin (Ayazağa’ya taşıma)

---

## 6. Sonuç

| Kim | Bu sette rol |
|-----|----------------|
| **Güldal + Hassas + Bi Ev** | Yerel Maps/AI öneri için **en tehlikeli** (yorum + Sarıyer/Ayazağa) |
| **Temizlik Gönder + Işıltı** | Lead UX / platform / rezervasyon |
| **Son Nokta + Multex** | Pin + kurumsal/longevity; site SEO zayıf |
| **ZVT** | Teknik GEO/SEO + temiz entity **birinci**; prominence/yorum ve booking UX **geride** |

**Sonraki skill:** `review-management` (meşru) · randevu CRO (`zvt-seo-beast` money-page) · `zvt-local-seo` GBP tamamlık — stuffed ad yok.

# ZVT — Yapay Zekâ Öneri Gap: NİHAİ RAPOR (düzeltmeli)

**Tarih:** 2026-12-04 (revizyon)  
**Önceki sürüm:** `docs/ai-recommend-gap-analysis-2026-12-04.md` (kısmen **yanlış varsayımlı** — aşağıda düzeltildi)  
**Kanıt:** Kullanıcı GBP screenshot (4.9 · **17** yorum) · YouTube kanal tarama · Pinterest · LinkedIn · emsalo · site `identity`/schema gap · GSC (önceki lead audit)  
**GBP Peyzaj/Tekne:** Kullanıcı kaldırdı — **bu konuda tekrar uyarı yok.**  
**Garanti yok.**

---

## 0. Özür / düzeltme (önceki rapor hataları)

| Önceki iddia | Düzeltme (2026-12-04) |
|--------------|------------------------|
| YouTube yok / skor ~5 | **Kanal var:** https://www.youtube.com/@zumrutvaditemizlik — site yönlendirmesi de var |
| Reddit/forum 0 mutlak | Forum/dizin varlığı **kullanıcı bildirimi + emsalo vb.**; Reddit/Ekşi exact hit bu taramada yok — “yok” ≠ “hiç yerde yok” |
| Bing/Yandex pending | Kullanıcı: **Bing + Yandex kayıtlı** (URL’ler env/tracker’a yazılmalı) |
| GBP Peyzaj scrub iste | **Yapıldı** — tekrar sorma |
| Google 12 yorum | Panel: **4.9 · 17 yorum** (Zekeriyaköy/Tarabya/cam/ev metinleri) |
| sameAs yalnız Maps | **Kritik bug:** `identity.json` sosyal URL taşımıyordu; site hâlâ “12 yorum” yazıyordu → AI graph **seni eksik görüyordu** |

Bu nihai rapor skorları **düzeltilmiş varlık** üzerine kuruludur.

---

## 1. Tek cümlelik nihai hüküm

Yapay zekâ seni “hiç bilmiyor” değil; **entity’n dağınık ve sığ**: sosyal/Maps/Bing/Yandex/YouTube **var**, ama (1) site makine kimliği uzun süre **12 yorum + zayıf sameAs** ile geride kaldı, (2) YouTube’da ağırlıklı **hizmet/önce-sonra içerik** değil (görünen: marka soundtrack), (3) organik Google’da para sayfa tıklaması zayıf → retrieval’da rakip/genel tavsiye kazanıyor, (4) forum/dizin mention’ları çoğu zaman **AI’nın en ağır corpus’u (Reddit thread / YT transcript / Wikipedia)** kadar sayılmıyor.

---

## 2. Doğrulanmış varlık envanteri

| Kanal | Durum | AI ağırlığı (hipotez) | Not |
|-------|--------|----------------------|-----|
| GBP / Maps | 4.9 · **17** yorum | Yüksek | Semt+hizmet keyword’lü yorumlar (Zekeriyaköy, Tarabya, cam, ev) — **iyi** |
| YouTube | `@zumrutvaditemizlik` canlı | Yüksek *potansiyel* | Videos sekmesinde görünen: **1 kurumsal müzik** — citability için zayıf; iş videosu lazım |
| Instagram | `@zumrutvaditemizlik` | Orta | Hesap var (fetch 429); engagement ölçülmedi |
| Facebook | people/…/61591126602647 | Orta | Hesap var |
| Pinterest | 27 pin | Düşük–orta | Profil canlı |
| LinkedIn | company sayfası ~153 takipçi | Orta | **Risk:** eski post’ta “bahçe düzenleme” dili; Founded 2026 |
| Bing Places | Kayıtlı (kullanıcı) | Yüksek (ChatGPT/Bing) | URL’yi `NEXT_PUBLIC_BING_PLACES_URL` + Admin tracker’a yaz |
| Yandex Business | Kayıtlı (kullanıcı) | Orta | Aynı şekilde env/tracker |
| Apple | Açık soru | Orta | Zorunlu değil |
| Forum / dizin | Kullanıcı: “çok forum”; emsalo künye görüldü | Değişken | Spam dizin ≠ Reddit kalitesi; indeks taramasında Ekşi/Reddit exact marka hit yok |
| Kendi site | Güçlü on-page GEO | Yüksek (kaynak) ama… | Canlı meta hâlâ **12 yorum** diyordu → **tutarsızlık** |

---

## 3. Revize skor kartı (0–100)

| Boyut | Eski | **Yeni** | Gerekçe |
|-------|-----:|---------:|---------|
| AI crawler | 92 | **92** | robots OK |
| On-site NAP/llms | 88 | **90** | 17 + sameAs düzeltmesi sonrası |
| Citability para URL | 68 | **68** | Aynı |
| Maps yorum | 38 | **48** | 12→17; hâlâ “yüksek hacim” değil |
| YouTube | 5 | **35** | Kanal var; içerik sığ (müzik) |
| Sosyal (FB/IG/Pin/LI) | 28 | **45** | Hesaplar gerçek; graph’a yeni bağlandı |
| Bing/Yandex | 15 | **55** | Kayıtlı (kullanıcı); env hizası açık |
| Forum/dizin | 5 | **30** | Varlık kabul; kalite/indeks belirsiz |
| Wikipedia | 0 | **0** | Değişmedi |
| Marka arama (GSC) | 12 | **12** | Değişmedi |
| Rekabetçi RAG | 18 | **22** | Biraz yukarı (Maps 17) |
| Place kategori risk | 20 | **50** | Peyzaj GBP’de kaldırıldı; aggregator stale kalabilir |
| **Birleşik AI-öneri** | ~24 | **~38 / 100** | Varlık düzeltildi; öneri eşiği hâlâ aşılmadı |

---

## 4. Asıl kalan kök nedenler (peyzaj tekrar yok)

### P0 — Entity graph / site tutarsızlığı (düzeltildi / deploy bekliyor)

**Olgu:** Canlı site + `identity.json` “12 yorum” + sameAs’ta sosyal yoktu.  
**Etki:** Model/site retrieval “Google 12 yorum” okuyor; sosyal profiller entity’ye bağlanmıyordu.  
**Yapılan kod:** `trust-signals` → 17; `site-contact.social`; `getGeoSameAsUrls`; `identity.json`; llms 3.1+; hakkımızda sameAs.

### P0 — Retrieval’da para sayfa zayıf (lead audit ile aynı)

**Olgu:** GSC’de hizmet CTR ~%0.45; blog tık payı yüksek.  
**Etki:** “Sarıyer temizlik firması öner” → AI sık **yüksek tıklanan / otoriter URL** çeker. Senin money page’lerin gösterimde ama tıklatmıyor → generative cevapta da az.

### P1 — YouTube “var” ama AI-citability düşük

**Olgu:** Kanalda görünen içerik ağırlıklı marka müziği.  
**Etki:** Ahrefs/Profound çizgisinde YouTube güçlü; ama **transcript’te semt+hizmet konuşması** yoksa model “temizlik firması öner”de kanalı kaynak yapmaz.  
**Aksiyon:** 4–8 kısa gerçek iş videosu: “Zekeriyaköy villa ev temizliği / Maslak ofis / cam” — konuşmada marka + semt + telefon.

### P1 — Yorum 17 hâlâ ince eşik

**Olgu:** 17 · 4.9; rakipler aggregator’da benzer veya daha fazla.  
**Etki:** Öneri motorları “güvenli çoğunluk” ister. 17 iyi başlangıç, **30–50** hedef daha gerçekçi.  
Yorum metinleri semt keyword’lü — **koru / teşvik et** (Zekeriyaköy, Tarabya, cam).

### P1 — Forum mention kalitesi belirsiz

**Olgu:** Kullanıcı “çok forum”; bağımsız tarama Reddit/Ekşi exact hit vermedi; emsalo tipi künye var.  
**Etki:** Düşük kaliteli firma dizinleri AI’da **zayıf** veya hiç; Reddit tarzı tartışma thread’i **güçlü**.  
**Aksiyon:** Spam dizin ekleme; mevcut dizinlerde NAP/kategori doğru olsun; organik yerel tartışmada geçmek (sahte hesap yasak).

### P2 — LinkedIn / eski kopya drift

**Olgu:** LinkedIn post’ta “bahçe düzenleme” geçiyor; site peyzaj yok diyor.  
**Etki:** Entity çelişkisi → model güveni düşer.  
**Aksiyon:** LinkedIn bio/post’tan peyzaj dilini temizle.

### P2 — Marka adı çarpışması

**Olgu:** GSC’de zümrüt çim/vadisi.  
**Etki:** Entity resolution zor.  
**Aksiyon:** Her profilde tam isim + Sarıyer/Zekeriyaköy + telefon aynı (sameAs artık yardımcı).

---

## 5. “Öneri” için ne yeterli / ne değil?

| Yeterli değil (tek başına) | Daha etkili kaldıraç |
|----------------------------|----------------------|
| llms.txt var | Money page CTR + Maps yorum hacmi |
| Sosyal hesap açmak | sameAs + semt/hizmet video transcript |
| Bing/Yandex kayıt | Profil URL’lerinin site şemasında görünmesi |
| Forum künyesi | Yüksek otorite tartışma / gerçek yorum |
| 17 yorum | 30+ semt-keyword’lü organik yorum |

---

## 6. 60 günlük nihai plan (peyzaj yok)

1. **Deploy** trust 17 + sameAs + identity (bu diff)  
2. Bing/Yandex/Apple **URL’lerini** Admin GEO + env’e yapıştır (kayıt var, graph’a yaz)  
3. YouTube: haftada 1 gerçek iş videosu (semt+hizmet konuş)  
4. LinkedIn peyzaj dilini scrub  
5. Organik yorum → 30 (mevcut şablonlar)  
6. GSC para sayfa CTR izle (lead recovery sonrası)  
7. Admin Mention Skor: `GEO_CITATION_PROMPTS` × ChatGPT/Perplexity/Gemini — **manuel** baseline  

**Başarı (garanti değil):** brand prompt’ta 17+NAP doğru; yerel prompt’ta ara sıra marka; stale “12 yorum” / peyzaj yok; YT’te ≥5 hizmet videosu.

---

## 7. Sonuç

Senin itirazın kısmen haklıydı: **kanal/sosyal/Bing/Yandex/yorum 17 var; peyzaj kalktı.**  
Önceki rapor bunları eksik saydı.

Ama nihai tablo hâlâ şu: **varlık ≠ öneri.** AI seni önermesi için entity’nin **tutarlı, güncel, içeriği zengin ve retrieval’da görünür** olması lazım. Bugüne kadar en somut kırık, sitenin hâlâ **12 yorum + sameAs’sız identity** ile yayında olmasıydı — bu turda kod tarafı düzeltildi. Bundan sonrası çoğunlukla **içerik (YT) + yorum hacmi + para sayfa CTR + LinkedIn scrub**.

**Garanti yok.**

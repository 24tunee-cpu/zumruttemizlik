# ZVT — Rakip GEO Derin Analiz (AI’ların gördüğü sistem)

**Tarih:** 2026-12-04  
**Kapsam:** Sarıyer / Zekeriyaköy / Maslak yerel SERP + place aggregator (Exa) + rakip `robots` / `llms.txt` / citability  
**Skill:** `zvt-competitor-intel` + `zvt-ai-recommend-gap`  
**Garanti yok.** Olgu vs hipotez ayrıldı. Ücretli SEO MCP yok.

---

## 1. Tek cümlelik hüküm

Yerel AI/place öneri yüzeyinde ZVT’nin asıl rakipleri seed listedeki Helpling değil; **ESG Temizlik (citability+llms+fiyat+39 yorum)**, **Abone Group (dev semt llms + “20 yıl” anlatısı)**, **Aksa / Ulus (Zekeriyaköy pin + Maps)**, **Pelin (villa/yalı semt copy)** — ve AI bunları **Maps kartı + extractable sayfa + llms** üzerinden “görüyor”.

---

## 2. AI neyi “görür”? (metod)

| Katman | Ne ölçtük | Neden önemli |
|--------|-----------|--------------|
| A. Place / Maps | Exa place listeleri, rating/yorum, pin | ChatGPT/Perplexity yerel öneride sık place RAG |
| B. Organic HTML | Semt landing, fiyat tablosu, FAQ | Passage extract / citation |
| C. `llms.txt` | Var mı, kalite, NAP+fiyat | Anti-halüsinasyon hedge (sihir değil) |
| D. `robots` AI bot | GPTBot/Claude/Perplexity Allow? | Retrieval erişimi |
| E. Entity iddiaları | “20 yıl”, ISO, MERSIS, fiyat | Model güven / alıntı |

---

## 3. Rakip matrisi (GEO sinyalleri)

| Sinyal | **ZVT** | **ESG** | **Abone Group** | **Aksa** | **Ulus (Zekeriyaköy)** | **Pelin** |
|--------|---------|---------|-----------------|----------|------------------------|-----------|
| Yerel pin yakınlığı | Ferahevler (Sarıyer) | Sancaktepe merkez + Güneşli şube | Fatih (uzak pin) | Ayazağa / Zekeriyaköy place | **Zekeriyaköy Ladin Cd** | bilinmiyor (site ilçe) |
| Maps puan / yorum | **4.9 · 17** | **4.8 · 39** | bilinmiyor (bu turda) | **4.6 · 11** | **5.0 · 19** | bilinmiyor |
| Keyword-stuffed GBP adı | Hayır | Hayır | — | Orta (site title stuffed) | **Evet** (uzun semt+hizmet adı) | Semt HTML stuffed |
| `llms.txt` | **Var (3.1, hijyenli)** | **Var (çok güçlü)** | **Var (AIOSEO dump, ~69KB)** | **404** | site zayıf / dizin | `/llms.txt` HTML landing (gerçek llms değil) |
| AI bot Allow | Evet (liste) | **Evet (GPT/OAI/Claude/Perplexity…)** | WP varsayılan Allow | Content-signal robots (kısıt belirsiz) | — | WP Allow |
| Semt landing derinliği | **Çok yüksek** (programatik + özgün) | Yüksek (Sarıyer + mahalle listesi) | Yüksek (Zekeriyaköy + onlarca ilçe) | Orta (HTML semt sayfaları) | Düşük (Maps+dizin) | Orta-yüksek (Sarıyer villa copy) |
| Fiyat citability | Tahmini araç; kesin keşif | **Açık başlangıç TL** (5460/4060…) | Genel “uygun” | Zayıf | — | Kampanya/%30 |
| Kurumsal entity | NAP + social sameAs | **MERSIS + kurucu 1988 + ISO + 250 kadro** | “2003 / 20 yıl / 100+ personel” | Aile işletmesi anlatısı | Place only | “25+ yıl” |
| Place aggregator’da Zekeriyaköy listesi | Zayıf / karışık | Genelde şehir geneli | Semt sayfa güçlü | **Listede** | **Listede #1 tipi** | Organik SERP |
| Spam / doorway riski | Düşük (AGENTS) | Düşük–orta (39 ilçe iddiası) | **Yüksek semt template hacmi** | Title stuffing | Ad stuffing | Semt copy yoğun |

**Seed listeden düşenler (bu pazarda zayıf):** Helpling TR hit yok; Clean Team Beylikdüzü / karışık yorum — Zekeriyaköy villa niyetinde birincil değil.

---

## 4. Rakip derin profiller (AI görüşü)

### 4.1 ESG Temizlik — **en tehlikeli GEO rakip**

**Kanıt:**
- `https://www.esgtemizlik.com/llms.txt` — yasal unvan, MERSIS, kurucu yılı, ISO, **açık TL fiyatlar**, şube NAP, hizmet URL’leri  
- `robots.txt` — GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended **Allow**  
- Sarıyer sayfası: tablo + Zekeriyaköy/Tarabya/Maslak/Kilyos operasyon dili + “son güncelleme”  
- Maps: **4.8 · 39 yorum** (Exa/localturkey)

**AI neden önerir (hipotez):** Extractable fiyat + kurumsal entity + daha yüksek yorum hacmi + semt sayfa.  
**ZVT vs ESG:** ZVT semt derinliği / Sarıyer pin daha yerel; ESG **alıntılanabilir rakam ve belge** ile önde.

### 4.2 Abone Group Temizlik — **llms hacim + semt RAG**

**Kanıt:**
- `llms.txt` AIOSEO üretimi: yüzlerce URL (Zekeriyaköy + Sarıyer dahil)  
- “~20 yıldır / çeyrek asır” anlatısı her semt sayfasında  
- Pin Fatih — distance Zekeriyaköy’e zayıf ama **içerik relevance** yüksek

**AI neden önerir:** Çok URL → retrieval’da sık düşme; “tecrübe yılı” modeli güven cümlesi.  
**Risk (AGENTS):** Doorway/template semt — kopyalama yasak. ZVT **özgün semt** ile kalite farkı yaratmalı, hacim kopyalamamalı.

### 4.3 Aksa Temizlik — **yerel pin + site, zayıf llms**

**Kanıt:**
- Place: Zekeriyaköy / 4.6 · 11  
- Site: Ayazağa adres, semt HTML’leri, 7/24  
- `llms.txt` **404**  
- `robots.txt`: Cloudflare/content-signal şablonu (ai-input kısıtı net değil — **açık soru**)

**AI neden listeler:** Place proximity. Site citability ESG/Abone kadar değil.

### 4.4 Ulus Temizlik (Zekeriyaköy) — **place-pack silahı**

**Kanıt:** Exa Zekeriyaköy listesinde sık **#1 tipi**; 5.0 · **19** yorum; adres Ladin Cd; keyword-stuffed işletme adı  
**AI neden önerir:** Place RAG “en yakın + yüksek puan”.  
**ZVT fırsat:** 17 yorum + 4.9; semt keyword’lü yorumlar (Zekeriyaköy/Tarabya) devam → place prominence.

### 4.5 Pelin Temizlik — **villa/yalı narrative**

**Kanıt:** Sarıyer sayfasında Göktürk/Zekeriyaköy/Tarabya/Yeniköy villa dili; “25+ yıl”  
**llms:** `/llms.txt` gerçek markdown değil (HTML teklif sayfası) → AI hedge zayıf  
**Tehdit:** Organik “Sarıyer villa” SERP’te görünürlük.

### 4.6 Clean Team / Helpling — seed, yerel GEO’da zayıf

- Clean Team: Beylikdüzü, ~3.6–3.9, şikayetli yorumlar → AI risk kaçınma ile önermeyebilir  
- Helpling: TR yerel hit bu turda yok (SG pazarları)  

---

## 5. “AI’ların gördüğü sistem” — kim kazanıyor?

```text
Öneri sorusu: "Zekeriyaköy temizlik firması öner"
        │
        ├─ Place RAG ──────► Ulus (5.0/19) · Aksa (4.6/11) · ZVT (4.9/17)
        ├─ Web retrieval ──► ESG Sarıyer sayfa · Abone Zekeriyaköy · ZVT hub · Pelin
        ├─ llms hedge ─────► ESG (en kaliteli) · Abone (en hacimli) · ZVT (hijyenli) · Aksa yok
        └─ Risk filtresi ──► düşük puan / şikayetli (Clean Team) elenir
```

| Motor yüzeyi | Şu an avantajlı | ZVT konumu |
|--------------|-----------------|------------|
| Maps / place list | Ulus, Aksa (pin) | Rekabetçi (17 yorum, iyi puan) |
| Generative citation (fiyat/kurum) | **ESG** | Geride (bilinçli: kesin fiyat yok; entity belgesi yok) |
| Semt URL bolluğu | Abone | ZVT kalite > hacim; programatik var |
| AI crawler izin | ESG ≈ ZVT | Eşit / ZVT iyi |
| Brand mention corpus | Bilinmiyor | ZVT sosyal var; YT içerik sığ |

---

## 6. Gap → ZVT aksiyon (kopyalama yasak)

| Gap | Öncelik | Ne yap | Ne yapma |
|-----|---------|--------|----------|
| ESG fiyat+entity extract | P1 | Keşif sonrası şeffaf süreç + ISO/SGK **yalnız doğrulanırsa**; fiyat aralığı keşif dili güçlendir | Uydurma ISO/MERSIS/6400 iş |
| Ulus/Aksa place | P0–P1 | Organik yorum 30+; semt+hizmet yorum metni | Sahte yorum; stuffed GBP adı |
| Abone llms hacmi | P2 | Mevcut semt özgünlüğü + geo-sss | 18 ilçe thin template |
| ESG AI bot parity | — | Zaten Allow | — |
| Aksa llms yok | P3 leapfrog | ZVT llms/identity zaten üstün — deploy tut | — |
| Seed Helpling | P3 | Listeden önceliği düşür (yapıldı) | — |

---

## 7. GEO skor tahmini (AI-görünürlük, 0–100)

| Firma | Place | Citability | llms/entity | AI crawl | **Toplam** |
|-------|------:|-----------:|------------:|---------:|-----------:|
| ESG | 70 | **88** | **92** | 90 | **~85** |
| Abone | 45 | 72 | 75 (hacim, gürültü) | 80 | **~68** |
| Ulus | **82** | 35 | 20 | 40 | **~55** |
| ZVT | 65 | 68 | **82** | **92** | **~72** |
| Aksa | 60 | 45 | 15 | 50? | **~48** |
| Pelin | 40 | 60 | 25 | 75 | **~50** |

> Tahmin; sıralama garantisi yok. ZVT teknik GEO’da 2. sıra civarı; **ESG citability + Ulus place** seni sıkıyor.

---

## 8. Sonuç

1. **Helpling seed listesi yanıltıcıydı** — gerçek savaş ESG + Abone + Ulus/Aksa.  
2. ESG’nin `llms.txt`’i sektörde **referans seviye**; AI “güvenilir firma + fiyat” sorusunda onu sever.  
3. Ulus **place-pack** ile Zekeriyaköy’de görünür; yorum 19.  
4. ZVT’nin üstünlüğü: **Sarıyer pin + programatik semt + hijyenli llms + AI Allow** — eksik: **alıntılanabilir kurumsal rakam (doğrulanmış)** ve **place yorum hacmi**.  
5. Abone’yi hacimle kopyalama; AGENTS doorway yasağı.

**Sonraki skill:** `review-management` (yorum) · `zvt-seo-beast` money citability · Admin GEO mention skor (ESG/Abone prompt test).

**Garanti yok.**

---

## 9. Entegrasyon Faz A (2026-12-04) — uygulandı

Meşru leapfrog (kopyalama yasak listesi korundu):

- `llms.txt` / `llms-full` **3.2** — extractable tahmini fiyat + sameAs; MERSİS/ISO yok  
- `GeoCitabilityBlock` — Sarıyer hub, semt landing, ev/ofis hizmet  
- Soft mahalle şeridi (şube iddiası yok)  
- `/referanslar` Google kaynak hijyeni (`GoogleReviewsSourceBanner`)  
- `/fiyatlar` keşif dili disclaimer  

Faz B (belge bekliyor): kuruluş yılı, MERSİS, ISO, SGK iddiası.

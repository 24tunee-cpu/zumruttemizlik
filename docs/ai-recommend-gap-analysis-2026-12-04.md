# ZVT — Yapay Zekâ Neden Önermiyor? (Derin GEO/AEO Analizi)

**Tarih:** 2026-12-04  
**Kapsam:** Canlı site (`robots`, `llms.txt` 3.1, `identity.json`) · `seo:geo-audit` · `geo:validate-llms` · web mention taraması (Google/Web, Reddit, YouTube) · place aggregator (Exa) · GSC marka sinyali (önceki audit) · AGENTS / `geo-entity`  
**Garanti yok.** Olgu vs hipotez ayrıldı.  
**llms.txt ≠ sıralama / citation sihri** (Google Search Central + Zyppy / SE Ranking çizgisi; AGENTS §6).

---

## 1. Tek cümlelik hüküm

Yapay zekâlar seni önermiyor çünkü **site teknik olarak “AI-ready” olsa da**, öneri motorlarının asıl güvendiği **üçüncü taraf entity kanıtı** (Maps yorum hacmi, Reddit/YouTube/Wikipedia mention, Bing/Apple dizin, rakipsiz place listeleri) **neredeyse yok**; üstüne **yanlış kategori (peyzaj / dry cleaner) entity kirliliği** seni “güvenilir yerel temizlik firması” kümesinden uzaklaştırıyor.

---

## 2. Ne ölçtük? (metod)

| Katman | Araç / kaynak | Sonuç özeti |
|--------|----------------|-------------|
| AI crawler erişimi | Canlı `/robots.txt` | GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, Bytespider → **Allow** (admin/api hariç) |
| Entity / NAP | `geo:validate-llms` + canlı `llms.txt` + `identity.json` | **OK** — NAP tutarlı; 7 hizmet + semt money URL |
| Site GEO audit | `npm run seo:geo-audit` | High **0** · Medium **0** · Info 8 |
| Marka web araması | `"Zümrüt Vadi Temizlik"` | Sonuçlar çoğunlukla **kendi site + LinkedIn + Exa place** |
| Reddit | marka + Zekeriyaköy temizlik | **Marka mention = 0** (İstanbul temizlik thread’lerinde Armut / komşu tavsiyesi) |
| YouTube | marka + Zekeriyaköy temizlik | **Marka kanal / mention = 0** |
| Place aggregator | Exa place kartı | Kategori hatası: **Dry Cleaner + Landscaper and Gardener** |
| Rakip RAG | Zekeriyaköy firma sorguları | Aksa, Abone Group, Ulus Temizlik place listelerinde öne çıkıyor |
| Organik marka talebi | GSC (önceki audit) | Marka benzeri sorgular çoğunlukla **yanlış entity** (`zümrüt çim` vb.); gerçek marka araması ≈ yok |

**Bu turda yapılmayanlar (sınır):** Canlı ChatGPT/Perplexity/Gemini oturumundan otomatik scrape yok (AGENTS: sahte mention yok; admin mention skor kartı manuel). Kullanıcı panelinden `GEO_CITATION_PROMPTS` ile haftalık kayıt önerilir.

---

## 3. AI “öneri” nasıl çalışır? (ZVT bağlamı)

Yerel hizmet (“Zekeriyaköy temizlik firması öner”) sorularında modeller tipik olarak şunları birleştirir:

1. **Retrieval** — Bing/Google sonuçları + Maps/place API türevleri  
2. **Entity graph** — aynı isim/adres/telefonun birden fazla kaynaktan tutarlı geçmesi  
3. **Sosyal kanıt** — yorum sayısı × puan, Reddit/YouTube gibi yüksek ağırlıklı corpus  
4. **Risk kaçınma** — az bilinen markayı isim vermek yerine genel tavsiye (“komşuya sor”, “Google’da yüksek puanlı bak”)  

Senin sitedeki `llms.txt` / schema **(1) ve (2)’nin site tarafını** güçlendirir.  
**Öneri** ise büyük ölçüde **(2 off-site) + (3)** ister. Bunlar zayıfsa model seni **atlanır** veya hiç “bilmez”.

---

## 4. Skor kartı (0–100) — kanıta dayalı tahmin

| Boyut | Skor | Kanıt |
|-------|-----:|-------|
| AI crawler erişimi | **92** | robots Allow; sitemap/feed keşfi var |
| On-site entity / NAP / llms | **88** | validate OK; canlı 3.1; identity.json hizalı |
| Sayfa citability (para URL) | **68** | Sarıyer/Zekeriyaköy FAQ + kısa cevap var; hizmet sayfalarında “özet” kutusu var; yine de 3. taraf consensus yok |
| GBP / Maps sosyal kanıt | **38** | 4.9 puan güçlü; **12 yorum** öneri eşiği için zayıf |
| Bing / Apple / Yandex citation | **15** | Kodda `pending_manual` (AGENTS A3) |
| Reddit mention | **5** | Marka 0 |
| YouTube mention | **5** | Marka 0 |
| Wikipedia / Wikidata | **0** | Yok (küçük işletme için beklenen; notability yok) |
| LinkedIn / sosyal | **28** | LinkedIn var (~153 takipçi); “Founded 2026” → **yeni / ince entity** sinyali |
| Place aggregator doğruluğu | **20** | Exa: Dry Cleaner + **Landscaper** — aktif zarar |
| Marka arama talebi (GSC) | **12** | Yanlış entity çarpışması; organik marka yok |
| Rekabetçi RAG payı (Zekeriyaköy) | **18** | Rakipler aggregator + “20 yıl” anlatısı ile listeleniyor |
| **Birleşik AI-öneri hazırlık** | **~24 / 100** | Teknik site iyi; **öneri motoru girdisi zayıf** |

> Skorlar ölçüm cihazı değil; bu auditteki kanıtların sentezi. Citation **garantisi yok**.

---

## 5. Kök nedenler (öncelik sırası)

### P0 — Entity kirliliği (aktif zarar)

**Olgu:** Exa place kartında ZVT = *Dry Cleaner* + *Landscaper and Gardener*; peyzaj AGENTS’te hâlâ GBP panelinden kaldırılacak diye açık.  
**Etki:** AI / place retrieval “Sarıyer villa temizlik” ile “peyzaj / kuru temizleme” entity’sini karıştırır veya güven skoru düşer.  
**Hipotez (yüksek):** Bu, “neden önermiyor”un teknik site hijyeninden **daha ağır** bir nedeni.

**Aksiyon (panel / dizin — kod değil):**
1. GBP’den **Peyzaj Mimarı** + (yoksa) Tekne kategorilerini kaldır  
2. Açıklamadan peyzaj dili çıkar  
3. Yanlış citation’ları düzelt (`peyza` rehberleri vb. — `GEO_GBP_CHECKLIST`)  
4. Exa/Bing/Apple kartlarını NAP + **Temizlik Hizmetleri** ile yeniden doğrula  

### P0 — Yorum hacmi eşiği

**Olgu:** Google **4.9 · 12 yorum**.  
**Etki:** Yerel öneride modeller ve kullanıcılar “çok yorumlu + yüksek puan” tercih eder. 12 yorum = kalite sinyali var, **hacim yok**. Ulus Temizlik aggregator’da 5.0 (19) gibi rakamlar listede görünüyor.  
**Aksiyon:** İş sonrası organik yorum isteği (`GEO_REVIEW_REQUEST_TEMPLATES`); burst/sahte yorum **yasak**. Hedef: 30 → 50+ gerçek yorum (zaman içinde).

### P1 — Off-site mention yokluğu (AI corpus boşluğu)

**Olgu:** Reddit 0 · YouTube 0 · Wikipedia 0 · web sonuçları self-hosted.  
Ahrefs/Profound çizgisinde (skill `geo-brand-mentions`): **unlinked brand mention**, backlink’ten güçlü korelasyon; platform ağırlığı YouTube > Reddit > Wikipedia.  
**Etki:** Retrieval “Zekeriyaköy temizlik öner” deyince model **seni bilmiyor**; genel tavsiye veya rakip/platform (Armut) üretir.

**Aksiyon (etik, AGENTS uyumlu):**
- Sahte forum / PBN / mention farm **yasak**  
- Gerçek: iş videosu (önce/sonra, villa checklist) → YouTube  
- Yerel Facebook/WhatsApp site gruplarında **müşteri** önerisi (resmi spam yok)  
- LinkedIn’de Sarıyer/Maslak operasyon yazıları (zaten kanal var)  
- Bing Places + Apple Business Connect URL → env + Admin GEO tracker  

### P1 — Rakip RAG üstünlüğü

**Olgu:** Zekeriyaköy sorgularında Aksa, Abone Group (“~20 yıldır”), Ulus Temizlik place listelerinde.  
**Etki:** Model “firma öner” deyince **retrieval’da görünen isimleri** tekrarlar. Senin site Google’da çıksa bile aggregator listesinde yoksa veya zayıfsa atlanır.  
**Aksiyon:** Semt money page citability (zaten iyi) + Maps yorum + Bing/Apple; rakip site kopyalama / sahte “20 yıl” **yasak**.

### P2 — Marka adı çarpışması

**Olgu:** GSC’de `zümrüt çim`, `zümrüt vadisi`, `zümrüt otopark` benzeri yanlış entity. LinkedIn “Founded 2026”.  
**Etki:** Entity resolution zor; “Zümrüt Vadi Temizlik” = zayıf unique fingerprint.  
**Aksiyon:** Her dış profilde tam legal isim + Sarıyer/Zekeriyaköy + telefon aynı; `alternateName` zaten identity’de var — dışarıda da “Sarıyer Zekeriyaköy temizlik şirketi” eşlemesi.

### P2 — Organik para sayfa zayıflığı (dolaylı)

**Olgu (önceki lead audit):** Hizmet CTR ~%0.45; blog tık payı yüksek.  
**Etki:** AI Overview / Search retrieval sık **yüksek tıklanan / otoriter URL** tercih eder. Para sayfa zayıf tıklanıyorsa generative cevapta da az görünür.  
**Aksiyon:** Lead recovery (meta/H1/CTR) devam; offtopic blog noindex (yapıldı).

### P3 — On-site llms / schema (azalan getiri)

**Olgu:** Canlı llms 3.1 mükemmel hijyen; geo-audit High 0.  
**Etki:** Halüsinasyonu azaltır; **tek başına öneri üretmez**. Daha fazla llms satırı = düşük ROI.

---

## 6. Citability (on-site) — örneklem

| URL | Güçlü yan | Zayıf yan | Tahmini citability |
|-----|-----------|-----------|-------------------|
| `/bolgeler/sariyer` | Özet + FAQ + NAP + semt operasyon | Fiyat aralığı “tahmini” (doğru) | 72 |
| `/bolgeler/sariyer/zekeriyakoy` | Villa checklist, süreç | 3. taraf kanıt yok | 75 |
| `/bolgeler/sariyer/zekeriyakoy-ev-temizligi` | Niyet tek; soru H2 | “Temizlik Temizlik” H1 gürültüsü riski | 70 |
| `/hizmetler/ev-temizligi` | Kısa cevap kutusu | Genel İstanbul; yerel entity daha zayıf | 62 |
| `/` | FAQ + trust 4.9/12 | Hero CRO; uzun sayfa | 65 |
| Offtopic blog (noindex) | — | AI’ya “temizlik firması” sinyali karıştırırdı; noindex doğru | n/a |

**Sonuç:** Citability **yeterli başlangıç**; eksik olan **alıntılanacak dış kaynaklarda markanın geçmesi**.

---

## 7. Prompt bankası — beklenen sonuç (manuel test)

`GEO_CITATION_PROMPTS` ile ChatGPT / Perplexity / Gemini / AI Overview’da kaydet:

| Prompt tipi | Beklenen (bugün) | Hedef (90 gün) |
|-------------|------------------|----------------|
| `zekeriyakoy` / `sariyer-ev` | Marka yok veya rakip | Marka mention veya URL |
| `zumrut-vadi` (brand) | Site/NAP doğru veya kısmi | Doğru telefon + URL |
| `genel-istanbul` | Helpling / genel tavsiye | ZVT nadiren (gerçekçi) |
| Fiyat | Genel aralık / “keşif” | ZVT fiyat aracı URL |

Admin: `/admin` GEO Mention Skor kartı — scraping yok, manuel outcome.

---

## 8. Ne işe yaramaz? (yasak / yanılsama)

| Yanlış inanç | Gerçek |
|--------------|--------|
| “llms.txt yazdık → ChatGPT önerir” | Anti-halüsinasyon hijyeni; citation korelasyonu zayıf/yok |
| “1300 blog = AI otoritesi” | Offtopic seyreltir; temizlik niyeti dışını noindex |
| “Sahte yorum / forum mention” | AGENTS yasak; risk + ceza |
| “Indexing API / IndexNow = AI öneri” | Keşif ping; öneri değil |
| “Wikipedia sayfası açalım” | Notability yoksa reddedilir; uydurma kaynak yasak |

---

## 9. 90 günlük öncelik planı (P0→P3)

### Hafta 1–2 (P0)
1. GBP kategori scrub (Peyzaj/Tekne) — **panel**  
2. Yanlış dizin/place kategori düzeltme (Exa/Bing vb. besleyen kaynaklar)  
3. 5–10 gerçek iş sonrası yorum isteği (şablon hazır)  
4. Mention skor: 8 prompt × 3 motor baseline kaydı  

### Hafta 3–6 (P1)
5. Bing Places + Apple Business Connect tamamla → env + citation tracker  
6. 2–4 gerçek iş videosu (YouTube) — semt + hizmet adı konuşmada  
7. LinkedIn’de Sarıyer/Maslak operasyon yazıları (NAP tutarlı)  
8. Para sayfa CTR izleme (GSC) — AI dolaylı retrieval  

### Hafta 7–12 (P2)
9. Yorum 30+ (organik)  
10. Yerel PR / emlak ofisi / site yönetimi **gerçek** referans (uydurma yok)  
11. Prompt bankası yeniden ölç → Admin skor kartı trend  
12. Gerekirse 1–2 ek semt×hizmet **yalnız özgün içerikle**  

**Başarı ölçütü (garanti değil):** brand prompt’ta doğru NAP; yerel prompt’ta en az ara sıra marka mention; Exa/GBP’de peyzaj yok; yorum ≥30.

---

## 10. Teknik checklist (zaten yeşil olanlar)

- [x] AI bot Allow (`robots.txt`)  
- [x] `llms.txt` / `llms-full` 3.1 + NAP validate  
- [x] `identity.json` canlı  
- [x] AggregateRating schema scrub (önceki recovery)  
- [x] Offtopic blog noindex yolu  
- [x] geo-audit High/Medium 0  
- [ ] Bing/Apple URL env  
- [ ] GBP Peyzaj scrub (manuel)  
- [ ] Mention skor baseline (manuel)  

---

## 11. Sonuç

**Sorun “site AI’ya kapalı” değil.**  
Sorun: **AI öneri = off-site entity + sosyal kanıt + temiz kategori**; bunlarda ZVT **ince ve kirlenmiş**.  

Önümüzdeki kaldıraç sırası: **kategori/entity temizliği → yorum hacmi → Bing/Apple → YouTube/Reddit organik mention → (sonra) citability mikro-iyileştirme**.  
Kod/llms tarafında büyük kazanç kalmadı; **işletme + GBP + gerçek içerik** kazandırır.

**Garanti yok.** Bu rapor ölçülebilir hipotezler ve öncelik verir; ChatGPT’te “her zaman 1. sırada önerileceksin” vaadi vermez.

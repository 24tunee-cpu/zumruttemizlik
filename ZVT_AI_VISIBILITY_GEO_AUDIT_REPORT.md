# ZVT AI Visibility & GEO Audit Report

**Denetim tarihi:** 2026-11-08  
**Kapsam:** https://www.zumrutvaditemizlik.com + repo (salt okunur)  
**Kural:** Bu turda hiçbir optimizasyon / kod / DNS / hosting değişikliği uygulanmadı.  
**Anayasa:** `AGENTS.md` + `src/config/site-contact.ts` üstün kaynak.  
**Uyarı (brief vs gerçek):** Brief’te “Bahçe düzenlemesi” listelenmiş; canlı site + anayasa **peyzaj/bahçe düzenleme hizmeti sunmaz**. Bu rapor uydurma hizmet önermez.

---

## A. Yönetici Özeti

Zümrüt Vadi Temizlik’in AI/GEO altyapısı **teknik keşif açısından güçlü bir tabanda**: robots.txt AI botlarına açık, çoklu sitemap + feed, `llms.txt` / `llms-full.txt` / `llms-inventory.txt`, `identity.json`, ARD `ai-catalog.json`, SSR JSON-LD (Organization + LocalBusiness/HomeAndConstructionBusiness + WebSite + FAQPage + ItemList), AggregateRating scrub’ı bilinçli, NAP tek kaynak, Sarıyer/Zekeriyaköy programatik matris + semt landing’ler mevcut.

**En önemli bulgular (kanıtlı):**

1. **Bot erişimi ≠ önerilme garantisi.** Test anında GPTBot / OAI-SearchBot / ClaudeBot / PerplexityBot / Bingbot / Google-Extended vb. ana sayfaya **HTTP 200** aldı; bu, ChatGPT/Gemini/Claude’da “önerilir” anlamına gelmez.
2. **Lokal env’de GSC / IndexNow / Bing-Apple citation URL’leri eksik görünüyor**; Vercel prod notu (script) IndexNow+GBP dolu, **GSC_* ve MAPS_* prod’da da tarihsel olarak eksik/uyumsuz** olabilir — panel erişimi olmadan kesin prod durumu bilinmiyor.
3. **Mobil LCP / JS yükü** önceki PSI/SEOptimer ölçümlerinde zayıf (lab); alan CWV bu denetimde ölçülmedi.
4. **Otorite boşluğu:** yeni domain (~2026-07), zayıf/kirli citation (peyzaj rehberi riski), 12 Maps yorum — AI ve local için sınırlı kanıt kütlesi.
5. **İçerik niyet boşlukları:** “lüks villa”, “taşınma öncesi/sonrası”, “boş/dolu ev”, “bina temizliği” ayrı kanonik hizmet sayfası olarak yok (7 seed hizmet); villa/taşınma metinleri semt/hizmet içeriğine gömülü.
6. **PWA manifest / ai.txt yok** — zorunlu değil; eksik = düşük öncelik.
7. **http → https → www çift hop** (308+308) lab’de yönlendirme maliyeti üretebilir.

**Genel teşhis:** “Bulunabilir + anlatılabilir” seviye iyi; eksikler çoğunlukla **ölçüm/entegrasyon (GSC), otorite/citation hijyeni, niyet sayfaları, mobil hız** ve **GBP panel manuel temizliği**.

---

## B. Platform Bazlı AI Görünürlük Tablosu

| Platform | Bot erişimi (robots + smoke) | Teknik uygunluk | Eksikler | Durum |
|---|---|---|---|---|
| ChatGPT (Search) | OAI-SearchBot **Allow**; smoke 200 | SSR HTML, schema, llms, sitemap | Öneri/atıf oranı **bilinmiyor**; eğitim≠arama | Güçlü altyapı / sonuç bilinmiyor |
| ChatGPT (eğitim) | GPTBot **Allow**; smoke 200 | Ayrı politika (OpenAI docs) | İstenirse eğitim opt-out bilinçli karar | Politika açık; strateji kararı bekliyor |
| ChatGPT-User | Allow; smoke 200 | Kullanıcı tetikli fetch; robots her zaman geçerli olmayabilir | Log’da IP doğrulama yok | Erişim OK; öneri bilinmiyor |
| Google Search | Googlebot Allow; smoke 200 | Canonical, sitemap, indexable meta | Canlı indeks/CWV **GSC erişimi yok** | Altyapı iyi; indeks sağlığı bilinmiyor |
| Google Gemini / Extended | Google-Extended **Allow** (Search’ten ayrı) | Grounding/training kontrolü açık | AIO görünürlüğü bilinmiyor | Politika OK; etki bilinmiyor |
| Claude | ClaudeBot + anthropic-ai Allow; smoke 200 | SSR + entity dosyaları | Atıf/öneri bilinmiyor | Altyapı iyi |
| Perplexity | PerplexityBot Allow; smoke 200 | Kaynaklanabilir HTML + SSS | Canlı atıf bilinmiyor | Altyapı iyi |
| Microsoft Copilot / Bing | Bingbot Allow; IndexNow kodu var | Feed + sitemap | Lokal `INDEXNOW_KEY` MISSING; Bing Places URL yok | Kısmi |
| Meta AI | meta-externalagent Allow; smoke 200 | — | Resmî ranking etkisi bilinmiyor | Erişim OK |
| Brave / You.com / diğer | Doğrudan bot token’ları robots’ta yok | Genel `*` Allow | Resmî dokümantasyon bu turda tam doğrulanmadı | Bilinmiyor / varsayılan crawl |

**Ayırım (zorunlu):** Erişilebilmek ≠ indekslenmek ≠ AI cevabında kaynak gösterilmek ≠ işletmenin önerilmesi.

---

## C. Teknik SEO Bulguları

### C1. robots.txt AI + arama botları açık
- **Tanım:** Public içerik Allow; admin/api/login/query gürültüsü Disallow; AI UA grubu açık.
- **Kanıt:** Canlı `/robots.txt` 200; `src/app/robots.ts` satır 17–74.
- **Etki:** ChatGPT Search (OAI-SearchBot) ve Gemini Extended için engel yok.
- **Çözüm (öneri):** Eğitim (GPTBot) vs arama (OAI-SearchBot) ayrımını iş kararı olarak belgele; şu an ikisi de açık.

### C2. Çoklu sitemap + feed keşfi
- **Kanıt:** robots Sitemap listesi; root sitemap 33 loc; `/bolgeler/sitemap.xml` ~152 URL; `/feed.xml` 200.
- **Etki:** Programatik + blog keşfi güçlü.
- **Not:** Feed’lerin sitemap satırında listelenmesi Google için “ek kanal”; zararsız.

### C3. HTTP / yönlendirme
- **Kanıt:** `http://zumrutvaditemizlik.com/` → 308 → `https://zumrutvaditemizlik.com/` → 308 → `https://www.zumrutvaditemizlik.com/`.
- **Etki:** Lab PSI “çoklu yönlendirme” uyarısı; crawl için kabul edilebilir ama tek hop tercih edilir.
- **Çözüm (öneri):** Apex’ten doğrudan www+https (DNS/hosting).

### C4. Canonical / title / H1 (ana sayfa)
- **Kanıt (HTML parse 2026-11-08):**  
  - title: `İstanbul Temizlik Şirketi | Sarıyer ve Zekeriyaköy`  
  - canonical: `https://www.zumrutvaditemizlik.com`  
  - H1 (SSR): `Sarıyer & Zekeriyaköy temizlik şirketi`  
  - description: Sarıyer/Zekeriyaköy + Google 4.9 · 12 + telefon
- **Etki:** Yerel niyet + marka hizası iyi.
- **Not:** Client hero geo kişiselleştirmesi hydrate sonrası metni değiştirebilir; SSR H1 SEO için korunuyor.

### C5. AggregateRating scrub (bilinçli)
- **Kanıt:** Ana sayfa 3 JSON-LD bloğunda AggregateRating/Review **yok**; `src/lib/seo.ts` / `enhanced-schema.ts` deprecation notları; `docs/gsc-ga4-recovery-2026-11-04.md`.
- **Etki:** GSC “parent_node / self-serving review” riski azaltılmış.
- **Uyarı:** Brief’teki Review/AggregateRating talebi — yalnızca doğrulanabilir + Google kurallarına uygunsa; mevcut politika doğru.

### C6. Manifest / ai.txt
- **Kanıt:** `/manifest.json`, `/site.webmanifest`, `/ai.txt` → **404**.
- **Etki:** PWA/keşif için kritik değil; AI ranking faktörü değil.
- **Öneri:** İsteğe bağlı webmanifest; `ai.txt` resmi standart değil → zorunlu kılma.

### C7. IndexNow / GSC env (lokal kanıt)
- **Kanıt:** `npx tsx scripts/verify-seo-env.ts` → lokal `INDEXNOW_KEY`, `GSC_*`, Bing/Apple URL **MISSING**; GSC usable: **no**. Script notu: Vercel’de IndexNow/GBP tarihsel dolu olabilir, GSC/Maps eksik kalabilir.
- **Etki:** Bing keşif pingi ve GSC otomasyonu lokal/otomasyon katmanında zayıf.
- **Çözüm:** Prod env panel doğrulama (değer okunmadan).

### C8. Performans (önceki ölçüm + mimari)
- **Kanıt:** Bu turda yeni PSI koşturulmadı. Önceki raporlar: mobil LCP ~4.2–4.9s, JS ~0.5MB. Kodda Dexter/GA defer mevcut.
- **Etki:** Mobil UX + dolaylı sıralama riski.
- **Durum:** Kısmen iyileştirilmiş; alan verisi bilinmiyor.

### C9. Soft 404 / sahte hizmet URL
- **Kanıt:** `/hizmetler/bahce-duzenleme` ve `/bolgeler/sariyer/bahce-duzenleme` → **404** (doğru).
- **Etki:** Brief’teki “bahçe düzenlemesi” iddiası siteyle çelişir; uydurma sayfa açılmamalı.

---

## D. GEO ve AEO Bulguları

### Güçlü yanlar
- Marka tutarlı: `site-contact`, llms, identity, schema.
- Hizmet tanımları: 7 kanonik hizmet + programatik ilçe×hizmet.
- Lokasyon: Sarıyer hub, Zekeriyaköy/Maslak/Tarabya/Bahçeköy/Uskumruköy landing’ler.
- AEO: home FAQ + WhyChoose kalite/garanti sınırı pasajı + `/geo-sss` + `/sss/[topic]`.
- Makine dosyaları: llms hierarchy, identity, ARD catalog.
- Fiyat dürüstlüğü: tahmini online / kesin keşif sonrası (llms bot kuralları).

### Eksikler
| Konu | Bulgu |
|------|--------|
| Niyet sayfaları | “Lüks villa temizliği”, “taşınma öncesi/sonrası”, “boş/dolu ev”, “bina temizliği” ayrı URL olarak zayıf/yok |
| E-E-A-T kanıtı | 12 yorum; gerçek iş fotoğrafı (stok Unsplash yedekleri hâlâ kodda) |
| llms.txt tarih | Canlı llms “Son güncelleme: 2026-10-30” — içerik güncellenmiş olabilir; doküman kimliği bayat |
| AI önerilme | Canlı prompt/atıf ölçümü bu turda yok |
| JS bağımlı UI | Hesaplayıcı/widget client; ana anlatı SSR’da mevcut (iyi) |

### Örnek niyet ↔ mevcut karşılık
| Niyet | Mevcut karşılık | Boşluk |
|-------|-----------------|--------|
| Sarıyer güvenilir villa temizliği | `/bolgeler/sariyer`, Zekeriyaköy villa metinleri | “lüks villa” ayrı landing yok |
| Zekeriyaköy inşaat sonrası | pair + hizmet sayfaları | İçerik var; CTR/sıralama bilinmiyor |
| Taşınma öncesi ev temizliği | Semt metinlerinde geçiyor | Ayrı hizmet/çözüm URL’si yok |
| Villa cam / kış bahçesi camı | Cam hizmeti + semt FAQ | “kış bahçesi camı” özel sayfa yok |
| Bahçe düzenleme | 404 + anayasa yasak | Brief’i düzelt; hizmet ekleme |

---

## E. Schema ve Entity Bulguları

### Mevcut (ana sayfa, parse)
| Blok | Tipler |
|------|--------|
| Root graph | Organization, LocalBusiness+HomeAndConstructionBusiness, PostalAddress, GeoCoordinates, OpeningHoursSpecification, City/AdministrativeArea, Offer→Service, WebSite, SearchAction |
| ItemList | Hizmet listesi |
| FAQPage | Home AEO SSS |

- `@id`: `#organization` / `#business` kullanımı kodda mevcut (`root-schema.ts`).
- `alternateName`: Sarıyer/Zekeriyaköy hizası (H1 ile semantik köprü).
- **AggregateRating / Review JSON-LD yok** (bilinçli).
- CleaningService: `additionalType` bazı hizmet/semt sayfalarında.
- Person şeması: kurucu kişi doğrulanmış entity olarak zorunlu değil; yoksa ekleme.

### Önerilen (uygulama yok)
- Rich Results Test’i GSC/URL Inspection ile doğrula (erişim gerekli).
- Service sayfalarında provider `@id` → `#business` tutarlılığı (kodda kısmen var) sayfa örneklem audit.
- VideoObject yok — video içeriği yoksa ekleme.

---

## F. Local SEO Bulguları

| Sinyal | Durum | Kanıt |
|--------|--------|-------|
| NAP | Site kodunda Ferahevler No:10, 34457, 0551 925 09 43 | `site-contact.ts` |
| GBP pin / Place ID | Kodda Place ID var; env override lokal MISSING | site-contact + verify-env |
| Öncelik semtler | Zekeriyaköy, Maslak, Tarabya, Bahçeköy, Uskumruköy | programmatic-seo + sitemap |
| Harita/yorum sayfası | `/harita-ve-yorumlar` 200 | Canlı |
| Trust | Google 4.9 · 12 (doğrulanmış trust-signals) | HTML desc + config |
| Peyzaj kategorisi | Checklist: GBP’den kaldır | `GEO_GBP_CHECKLIST` |
| Citation hijyen | peyzajrehber.com.tr riski (önceki SEOptimer) | Panel + dizin manuel |
| Bing/Apple Places | URL env lokal yok | verify-env |
| GBP panel erişimi | **Yok** — profil ayarları iddia edilmedi | — |

**Sarıyer/Zekeriyaköy:** İçerik derinliği görece güçlü; GSC pozisyon/CTR bu turda ölçülmedi (önceki recovery doc: Sarıyer hub zayıf pozisyon geçmişi).

---

## G. İçerik Eksikleri (yalnız öneri başlıkları)

1. `/cozumler/tasinma-oncesi-sonrasi-temizlik` (veya eşdeğer intent) — niyet sayfası.  
2. `/cozumler/lux-villa-temizligi-sariyer` — lüks villa niyeti (peyzaj yok).  
3. `/bolgeler/sariyer/zekeriyakoy` altına “kış bahçesi / geniş cam” FAQ genişletmesi.  
4. Boş/dolu ev temizliği SSS + kısa rehber (ayrı thin URL spam’siz).  
5. Gerçek önce/sonra galeri (stok azalt).  
6. llms.txt “Son güncelleme” tarihini içerikle senkron tut.  
7. Brief’ten “Bahçe düzenlemesi”yi çıkar; dış dünyadaki yanlış citation’ı düzelt.

---

## H. Önceliklendirilmiş Aksiyon Planı

### P0 — Kritik
| Madde | Fayda | Risk | Zorluk | Bağımlılık | Dosya/alan | Süre |
|-------|-------|------|--------|------------|------------|------|
| Brief/iş iddiasından peyzajı çıkar; yanlış dizinleri düzelt | Yanlış entity / GBP riski | Düşük | Düşük | GBP + dizin panelleri | Panel (kod değil) | 1–2s |
| Prod’da indeks engeli yok doğrula (GSC Coverage) | Trafik kaybı önleme | Orta | Orta | GSC hesabı | GSC | 2–4s |

### P1 — Yüksek
| Madde | Fayda | Risk | Zorluk | Bağımlılık | Dosya/alan | Süre |
|-------|-------|------|--------|------------|------------|------|
| GSC service account + property env (prod) | Ölçüm + otomasyon | Yanlış JSON sızıntısı | Orta | GCP SA | Vercel env | 2–4s |
| IndexNow key prod/lokal hizası | Bing keşif | Düşük | Düşük | INDEXNOW_KEY | env + public key txt | 1s |
| Apex→www tek hop | PSI yönlendirme | DNS hata | Orta | DNS/Vercel | Domain | 1–2s |
| Mobil LCP/JS (alan + lab) | UX + CWV | Aşırı defer analitik kaybı | Yüksek | PSI/CrUX | Dexter/GA/bundle | 1–3g |
| MAPS_* prod sync (varsa local) | Yorum sync | OAuth sızıntısı | Orta | Google Cloud | Vercel env | 2s |

### P2 — Orta (GEO/AEO/içerik)
| Madde | Fayda | Risk | Zorluk | Bağımlılık | Dosya/alan | Süre |
|-------|-------|------|--------|------------|------------|------|
| Taşınma / lüks villa / cam niyet sayfaları (özgün) | AI + SERP niyet | Thin content | Orta | Onay + içerik | `cozumler` / programmatic | 3–7g |
| llms tarih + inventory senkron | Entity tutarlılık | Düşük | Düşük | — | `public/llms.txt` | 1s |
| Bing Places + Apple Business | Citation | Spam dizin tuzağı | Orta | Hesap | env + Admin GEO | 2–5g |
| Stok görsel → gerçek foto | E-E-A-T | — | Orta | Çekim | `public/images` | sürekli |
| AI atıf ölçümü (manuel prompt bank) | GEO KPI | Subjektif | Düşük | — | `GEO_*` prompts | haftalık |

### P3 — Uzun vadeli
| Madde | Fayda | Risk | Zorluk | Bağımlılık | Süre |
|-------|-------|------|--------|------------|------|
| Organik/yerel backlink (spam değil) | Otorite | PBN cezası | Yüksek | PR | aylar |
| Yorum hızı (doğal) | Local + AI güven | Burst spam | Orta | Operasyon | aylar |
| SPF/DMARC | Mail güven | Yanlış DNS | Düşük | DNS | 1s |
| isteğe bağlı webmanifest | PWA UX | — | Düşük | — | 2–4s |
| GPTBot eğitim opt-out kararı | Politika | Search etkilenmez (OpenAI: ayrı botlar) | Düşük | İş kararı | 1s |

---

## I. Önerilen Dosya Değişiklikleri (uygulanmadı)

| Dosya / alan | Öneri |
|--------------|--------|
| Vercel Environment Variables | GSC_*, INDEXNOW_KEY (prod doğrula), Bing/Apple URL |
| DNS | Apex redirect sadeleştir; SPF/DMARC |
| GBP panel | Peyzaj/Tekne kategori temizliği |
| `public/llms.txt` | Tarih/sürüm senkron (onaylı) |
| Yeni intent sayfaları | Taşınma, lüks villa (peyzaj yok) — onaylı brief sonrası |
| `ai.txt` / manifest | Zorunlu değil; ihtiyaç varsa ekle |
| Schema | AggregateRating geri getirme — **önerme** (GSC geçmişi) |

Kod blokları bu aşamada yazılmadı / uygulanmadı.

---

## J. Eksik Eriişimler

Bu denetimin kapsamadığı / kısmi kaldığı alanlar:

1. **Google Search Console** (Coverage, CWV field, zengin sonuç, URL Inspection)  
2. **GA4** (canlı event/lead doğrulama)  
3. **Google Business Profile paneli** (kategori, saat, fotoğraf, Q&A)  
4. **Bing Webmaster Tools** + IndexNow prod key dosyası canlı doğrulama  
5. **Apple Business Connect / Bing Places** listing URL’leri  
6. **Vercel prod env** (decrypt’siz isim listesi MCP ile yeniden doğrulanmalı)  
7. **CrUX / alan CWV**  
8. **Canlı AI atıf testleri** (ChatGPT/Perplexity/Gemini’de marka sorguları)  
9. **CDN/WAF bot IP allowlist** (Cloudflare vb. varsa — bu projede doğrulanmadı)  
10. **Üçüncü taraf backlink tool API** (SEOptimer geçmişi hariç taze crawl yok)

---

## K. Kaynaklar

- OpenAI crawlers (GPTBot / OAI-SearchBot / ChatGPT-User): https://developers.openai.com/api/docs/bots  
- Googlebot: https://developers.google.com/search/docs/crawling-indexing/googlebot  
- Google-Extended / Gemini grounding ayrımı: Google Search Central + Vertex “Grounding with Google Search” dokümantasyonu  
- Schema.org LocalBusiness / Organization  
- Proje anayasası: `AGENTS.md`  
- GSC recovery günlüğü: `docs/gsc-ga4-recovery-2026-11-04.md`  
- NAP: `src/config/site-contact.ts`  
- robots: `src/app/robots.ts` + canlı `/robots.txt`

---

## Puanlama (100 üzerinden; ölçülebilir kanıta dayalı)

| Başlık | Puan | Not |
|--------|------|-----|
| Teknik SEO | **82** | Keşif/canonical/sitemap güçlü; env/redirect/CWV alan boşlukları |
| Google Search uyumluluğu | **78** | Altyapı iyi; GSC canlı doğrulama yok → tavan kırıldı |
| ChatGPT görünürlük altyapısı | **85** | OAI-SearchBot+SSR+llms; önerilme oranı bilinmiyor |
| Gemini görünürlük altyapısı | **83** | Googlebot+Extended Allow; AIO bilinmiyor |
| Claude görünürlük altyapısı | **82** | ClaudeBot Allow + entity |
| Perplexity görünürlük altyapısı | **82** | PerplexityBot Allow + kaynaklanabilir HTML |
| Microsoft Copilot görünürlük altyapısı | **72** | Bingbot OK; IndexNow/Bing Places lokal zayıf |
| GEO | **80** | llms/identity/ARD/geo-sss; atıf ölçümü yok |
| AEO | **81** | FAQ/WhyChoose/süreç; niyet sayfası boşlukları |
| Schema / Entity SEO | **84** | Tutarlı NAP/@id; AggregateRating bilinçli yok |
| Local SEO | **79** | Sarıyer derinliği iyi; GBP panel + citation hijyen açık |
| İçerik kalitesi | **76** | Programatik güçlü; lüks villa/taşınma ayrı zayıf; stok görsel |
| Marka otoritesi | **58** | Yeni domain, az yorum, zayıf/kirli backlink |

**Değerlendirilemedi (puan yok):** Canlı AI önerilme oranı, CrUX field CWV, GSC indeks oranı, Bing indeks oranı.

---

## Salt okunur test özeti (terminal)

| Test | Sonuç |
|------|--------|
| `/robots.txt` | 200; AI UA grubu Allow |
| Bot UA homepage smoke (14 UA) | Hepsi 200, ~204KB HTML |
| `/llms.txt`, `/llms-full.txt`, `/identity.json`, `/ai-catalog.json`, `/.well-known/ard.json` | 200 |
| `/manifest.json`, `/ai.txt` | 404 |
| Ana sayfa JSON-LD | 3 blok; Agg/Review yok |
| Anahtar URL’ler | hizmetler/sariyer/zekeriyakoy/hakkimizda/iletisim/sss/harita 200 |
| Peyzaj URL’leri | 404 |
| Apex zinciri | 308 → 308 → www |
| `seo:verify-env` (lokal) | INDEXNOW/GSC/Bing-Apple MISSING; GSC usable no |
| Temp probe script’leri | Çalıştırıldıktan sonra silindi |

---

## Denetimin kapsamadığı alanlar (açık)

- GSC/GA4/GBP panellerine giriş yok.  
- Canlı ChatGPT/Gemini/Perplexity marka sorgusu atıf testi yapılmadı.  
- Tam site crawl (tüm 150+ bolgeler URL HTTP) örneklemle sınırlı.  
- Rich Results Test UI çalıştırılmadı.  
- Yeni PageSpeed lab bu turda alınmadı.  
- Üçüncü taraf backlink API taze çekilmedi.

---

*Rapor konumu: `ZVT_AI_VISIBILITY_GEO_AUDIT_REPORT.md` (proje kökü).*  
*Hiçbir optimizasyon veya düzeltme uygulanmadı.*

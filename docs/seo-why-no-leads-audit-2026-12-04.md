# ZVT — Neden Google’dan / siteden iş gelmiyor?

**Tarih:** 2026-12-04  
**Kapsam:** Canlı site crawl (47 para URL + 120 blog örneklem) · GEO audit · yerel GSC export (`gsc/`, ~2026-07-08 → 2026-11-17) · production vs kod karşılaştırması  
**Garanti yok.** Olgu vs hipotez ayrıldı.

---

## Tek cümlelik hüküm

İş gelmiyor çünkü **para sayfalar Google’da görünür ama tıklatmıyor / geride sıralıyor**; tıklamaların çoğu **blog ve ana sayfaya** gidiyor; **SEO iyileştirmeleri production’da yok** (PR #1 hâlâ OPEN); indeks bütçesi **1300+ blog** ile seyrelmiş; yerel tarafta **12 yorum + zayıf marka araması** Map Pack’i taşıyamıyor.

---

## Kanıt özeti (GSC)

| Metrik | Değer |
|--------|--------|
| Dönem (Grafik.csv) | 2026-07-08 → 2026-11-17 (~133 gün) |
| Toplam tıklama (sayfa export) | **241** |
| Toplam gösterim | **~14.0k** (sayfa) / grafik ~11.5k |
| Site CTR | **~1.7%** |
| Son 28 gün | **75 tık / 4730 gösterim** (CTR %1.6) |
| Son 7 gün | **13 tık / 1519 gösterim** (CTR **%0.9**) |

### Trafik nereye gidiyor?

| Tür | Tık payı | CTR | Yorum |
|-----|----------|-----|--------|
| Blog | **%45** | %1.6 | En büyük dilim; ticari niyet zayıf/karışık |
| Ana sayfa | **%28** | %3.7 | Marka/genel; lead için yetersiz hacim |
| Bölge | %7.5 | **%1.0** | Gösterim var, tık yok |
| Dönüşüm (`/fiyat*`, `/randevu`, `/iletisim`) | %7 | %1.5 | `/iletisim` 411 gösterim → %0.5 CTR |
| **Hizmet** | **%2.5** | **%0.45** | En kritik kırılma |
| Çözüm / geo-sss | ~%3 | düşük | |

### Para sayfa örnekleri (GSC)

| URL | Tık | Gösterim | CTR | Ort. poz |
|-----|-----|----------|-----|----------|
| `/hizmetler/dis-cephe-temizligi` | 1 | 492 | %0.2 | **48** |
| `/hizmetler/cam-temizligi` | 0 | 132 | %0 | **41** |
| `/hizmetler/ev-temizligi` | 2 | 200 | %1.0 | 7.2 |
| `/bolgeler/sariyer` | 1 | 226 | %0.4 | **41** |
| `/bolgeler/sariyer/maslak` | 1 | 274 | %0.4 | **32** |
| `/bolgeler/sariyer/zekeriyakoy` | 3 | 151 | %2.0 | 14 |
| `/fiyat-hesaplama` | 10 | 446 | %2.2 | 17 |
| `/iletisim` | 2 | 411 | %0.5 | 9 |

### Marka

Marka benzeri sorgular (~12 satır) çoğunlukla yanlış entity (`zümrüt çim`, `zümrüt vadisi`, `zümrüt otopark`) — **0 tık / 26 gösterim**. Gerçek marka araması yok denecek kadar zayıf → organik iş neredeyse tamamen soğuk ticari sorgulara bağlı.

### İndeks / kapsam (GSC “Önemli sorunlar”)

| Sebep | Sayfa |
|-------|------:|
| Tarandı – dizine eklenmemiş | 99 |
| Keşfedildi – dizine eklenmemiş | 106 |
| noindex hariç | 187 |
| 404 | 35 |
| robots engeli | 31 |
| Yönlendirmeli | 19 |

### Sitemap ölçeği (canlı)

| Sitemap | URL sayısı |
|---------|------------|
| `/sitemap.xml` | 33 |
| `/blog/sitemap.xml` | **1313** |
| `/bolgeler` | 152 |
| `/geo-sss` | 251 |
| `/cozumler` | 46 |

---

## Teknik / on-page tarama

### Para URL’ler (47) — canlı HTML

HTML para sayfalarında crawl smoke **temiz** (eksik H1/title yok).  
`llms.txt` / `sitemap.xml` “missing title” gürültüsü (beklenen).

### Production ≠ lokal SEO polish (**P0**)

Canlı `/hizmetler/dis-cephe-temizligi` hâlâ:

- Title: `Dış Cephe Temizliği İstanbul | Cam & Bina Cephe` (cam/cephe karışımı)
- H1: `Dış Cephe Temizliği — İstanbul`
- Gövde: “dış cephe cam” vurgusu

Lokal branch’teki CTR/H1 ayrımı **production’da yok**.  
**PR #1** (`seo/zvt-phase2-release`) durum: **OPEN, merge edilmedi** (2026-12-04).

### Blog örneklem (120)

Yüksek: **duplicate_title** kümeleri (ör. Ataşehir/Bahçeköy ofis ve inşaat fiyat yazıları). Template SEO şişmesi sinyali.

### GEO

- AI bot Allow: OK  
- **High:** canlı `llms.txt` içinde **peyzaj** iddiası (AGENTS yasağı)

---

## Neden Google’dan iş gelmiyor? (kök nedenler)

| # | Olgu / hipotez | Kanıt | Etki |
|---|----------------|-------|------|
| 1 | **Para sayfa CTR çöküşü** | Hizmet CTR %0.45; dış cephe 492 gösterim → 1 tık | Gösterim boşa |
| 2 | **Sıralama derin (sayfa 2–5)** | cam/cephe/sarıyer/maslak poz 30–48 | Tık matematiksel olarak zor |
| 3 | **SEO fix’ler canlı değil** | PR #1 OPEN; canlı H1/meta eski | Yapılan iş müşteriye ulaşmıyor |
| 4 | **Blog ağırlığı + indeks seyreltme** | 1313 blog URL; tıkların %45’i blog | Crawl/keşif para URL’den çalıyor |
| 5 | **Offtopic / yanlış niyet sıralaması** | örn. “sinema bilet fiyatları 2026” GSC’de | Marka ve relevance zayıflatır |
| 6 | **Marka araması yok** | 0 marka tık | Tekrar eden müşteri/organik marka yok |
| 7 | **Yerel paket zayıf (hipotez+kısmi olgu)** | GBP 4.9 ama **12 yorum**; GSC≠Maps | Telefon işinin çoğu Maps’ten gelir — burada ölçülmüyor |
| 8 | **Cannibalization** | Blog fiyat vs `/hizmetler/*` vs pair | Google yanlış URL seçebilir |

## Neden siteden iş gelmiyor? (dönüşüm)

| # | Olgu / hipotez | Kanıt |
|---|----------------|-------|
| 1 | **Lead’e yakın URL’ye trafik yok** | Hizmet+bölge tık payı &lt; %10 |
| 2 | Blog ziyaretçisi = araştırma / alakasız | %45 tık blog; offtopic noindex henüz prod’da olmayabilir |
| 3 | Ana sayfa trafik var ama hacim düşük | 67 tık dönem boyu — günde &lt;1 organic home oturumu ort. |
| 4 | Güven sinyali zayıf (hipotez) | Stok Unsplash hizmet görselleri canlıda |
| 5 | Fiyat belirsizliği (hipotez) | “Keşif sonrası” doğru ama SERP rakip net fiyat gösteriyorsa CTR düşer |
| 6 | GA4 panel key event (açık soru) | Kodda `generate_lead` var; panel yıldızı / canlı lead sayısı bu auditte yok |
| 7 | Tracking ≠ talep | MEAS lead taxonomy düzeltmesi iş yaratmaz; ölçümü netleştirir |

---

## Öncelik matrisi (P0–P3)

### P0 — hemen

1. **PR #1 + lokal hizmetler polish’i production’a al** (merge/deploy) — aksi halde SEO çalışması etkisiz.  
2. Canlı **llms.txt peyzaj** scrub.  
3. GSC’de **para URL Inspection** (Sarıyer hub, 7 hizmet, Zekeriyaköy, Maslak) — “dizine ekle” değil; durum oku.  
4. **GBP:** Peyzaj/Tekne kategori temizliği (panel); yorum hızlandırma planı (sahte yok).

### P1 — 1–2 hafta

1. Hizmet/bölge **CTR meta** (prod’da) + dış cephe/cam ayrımı doğrulama.  
2. Blog: offtopic **noindex** prod’a; duplicate title temizlik; yeni thin fiyat blog **durdur**.  
3. GSC CTR gap sorgular: `sarıyer cam temizliği`, `ofis temizlik ücreti`, inşaat fiyat — title/snippet.  
4. `/iletisim` meta CTR (411 gösterim).  
5. GA4: organic landing → `generate_lead` funnel raporu (panel export).

### P2

1. Gerçek iş fotoğrafları (CRO-001).  
2. Citation / Maps UTM (`gbp-links`) doğrulama.  
3. 404 (35) ve robots engelli (31) URL temizliği.  
4. İnce ilçe claim yumuşatma zaten var — yeni mahalle **ekleme**.

### P3

1. Marka araması / GBP post düzeni.  
2. geo-sss / çözüm ince ayar (para sayfa sonrası).

---

## Yapılmayacaklar (AGENTS)

Sahte AggregateRating · doorway mahalle · Indexing API zorla indeks · IndexNow=Google · peyzaj/tekne hizmeti · ücretli MCP onaysız · sıralama garantisi.

---

## Açık sorular

1. GSC export tam property/tarih filtresi (son gün 2026-11-17 — daha yeni veri var mı?)  
2. GA4 organik oturum / key event sayıları (export yok)  
3. GBP Insights: arama vs harita arama, telefon tıklamaları  
4. Operasyon: gerçekten hizmet verilen ilçe listesi  

---

## Sonraki adım (önerilen)

Sahip onayıyla: **production merge** → 7–14 gün GSC para URL izleme → offtopic noindex prod → GBP yorum/kategori.  
Kod fix’i bu raporda **uygulanmadı** (tarama talebi).

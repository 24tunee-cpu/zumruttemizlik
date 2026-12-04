# 00 — Yönetici özeti: ZVT Dijital Büyüme Master Audit

**Tarih:** 2026-12-03  
**Site:** https://www.zumrutvaditemizlik.com  
**Kapsam:** SEO + GEO + GA4 + GSC + teknik + local + CRO (salt analiz; kod/deploy yok)

---

## On soruya net cevap

### 1. Dijital durum nasıl?
Site teknik olarak “var ve çalışıyor”; organik görünürlük **düşük mutlak tık** (~261 tık / ~16 ay grafik) ve **blog-ağırlıklı**. Son ~28 günde GA4 **31 kullanıcı**, ölçülen nitelikli lead **0**. Müşteri gelmemesi bu veriyle uyumlu.

### 2. Organik aramada ne kadar güçlü?
Görünürlük artıyor (gösterim↑) ama tıklama düz ve **para sayfalar zayıf** (8 hizmet URL ≈ 6 tık). Güçlü değil; keşif var, dönüşüm ve doğru sayfa yok.

### 3. En büyük 5 problem
1. Lead ölçümü / lead üretimi kırık veya sıfır (GA4-001)  
2. Blog tık baskın, hizmet/bölge tık yok denecek kadar az (GSC-001)  
3. Alakasız gündem içerikleri yanlış trafik (GSC-002)  
4. Fiyat mesajı çelişkili — güven kırığı (CRO-001)  
5. Ads hacmi çok küçük / kalite belirsiz (ADS-001)

### 4. En büyük 5 fırsat
1. İnşaat/tadilat fiyat niyeti (gösterim var) → hizmet sayfasına çek  
2. Maslak/Zekeriyaköy “temizlik şirketi” gösterimleri → CTR  
3. Sarıyer cam / yerel pair CTR  
4. Fiyat hesaplama niyeti (gösterim) → WA/keşif funnel  
5. Doğrudan müteahhit/site outreach (organik dışı hızlı lead)

### 5. Hangi hizmetler öncelikli?
İnşaat sonrası / tadilat / teslim → villa (Zekeriyaköy) → ofis/plaza (Maslak) → cam/dış cephe → koltuk (Ads destek).  
**Bahçe düzenleme / peyzaj: hizmet değil** (AGENTS + llms).

### 6. Hangi bölgeler öncelikli?
Zekeriyaköy → Sarıyer → Maslak → Tarabya/Bahçeköy/Uskumruköy → Beşiktaş/Şişli/Kağıthane.

### 7. En çok hangi sayfalar geliştirilmeli?
`/hizmetler/insaat-sonrasi-temizlik`, `/bolgeler/sariyer` (+ inşaat/ev pair), `/bolgeler/sariyer/zekeriyakoy`, Maslak ofis/hub, `/fiyat-hesaplama`, inşaat fiyat blog (köprü).

### 8. Acil teknik sorunlar?
Crawl **404 %5.75**; CWV field verisi yok. Zengin sonuç “önemli sorun” export’u boş (iyi işaret, panel teyidi).

### 9. Müşteri kazanma eksikleri?
Ölçüm yok/0; yanlış organik niyet; para sayfa keşfi zayıf; fiyat güvensizliği; Ads ölçek/teşhis; GBP panel checklist açık.

### 10. İlk işler?
Ölçüm → Ads teşhis → fiyat hizası → GBP kategori → HT Ads → inşaat/Sarıyer CTR → Maslak/Zeker meta → blog köprü → alakasız prune → B2B outreach.  
Detay: `13_90_DAY_ROADMAP.md`.

---

## En kritik 10 sorun

| Sıra | Sorun | Kanıt | Ticari etki | Öncelik | Çözüm |
|-----:|-------|-------|-------------|---------|-------|
| 1 | Para sayfa organik tık yok | Hizmet 6 tık | Çok yüksek | P0 | CTR + iç link + kannibal fix |
| 2 | Lead ölçümü 0 | GA4 lead tabloları | Çok yüksek | P0 | Key event kur/doğrula |
| 3 | Alakasız blog ölçeği | 81 sayfa / 102 sorgu | Yüksek | P1 | Prune/noindex |
| 4 | Fiyat çelişkisi | Canlı FAQ vs fiyat | Yüksek | P0 | Tek kaynak band |
| 5 | Yerel şirket 0 CTR | Maslak 149 imp | Yüksek | P1 | Title/H1/snippet |
| 6 | Ads zayıf/belirsiz | 6 paid user | Yüksek | P0 | Live audit |
| 7 | İnşaat blog kannibal | 1117 imp %0.72 | Yüksek | P1 | Köprü+meta |
| 8 | 404 crawl | %5.75 | Orta | P1 | URL repair |
| 9 | GBP kategori riski | AGENTS | Orta-yüksek | P1 | Panel temizlik |
| 10 | Stok görsel | Unsplash | Orta | P2 | Gerçek foto |

## En değerli 10 fırsat

| Sıra | Fırsat | Dayanak | Potansiyel | Zorluk | İşlem |
|-----:|--------|---------|------------|--------|-------|
| 1 | İnşaat HT organik | GSC fiyat sorguları | Yüksek | Orta | Hizmet CTR |
| 2 | Zeker/Maslak şirket | 130–149 imp 0 tık | Yüksek | Düşük | Meta |
| 3 | Sarıyer hub | Operasyon + sayfa | Yüksek | Orta | CRO+CTR |
| 4 | Fiyat aracı | 507 imp | Yüksek | Düşük | Funnel event |
| 5 | Ads HT | Paid kanal var | Yüksek | Orta | Search terms |
| 6 | Cam Sarıyer | 69 imp poz~13 | Orta-yüksek | Düşük | Pair |
| 7 | Villa içerik | Semt landing | Yüksek | Orta | Derinlik |
| 8 | B2B outreach | Veri dışı | Yüksek | Orta | 10 temas |
| 9 | Blog prune | Offtopic imp | Orta (kalite) | Orta | Noindex |
| 10 | GBP post/yorum | Local | Orta | Düşük | Panel |

## En önemli 10 geliştirme

| Sıra | Geliştirme | Etki | Öncelik | Kabul |
|-----:|------------|------|---------|-------|
| 1 | GA4 lead event | Ölçüm | P0 | DebugView OK |
| 2 | Ads 14g teşhis+HT | Lead | P0 | Canlı rapor |
| 3 | Fiyat tutarlılığı | Güven | P0 | Diff yok |
| 4 | İnşaat+Sarıyer CTR | Tık | P1 | Meta canlı |
| 5 | Maslak/Zeker şirket niyeti | Tık | P1 | H1 uyumu |
| 6 | Blog→hizmet köprü | Kannibal | P1 | Link+CTR iz |
| 7 | Alakasız prune planı | Kalite | P1 | 20 URL işlem |
| 8 | GBP kategori | Local | P1 | Screenshot |
| 9 | 404 temizliği | Teknik | P1 | Oran↓ |
| 10 | Outreach 10 | Lead | P1 | Kayıt |

## Sayfa karar tablosu (özet)

| URL / grup | Karar |
|------------|-------|
| `/`, `/bolgeler/sariyer`, inşaat hizmet | **İYİLEŞTİR** |
| Zekeriyaköy / Maslak hub-pair | **İYİLEŞTİR** |
| İnşaat/ofis/cam fiyat blogları | **İYİLEŞTİR** (+ köprü) |
| Alakasız gündem blogları | **YENİDEN YAPILANDIR** (noindex/prune) |
| İnce uzak ilçe pair | **DOKUNMA** / doorway yok |
| Klinik ayrı sayfa | Operasyon yoksa **DOKUNMA** |
| Bahçe düzenleme sayfası | **YAPMA** |
| `/fiyat-hesaplama`, `/randevu` | **İYİLEŞTİR** (CTR+event) |

---

**Sonraki adım:** Onayınızla P0/P1 geliştirme görevlerine geçilir. Bu klasör baseline’dır.

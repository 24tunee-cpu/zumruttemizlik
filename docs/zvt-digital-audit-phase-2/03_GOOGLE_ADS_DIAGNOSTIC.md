# 03 — Google Ads teşhis (salt okuma)

**Kaynaklar:**  
- `reklam verileri/Kampanyalar(2026.11.11-2026.11.17).csv`  
- `Aramalar(Arama_2026.11.11-2026.11.17).csv`  
- GA4 Paid Search (5 Kas–2 Ara): 6 yeni kullanıcı  
- Editor/plan MD’ler (yapı); **canlı hesap UI bu fazda açılmadı**

GA4 organik ile karıştırılmaz.

## Kampanya (hafta 11–17 Kas 2026)

| Kampanya | Durum | Maliyet | Tık | TO |
|----------|-------|--------:|----:|----|
| Leads-Search-1ZVT \| Sarıyer & İstanbul \| Yüksek Değerli… | Etkin | ₺869,26 | 16 | %11,03 |
| Leads-Search-2ZVT \| Sarıyer \| Koltuk Yıkama | Etkin | ₺159,62 | 3 | %7,32 |

**Toplam:** ~₺1.029 / 19 tık / ~₺54 CPC (kaba).  
Dönüşüm sütunu bu kampanya export’ta yok; arama terimi dosyasında **Dönüşüm sayısı = 0** tüm satırlar.

## Arama terimi kalitesi (aynı hafta)

| Sınıf | Örnekler | Harcama sinyali |
|-------|----------|-----------------|
| Çok yüksek ticari | inşaat sonrası daire temizliği; inşaat sonrası temizlik fiyatları | Harcama var, 0 conv |
| Yüksek | inşaat temizliği; sıfır ev temizliği; boş inşaat temizliği | ₺26–159 |
| Alakasız / negatif aday | **inşaat sonrası temizlik iş ilanları**; malzemeler; nasıl yapılır; koltuk lekesi DIY | ₺32+ iş ilanı |
| Gösterim 0 tık fırsat | “inşaat sonrası temizlik” 23 gösterim 0 tık | Teklif/Quality/rank |

**Negatif kelime adayları (uygulama onayı ile):** iş ilanı, iş ilanları, nasıl yapılır, gerekli malzemeler, kendin yap, lekesi nasıl çıkar, eleman, maaş.

## Stratejik hüküm

1. Ads **ölü değil** — haftalık ~₺1k harcanmış.  
2. **0 dönüşüm** (export) + kirli terimler = P0 optimizasyon.  
3. Koltuk kampanyası HT inşaat bütçesini bölüyor; Phase1 “koltuk pause / HT focus” hâlâ geçerli hipotez.  
4. Impression share / QS / konum Presence — bu CSV’lerde **yok** → canlı panelden alınmalı.  
5. GA4 28g “6 paid user” ile haftalık 19 tık tutarlı ölçek (farklı dönem).

## Kampanya grup önerisi (yapı — henüz uygulama yok)

| Grup | Mantık | Not |
|------|--------|-----|
| İnşaat/tadilat/teslim HT | Ayrı AG Exact+Phrase | Ana bütçe |
| Villa/Sarıyer-Zeker | Yerel | |
| Ofis/Maslak | B2B | |
| Cam/cephe | İsteğe bağlı | |
| Koltuk | Pause veya mini bütçe | Search terms kirli |
| Taşınma | Phase1 plan pause | |

## Eksik veri (canlı hesap)

Impression share, lost IS, QS, konum Presence only, dönüşüm aksiyon tanımları, son 30g trend, landing page raporu.

**Hiçbir Ads ayarı değiştirilmedi.**

# 08 — Keyword ve content gap stratejisi

**Kaynak:** GSC Sorgular.csv sınıflandırması (`data/keyword_opportunities.csv`)  
**Hacim API yok** — öncelik = gösterim × ticari niyet × yerel uygunluk.

## 10.1 Kümeler (öncelik sırası)

1. **İnşaat / tadilat / teslim / kaba-ince** — gösterim + HT  
2. **Temizlik şirketi/firması + Sarıyer/Maslak/Zekeriyaköy**  
3. **Fiyat + hizmet** (inşaat, ofis, cam, dış cephe, villa)  
4. **Villa / müstakil / site** (Sarıyer hattı)  
5. **Ofis / plaza** (Maslak)  
6. **Cam / dış cephe** (yüksek gösterim, düşük tık)  
7. **Koltuk** (Ads köprü; organik sıra zayıf)  
8. **Taşınma** (cozumler; Ads’te pause bağlamı)  
9. **Marka** (zayıf)  
10. **Alakasız gündem** — **hedef değil; budama**

## 10.2 Content gap

| Gap | Mevcut | Aksiyon tipi |
|-----|--------|--------------|
| İnşaat hizmet sayfası tık almıyor; blog alıyor | `/hizmetler/insaat-sonrasi-temizlik` + fiyat blog | İYİLEŞTİR hizmet + blog→hizmet köprü |
| “temizlik şirketi” semt | Hub var, CTR 0 | Title/H1/meta niyet |
| Klinik / iş yeri ayrı | Ofis altında | Operasyon yoksa yeni sayfa yok |
| Lüks villa ayrı URL | Zekeriyaköy landing | İçerik derinleştir |
| Bahçe düzenleme | **YASAK** (AGENTS) | Brief çelişkisini düzelt; hizmet ekleme |
| Kış bahçesi cam | Cam + villa içerik | Mevcut cam/villa’da bölüm — yeni spam URL şart değil |

## 10.3 İçerik öncelik tablosu (strateji only)

| Önerilen odak | URL tipi | Ana KW | Ticari | İş |
|---------------|----------|--------|--------|-----|
| Sarıyer inşaat sonrası | Mevcut pair | sarıyer inşaat sonrası temizlik | Yüksek | İYİLEŞTİR |
| Zekeriyaköy temizlik şirketi | Semt | zekeriyaköy temizlik şirketi | Yüksek | İYİLEŞTİR |
| Maslak ofis/şirket | Hub/pair | maslak temizlik şirketi | Yüksek | İYİLEŞTİR |
| İnşaat fiyat blog | Blog | inşaat temizliği fiyatları | Yüksek | CTR + köprü |
| Dış cephe hizmet | Hizmet | dış cephe temizliği | Orta-yüksek | İYİLEŞTİR (poz derin) |
| Alakasız blog seti | Blog | — | Negatif | Prune/noindex planı |

Yeni ince mahalle sayfası **önerme**.

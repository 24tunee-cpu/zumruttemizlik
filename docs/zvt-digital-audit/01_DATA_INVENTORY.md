# 01 — Veri envanteri ve kalite

**Denetim tarihi:** 2026-12-03  
**Kapsam kökü:** `audit-data/` (+ bağlam `gsc/`, `docs/seo-*`, canlı site)

## 3.1 Dosya envanteri (özet)

### A) GSC Performans — `audit-data/Yeni klasör (2)/`

| Dosya | Format | Kaynak | Tarih / filtre | Satır (yaklaşık) | Metrikler | Kullanım değeri |
|-------|--------|--------|----------------|------------------|-----------|-----------------|
| Filtreler.csv | CSV | GSC | Arama türü=Web; **Son 16 ay** | 2 | filtre | Dönem tanımı |
| Grafik.csv | CSV | GSC | 2026-07-08 → 2026-12-01 (~147 gün) | ~148 | tık, gösterim, TO, poz | Trend |
| Sorgular.csv | CSV | GSC | aynı | **598** sorgu | tık, gösterim, TO, poz | Anahtar kelime |
| Sayfa sayısı.csv | CSV | GSC | aynı | **726** URL | tık, gösterim, TO, poz | Sayfa SEO |
| Cihazlar.csv | CSV | GSC | aynı | 3 | cihaz kırılımı | Mobil öncelik |
| Ülkeler.csv | CSV | GSC | aynı | ~70 | ülke | TR odak |
| Arama görünümü.csv | CSV | GSC | — | az | görünüm | Düşük |

**Not:** Grafik ~147 gün; filtre “16 ay” — export penceresi site/property başlangıcıyla sınırlı olabilir (ilk anlamlı gün ~2026-07-10).

### B) GSC Deneyim / zengin sonuç — `Yeni klasör/` + kök kopyalar

| Dosya | Durum | Kullanım |
|-------|--------|----------|
| Meta Veri.csv | `Site haritası, Bilinen tüm sayfalar` | Kapsam notu |
| Önemli sorunlar.csv | **Boş** (yalnız başlık) | Aktif kritik zengin sonuç hatası export’ta yok |
| Kritik olmayan sorunlar.csv | Boş/minimal | — |
| Grafik.csv | Deneyim zaman serisi | Düşük öncelik |

### C) GSC Tarama

| Dosya | Bulgu özeti |
|-------|-------------|
| Yanıt tablosu.csv | 200=%92.84; **404=%5.75**; 301=%1.33 |
| Özet tarama istatistikleri grafiği.csv | 2026-09-04→ (günlük istek) |
| Googlebot / dosya türü / amaç / ana makine tabloları | Crawl dağılımı |

### D) GA4 — `audit-data/*.csv` (mülk: `cafefigu`, Firebase Default)

| Dosya | Dönem | Ana metrik |
|-------|-------|------------|
| Raporlar_anlık_görüntüsü.csv | **2026-11-05 → 2026-12-02** | 31 etkin kullanıcı, 26 yeni, 1136 event |
| Web_ve_veya_uygulama_… | aynı | TR 26; İstanbul 20; kanal kırılımı |
| Potansiyel_müşteriler_… | aynı | Uygun lead **0**; dönüşen lead **0**; önemli faaliyet **17** |
| Kullanıcı_etkileşimi_… | aynı (+ retention alt dönem) | Organic 16 / Paid 6 yeni kullanıcı |
| Google_organik_arama_trafiği_… | aynı | Landing × GSC metrik (GA4 birleşik) |
| Teknolojiye_genel_bakış.csv | aynı | Cihaz/OS |

### E) Diğer

| Dosya | Not |
|-------|-----|
| More sample links CSV | GSC örnek URL listesi |
| `gsc/` klasörü | Eski export; birincil kaynak değil |
| `docs/seo-crawl-*-2026-11-04.json` | Önceki teknik crawl |
| `docs/seo-page-audit-money-2026-11-04.json` | Money URL on-page snapshot |

## 3.2 Veri kalitesi

| Kontrol | Sonuç |
|---------|--------|
| GSC vs GA4 dönem uyumu | **Kısmi.** GSC performans ~Tem–Ara 2026; GA4 export ~28 gün (5 Kas–2 Ara). Çapraz analiz yalnız örtüşen pencerede yapılır. |
| Çift export | `Önemli sorunlar` / `Grafik` kök + `Yeni klasör` — deneyim kopyaları; performans için `(2)` kullanıldı. |
| Ondalık | GSC TO `%` + nokta ondalık; script `analyze-audit-data.mjs` ile yeniden hesap. |
| Satır sınırı | 598 sorgu / 726 sayfa — panel toplamıyla satır toplamı eşit değil (anonim sorgular + satır limiti). Chart tık **261**, sayfa satır tık **263**, sorgu satır tık **24** → sorgu export kesik/anonim ağır. |
| GSC≠GA4 | GSC tık ≠ GA4 oturum; birleştirmede kullanıcı/sorgu 1:1 yok. |
| Lead ölçümü | “Uygun / dönüşen potansiyel müşteri” günlük **0** — ya key event tanımsız ya gerçek lead yok. |

## 3.3 Veri kapsamı matrisi

| Analiz | Veri durumu | Yapılabilir mi? |
|--------|-------------|-----------------|
| GSC sorgu analizi | 598 satır, 16 ay Web | **Evet** (satır kesikliği notu ile) |
| GSC sayfa / CTR | 726 URL | **Evet** |
| GSC cihaz/ülke | Var | **Evet** |
| GSC indeks kapsamı detay | Yok (yalnız meta “bilinen sayfalar”) | **Kısmi** — canlı robots/sitemap ile |
| GSC CWV field | Yok | **Hayır** — lab/önceki audit hipotez |
| Zengin sonuç hataları | Export boş | **Kısmi** — recovery MD + canlı schema |
| GA4 trafik 28g | Var | **Evet** |
| GA4 event funnel detay | Özet; event adı listesi kısmi | **Kısmi** |
| Sayfa dönüşüm (WA/tel) | “Önemli faaliyet” 17; lead 0 | **Zayıf** — ölçüm doğrulanmalı |
| GBP performans | Yok | **Hayır** — checklist only |
| Keyword volume (üçüncü parti) | Yok | **Hayır** — hacim uydurulmadı |
| Core Web Vitals field | Yok | **Hayır** |
| Ads derin ROI | `reklam verileri` var ama bu audit Ads skorlamadı | Bağlam notu |
| Canlı teknik SEO | robots/sitemap/money URL fetch | **Evet (örneklem)** |

## Script çıktıları

- `data/analysis_summary.json`
- `data/page_performance.csv`
- `data/keyword_opportunities.csv`
- `data/gsc_ctr_gaps_*.csv`
- `data/gsc_daily.csv`

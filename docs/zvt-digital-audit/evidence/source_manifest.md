# Kaynak manifesto — ZVT Digital Audit (2026-12-03)

Salt okunur denetim. Canlı kod / GBP / Ads paneli değiştirilmedi.

## Birincil veri (`audit-data/`)

| Dosya / klasör | Kaynak | Kullanım |
|----------------|--------|----------|
| `Yeni klasör (2)/` | GSC Performans (Web, Son 16 ay) | Sorgu, sayfa, cihaz, ülke, günlük grafik |
| `Yeni klasör/` | GSC Deneyim / zengin sonuç | Meta + önemli/kritik sorunlar (çoğu boş) |
| `Önemli sorunlar.csv`, `Kritik olmayan sorunlar.csv`, `Grafik.csv` | GSC deneyim (kök kopya) | Çift sürüm notu |
| `Özet tarama…`, `Yanıt tablosu.csv`, bot tabloları | GSC Tarama istatistikleri | 200/404/301 oranları |
| `https___…More sample links…csv` | GSC örnek URL | Örnek linkler |
| `Raporlar_anlık_görüntüsü.csv` | GA4 | Kullanıcı, sayfa başlıkları |
| `Web_ve_veya_uygulama_…csv` | GA4 | Ülke/şehir/kanal |
| `Potansiyel_müşteriler_…csv` | GA4 Lead overview | Lead=0; önemli faaliyet=17 |
| `Kullanıcı_etkileşimi_…csv` | GA4 | Retention + kanal |
| `Teknolojiye_genel_bakış.csv` | GA4 Tech | Cihaz/teknoloji |
| `Google_organik_arama_trafiği_…csv` | GA4×GSC landing | Landing + organik metrik |

## İkincil / bağlam

| Kaynak | Not |
|--------|-----|
| `gsc/` | Eski GSC export; audit-data ile örtüşebilir — birincil = `audit-data/Yeni klasör (2)` |
| `docs/seo-*-2026-11-04.json` | Önceki crawl/page/geo audit |
| `docs/gsc-ga4-recovery-2026-11-04.md` | Recovery geçmişi |
| `docs/thesmoke-*.json` | GEO citability örnekleri |
| `reklam verileri/` | Ads (bu auditte Ads derin skor yok; lead bağlamı) |
| Canlı site 2026-12-03 | robots, sitemap, `/hizmetler/insaat-sonrasi-temizlik`, `/bolgeler/sariyer`, `/fiyat-hesaplama`, `llms.txt` |
| `AGENTS.md` + `site-contact` | NAP, yasaklar (peyzaj yok) |

## Analiz çıktıları

`docs/zvt-digital-audit/_scripts/analyze-audit-data.mjs` → `data/analysis_summary.json` + CSV’ler.

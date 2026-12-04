# 08 — 30 günlük uygulama planı

Onay sonrası. Bu fazda uygulanmadı.

## Sprint 1 (Gün 1–7) — Ölçüm + güven

| Görev | Bağımlılık | Tamamlanma |
|-------|------------|------------|
| MEAS-001 event taksonomi | — | DebugView checklist yeşil |
| MEAS-002 Key Event panel | MEAS-001 | Ekran kaydı |
| PRICE-001 sahip onayı + FAQ hizası | Onay band | Grep temiz |
| ADS-001 negatif + Presence check | Ads erişim | İş ilanı tık kesildi |
| LOCAL-001 GBP checklist | Panel | Not/screenshot |

**KPI:** Ölçüm specleri geçer; fiyat çelişkisi kalkar; Ads waste↓.

## Sprint 2 (Gün 8–15) — HT hizmet

| Görev | Bağımlılık |
|-------|------------|
| SEO-001 inşaat sayfa + blog köprü | PRICE tercih |
| Ofis/cam blog HİZMETE BAĞLA (matrix P1) | SEO-001 ile |
| TECH-001 404 liste çıkar | GSC |

**KPI:** İnşaat hizmet tıklanabilirlik/izleme; blog→hizmet link canlı.

## Sprint 3 (Gün 16–23) — Yerel

| Görev | Bağımlılık |
|-------|------------|
| SEO-002 Sarıyer/Zeker | PRICE |
| SEO-003 Maslak URL eşle + meta | GSC sorgu raporu |
| Villa içerik brief (özgün) | Operasyon notu |

**KPI:** Yerel şirket sorgularında CTR izleme (14g).

## Sprint 4 (Gün 24–30) — Ads + içerik + teknik

| Görev | Bağımlılık |
|-------|------------|
| Ads search terms 2. tur | ADS-001 |
| SEO-004 noindex P1 alakasız (onaylı 5–10 URL) | Manuel QA |
| 404 repair ilk paket | TECH-001 |
| Ölçüm 7g özet | MEAS |

**KPI:** Paid waste; offtopic gösterim eğilimi; 404 oran izleme.

## Test planı (her sprint)

1. Staging veya prod smoke: tel/WA/form  
2. `npm run type-check` (kod değişince)  
3. GSC/GA4 48–72s gecikme notu  
4. Rollback: git revert / Ads negatif geri al

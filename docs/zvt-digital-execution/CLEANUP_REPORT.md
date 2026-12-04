# CLEANUP REPORT — ZVT Project Stabilization

**Tarih:** 2026-12-03  
**Push / PR / deploy:** Yok  
**Aktif branch:** `main` @ `984bab3`

## Yedekler (geri alınabilir)

| Yedek | İçerik |
|-------|--------|
| Branch `backup/pre-cleanup-2026-12-03` | Cleanup öncesi HEAD (`6bc823a` MEAS commit dahil) |
| Branch `meas/zvt-meas-001-lead-taxonomy` | MEAS-001 commit hâlâ duruyor (silinmedi) |
| `docs/zvt-digital-execution/_pre_cleanup_snapshot/` | MEAS + SEO dosya kopyaları (`.ts.bak` — tsc dışı) |

## Kaldırılan gereksiz dosyalar / klasörler

### MEAS-001 kod
- `src/lib/lead-events.ts` (silindi)
- `scripts/test-lead-events.ts` (silindi)
- `trackPrimaryLead` / `LEAD_EVENT_TAXONOMY_VERSION` / `2026-12-03-meas-001` — `main` sürümüne döndürüldü

### MEAS dokümanları
- `docs/zvt-digital-audit-phase-3/`
- `docs/zvt-digital-audit-phase-3a1/`
- `docs/zvt-digital-audit-phase-3a2/`

### Skill kalıntıları
- `.agents/skills/seo-local/` (tamamı; main’de yoktu)
- `.agents/skills/seo-audit/evals/`
- `.agents/skills/seo-audit/references/` altındaki audit ekleri (international-seo, local-seo*, rankings-push, title-tags, …)
- `skills-lock.json` → `main` sürümüne restore (`seo-local` girişi kalktı)
- `.agents/skills/seo-audit/SKILL.md` → `main` sürümüne restore  
- Korunan: `.agents/skills/seo-audit/references/ai-writing-detection.md`

## Geri alınan MEAS-001 değişiklikleri (`main` ile hizalı)

| Dosya | Durum |
|-------|--------|
| `src/lib/ga4-client.ts` | `trackPrimaryLead` yok |
| `MarketingEventTracker.tsx` | Eski davranış (tel/WA/CTA → `generate_lead` dahil) |
| `ContactForm.tsx` / `AppointmentRequestForm.tsx` | `trackGa4Event('generate_lead')` |
| `HeroPriceCalculator.tsx` | MEAS öncesi WA tracking |
| `LeadAssistant.tsx` | MEAS öncesi lead funnel |
| `marketing-events/route.ts` | `cta_click` allowlist satırı yok |

## Korunan SEO geliştirmeleri

- `src/config/blog-money-bridges.ts` + `BlogMoneyBridge.tsx`
- `src/app/blog/[slug]/page.tsx` money bridge
- `src/app/hizmetler/[slug]/page.tsx` inşaat H1/CTA/content pack
- `src/app/bolgeler/[district]/page.tsx` Sarıyer hub
- `src/config/programmatic-seo.ts` Zekeriyaköy / Maslak / inşaat landing
- `src/config/geo-district-faqs.ts` güvenli fiyat dili
- `src/lib/gsc-ctr-overrides.ts` / `keyword-intent-routing.ts`
- `docs/zvt-digital-execution/EXECUTION_REPORT.md` + Ads checklist

## Korunan sistem / kullanıcı işleri

- `netlify.toml`, `@netlify/plugin-nextjs`, `vercel.json` (silinmedi)
- Prisma, form API’leri, randevu, fiyat aracı, WA/tel, medya
- `docs/zvt-digital-audit/`, `docs/zvt-digital-audit-phase-2/`
- `gsc/`, `audit-data/`, `reklam verileri/`
- Blog v11: `package.json` script, seed dosyaları, `AGENTS.md` v11 satırı
- Dirty: `gbp-services-copy.ts`, `blog-schedule.ts`, `reschedule-engagement-blogs.ts`, `RAPOR.md`, vb.

## Değiştirilen dosyalar (bu cleanup)

- MEAS dosyaları → `main` içeriği  
- Skill / skills-lock restore  
- Phase-3* docs silindi  
- Snapshot `.bak` rename (tsc için)

## Test sonuçları

| Kontrol | Sonuç |
|---------|--------|
| `npm run type-check` | **PASS** (snapshot `.bak` sonrası) |
| `npm run build:app` | **PASS** |
| MEAS import kalıntısı (`lead-events` / `trackPrimaryLead`) | **Yok** |
| Blog money bridge | **Var** |
| Form / WA / tel kod yolları | Contact/Appointment/`HeroPriceCalculator` mevcut; `MarketingEventTracker` tel/WA dinliyor |
| Netlify | `netlify.toml` mevcut |

ESLint: scoped çalıştırılabilir; repo genelinde eski uyarılar olabilir (bilinçli dokunulmadı).

## Kalan şüpheli / bilinçli bırakılanlar

| Öğe | Not |
|-----|-----|
| `meas/zvt-meas-001-lead-taxonomy` | Yerel branch; isterseniz sonra silin |
| `backup/pre-cleanup-2026-12-03` | Güvenlik yedeği |
| `_pre_cleanup_snapshot/*.bak` | İsteğe bağlı silinebilir |
| `ZVT_AI_VISIBILITY_GEO_AUDIT_REPORT.md`, `RAPOR.md` | Kullanıcı/bağımsız; silinmedi |
| Eski `generate_lead` şişirme davranışı | MEAS geri alındığı için **geri geldi** — bilinçli |

## Git durumu (özet)

```
Branch: main (984bab3)
Modified (SEO + kullanıcı): AGENTS.md, package.json, blog/hizmetler/bolgeler pages,
  programmatic-seo, geo-district-faqs, gsc-ctr-overrides, keyword-intent-routing,
  gbp-services-copy, blog-schedule, reschedule-engagement-blogs
Untracked: BlogMoneyBridge, blog-money-bridges, docs/zvt-digital-*, audit/gsc/reklam,
  blog v11 seeds, RAPOR.md, …
```

**Push / merge / deploy yapılmadı.**

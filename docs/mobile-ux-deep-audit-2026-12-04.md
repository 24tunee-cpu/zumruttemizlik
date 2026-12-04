# ZVT — Mobil UX / Uyumluluk Derin Tarama Raporu

**Tarih:** 2026-12-04  
**Cihaz emülasyonu:** 390×844 CSS px · DPR 3 · touch (iPhone 14 sınıfı)  
**Kapsam:** Canlı `www.zumrutvaditemizlik.com` · 18 şablon URL HTML fetch · CDP layout audit (anasayfa, hizmet, randevu) · kod incelemesi (`DeferredFloatingWidgets`, sticky bar’lar)  
**Amaç:** Önce bulgu; geliştirme sonraki tur  
**Garanti yok.** Field CrUX / gerçek cihaz laboratuvarı bu turda yok.

---

## 1. Tek cümlelik hüküm

Site mobilde **kırık değil** (viewport OK, yatay taşma yok, hamburger açılıyor, Ara/Asistan erişilebilir) ama **kusursuz değil**: ilk boyutta **popup + çerez + alt çubuk** üst üste biniyor; scroll sonrası **çift alt bar** (`MobileCallBar` + `StickySeoCtaBar`); formlarda **14px input → iOS zoom**; LCP lab zayıf; blog HTML çok ağır.

---

## 2. Metod

| Katman | Ne yaptık |
|--------|-----------|
| A. Şablon crawl | 18 para/yardımcı URL HTTP 200 + HTML sinyal sayımı |
| B. Canlı mobil CDP | overflow, fixed katman, tap boyutu, form font |
| C. Screenshot | Anasayfa (overlay yığını), randevu |
| D. Kod | `site/layout` + `DeferredFloatingWidgets` + sticky bileşenler |

**Sayfa tipleri:** home · hizmet · ilçe · semt · blog hub · iletişim · randevu · fiyat · SSS · hakkımızda · referans · harita · galeri · çözümler

---

## 3. Global chrome (her public sayfa) — en kritik bulgular

`DeferredFloatingWidgets` her `site` layout sayfasında:

| Katman | z-index | Rol |
|--------|--------:|-----|
| Navbar fixed | 50 | Üst |
| MarketingPopup | 105 | İlk ziyaret teklif kartı |
| CookieConsent | 110 | “Anladım” şeridi |
| LeadAssistant FAB / sheet | 96 | Asistan |
| MobileCallBar | 40 | Ara + Asistan |
| StickySeoCtaBar (sayfa bazlı, scroll>100) | 50 | WA / Ara / Keşif / Harita |

### P0 — İlk viewport “üçlü örtü”

**Kanıt (screenshot anasayfa):** Marketing popup + çerez banner + alt call bar aynı anda. Çerez, popup CTA’nın üstünü kesiyor.

**Etki:** İlk izlenim kalabalık; yanlışlıkla yanlış butona basma; LCP/INP hissi kötü.

### P0 — Çift alt bar (scroll sonrası)

**Kanıt (CDP `/hizmetler/ev-temizligi`, scrollY≈500):**  
`dualBottom: true` — StickySeoCtaBar (~157px, z-50) + MobileCallBar (~89px, z-40) aynı `bottom-0`. Sticky CallBar’ı örter.

**Etki:** `main` `pb-20` (80px) yetersiz; footer/CTA içerik altında kalır; iki “Ara/Asistan” sistemi çakışır.

**Kod:** `StickySeoCtaBar` birçok para sayfada; `MobileCallBar` global. İkisi de `lg:hidden` mantığında mobilde birlikte.

### P1 — Asistan tekrarı

Randevu ekranı: floating “Asistan” FAB + call bar “Asistan” + (bazen) coachmark metni. Aynı eylem 2–3 kez.

### P1 — Form iOS zoom / tap yüksekliği

**Kanıt (`/randevu`):** Randevu input’ları **font-size 14px**, yükseklik **~38px**.  
iOS Safari &lt;16px focus’ta sayfayı zoom’lar. Bülten input’u 16px/50px — iyi örnek.

Aynı risk: `/iletisim` ve benzeri formlar (HTML’de `min-h-[44px]` seyrek: randevu fetch’te **min44=0**).

### P2 — Küçük metin link tap’leri

Anasayfada ~100+ “&lt;44px” etkileşim (çoğu satır içi link: “Detaylı bilgi”, “Sarıyer” 20px yükseklik). Primary CTA’lar genelde 44px+; gövde linkleri HIG altında.

### P2 — Performans (mobil lab)

Outrun PSI: Performance **71**, LCP **~5.4s**. Hero/görseller lazy zinciri; anasayfa img `w=3840` adayları sample’da görüldü.

### P2 — Blog hub ağırlığı

`/blog` HTML ~**1.0 MB** (fetch). Mobil parse/TBT riski yüksek.

---

## 4. Şablon bazlı özet

| URL tipi | 200 | Yatay taşma | Not |
|----------|-----|-------------|-----|
| `/` | OK | Yok | Overlay P0; hero okunaklı |
| `/hizmetler/*` | OK | Yok* | dualBottom P0; citability `overflow-x-auto` tablolar |
| `/bolgeler/*` | OK | Yok* | Aynı sticky çakışma |
| `/bolgeler/.../semt` | OK | Yok* | Aynı |
| `/randevu` | OK | Yok | Form 14px P1; Asistan tekrarı |
| `/iletisim` | OK | Yok | Form/min44 zayıf |
| `/fiyat-hesaplama` | OK | Yok | min44 daha iyi (15) |
| `/blog` | OK | Yok | Ağır HTML |
| `/galeri`, `/harita`, `/sss`… | OK | Yok | Global chrome aynı |
| Hamburger | OK | — | Aç/kapa, Ana/Hizmet/Bölge/CTA var |

\* Tablolar `overflow-x-auto` ile sarıyor (GeoCitability) — sayfa taşması yok, yatay kaydırma bilerek.

---

## 5. İyi olanlar (koru)

- `viewport`: device-width, user-scalable=yes, max 5  
- `overflow-x-hidden` site layout  
- Primary CTA’larda sık `min-h-[44px]`  
- Call bar / sticky `safe-area-inset-bottom`  
- StickySeoCtaBar lead-assistant açıkken gizleniyor (`:is(html.lead-assistant-open)`)  
- Hamburger menü çalışıyor, temel nav + telefon CTA var  
- 18/18 örnek URL 200

---

## 6. Öncelik backlog (sonraki geliştirme turu — henüz kod yok)

| ID | Öncelik | Bulgu | Önerilen yön (taslak) |
|----|---------|-------|------------------------|
| M1 | **P0** | StickySeoCtaBar + MobileCallBar çift alt | Mobilde tek chrome: ya Sticky’yi `lg+` / ya CallBar varken Sticky gizle / birleştir |
| M2 | **P0** | Popup + çerez + bar ilk boyutta | Sıra: çerez önce **veya** popup çerezden sonra; z-index + offset |
| M3 | **P1** | `main` pb-20 yetersiz | Alt bar yüksekliğine göre `pb-[calc(...)]` dinamik |
| M4 | **P1** | Form input 14px / &lt;44px | Tüm formlarda `text-base` (≥16px) + `min-h-11` |
| M5 | **P1** | Asistan FAB + CallBar Asistan | Tek giriş noktası |
| M6 | **P2** | LCP / hero | priority LCP img, boyut, font |
| M7 | **P2** | Blog hub payload | Sayfalama / lazy list |
| M8 | **P2** | Inline link tap | Kart/CTA’ya taşı veya padding |
| M9 | **P3** | Coachmark gürültüsü | Frekans / dismiss kalıcı |

---

## 7. Severity skoru (mobil UX hazırlık — tahmini)

| Boyut | 0–100 | Not |
|-------|------:|-----|
| Breakpoint / taşma | 88 | Temel responsive sağlam |
| Touch / form | 55 | 14px form + küçük linkler |
| Chrome çakışması | 35 | P0 yığın |
| Performans hissi | 50 | LCP lab |
| Navigasyon | 80 | Hamburger OK |
| **Birleşik mobil UX** | **~52** | “Kullanılır ama kalabalık” |

---

## 8. Sonraki adım (senin onayınla)

1. **Faz 1:** M1+M2+M3 (tek alt bar + overlay sırası + padding)  
2. **Faz 2:** M4+M5 (form 16px + Asistan tekleme)  
3. **Faz 3:** M6+M7 (LCP + blog)  
4. Gerçek cihaz spot (iOS Safari + Android Chrome) + isteğe PSI tekrar

Bu rapor yalnızca tarama; kod değişikliği yapılmadı.

---

## 9. Uygulama notu (2026-12-04 — Faz 1–2)

| ID | Durum | Ne yapıldı |
|----|-------|------------|
| M1 | Yapıldı | `sticky-seo-cta-open` → CallBar gizlenir; Sticky mobil tek satır (WA/Ara/Keşif) |
| M2 | Yapıldı | Popup çerez onayından sonra; cookie z-100, popup z-95; çerez açıkken popup gizli |
| M3 | Yapıldı | `main` `pb-[calc(6.25rem+safe-area)]` |
| M4 | Yapıldı | Randevu `text-base`+`min-h-11`; `globals.css` main input ≥16px; asistan alanları |
| M5 | Yapıldı | Mobil FAB/nudge gizli (`lg:flex`); Asistan yalnızca CallBar |
| M6 | Yapıldı | H1 sunucu HTML; mobilde hero-enter opacity:0 kapalı; pattern.svg → CSS grid |
| M7 | Yapıldı | `/blog` sunucu `skip/take` (9 kart); arşiv RSC props’a gömülmez; excerpt kısaltma; sayfa ellipsis |
| M8 | Yapıldı | Blog arama/etiket/pagination `min-h-11`; ilk kart `priority` |

# 04 — Google Analytics 4 derin analiz

**Mülk:** `cafefigu` (Firebase Default Account)  
**Dönem:** 2026-11-05 → 2026-12-02 (~28 gün)  
**Skill:** `zvt-ga4-ops`  
**Uyarı:** Event sayısı ≠ müşteri; GSC tık ≠ GA4 oturum.

## 6.1 Trafik kaynakları

| Kanal (yeni kullanıcı) | Sayı | Kaynak |
|------------------------|-----:|--------|
| Organic Search | 16 | Kullanıcı_etkileşimi…csv |
| Paid Search | 6 | aynı |
| Direct | 2 | |
| Cross-network | 1 | |
| Referral | 1 | |

| Genel | Değer |
|-------|------:|
| Etkin kullanıcı | **31** |
| Yeni kullanıcı | **26** |
| Event sayısı | 1136 |
| Ort. etkileşim süresi (sn) | ~152 |

Coğrafya: TR 26 (İstanbul 20). IN/US düşük — muhtemel bot/gezgin; **İNCELENMELİ**.

**Hüküm:** 28 günde ~31 kullanıcı = talep üretmek için organik+paid birleşik hacim **çok düşük**. “Kaç haftadır müşteri yok” ile uyumlu.

## 6.2 Açılış / görüntüleme (anlık görüntü)

Üst sayfa başlıkları (görüntüleme; tek kullanıcılı home şişmesi olabilir):

| Başlık (kısaltılmış) | Görüntüleme | Etkin kullanıcı |
|----------------------|------------:|----------------:|
| Zümrüt Vadi… (muhtemel home varyant) | 126 | 1 |
| İstanbul Temizlik Şirketi \| Sarıyer… | 69 | 9 |
| İnşaat Sonrası Temizlik… | 11 | 5 |
| İletişim | 6 | 4 |
| Fiyat hesaplama | 5 | 4 |
| Zekeriyaköy… | 5 | 4 |
| Admin ziyaretçi analitiği | 3 | 1 |

**GÜÇLÜ BULGU:** Admin sayfası GA4’te görünüyor → iç trafik filtresi eksik olabilir (`İNCELENMELİ`).

GA4×GSC landing (`Google_organik_arama_trafiği_…`):

- `/` : 17 GSC tık eşlemesi civarı, 5 etkin kullanıcı, **4 önemli faaliyet**
- `/blog/istanbul-sinema-…` : 523 gösterim, 1 tık, **0 kullanıcı** (tık→oturum kopukluğu veya gecikme)
- Alakasız blog landing’ler yüksek gösterim, sıfır etkileşimli oturum sık

## 6.3 Kullanıcı yolculuğu / funnel

İdeal: landing → hizmet → fiyat → WA/tel/randevu.

| Adım | Ölçüm durumu |
|------|----------------|
| Siteye geliş | Var (kullanıcı/oturum) |
| Hizmet sayfası | Kısmi (başlık bazlı) |
| Fiyat hesaplama ziyareti | Var (başlık satırı) |
| Fiyat aracı tamamlama | **Export’ta net event yok** |
| WhatsApp tık | Event adı net listelenmemiş; “önemli faaliyet” aggregate |
| Telefon tık | Aynı |
| Form gönderimi | Lead tabloları **0** |
| `generate_lead` key event | Bu export’ta isimli satır **görülmedi** — panel doğrulaması şart |

## 6.4 Dönüşüm ölçümü sınıfları

| Aksiyon | Sınıf | Kanıt |
|---------|-------|-------|
| Uygun potansiyel müşteri (günlük) | Ölçümü belirsiz / 0 | Potansiyel_müşteriler… tüm günler 0 |
| Dönüşen potansiyel müşteri | 0 | aynı |
| Önemli faaliyetler (web) | Sinyal (17) | Platform satırı |
| Rapor anlık “Önemli faaliyetler” landing kırılımı | Sinyal | `/` üzerinde 4 |
| Gerçek telefon görüşmesi / işe dönüş | **Doğrulanmamış** | CRM yok |

**Sonuç:** GA4 şu an “kaç müşteri geldi?” sorusunu **cevaplayamıyor**. 17 önemli faaliyet ≠ 17 müşteri.

## 6.5 Veri kalitesi

| Risk | Durum |
|------|--------|
| Key event tanımsız / işaretlenmemiş | GÜÇLÜ BULGU (recovery MD + export) |
| İç trafik (admin) | İNCELENMELİ |
| Bot / yurtdışı | Düşük hacim; filtre önerilir |
| Attribution | Paid 6 vs Organic 16 — Ads kısmen çalışıyor ama hacim küçük |
| Session vs user | Karıştırılmadı |

## Ticari yorum

Organik tıklar (GSC) zaten düşük; GA4’te de aynı dönemde onlarca değil onlarca-altı kullanıcı var.  
**Öncelik P0/P1:** (1) Lead event doğrulama, (2) Para landing’e tık kaydırma, (3) Paid Search search terms + Presence only (ayrı Ads işi).

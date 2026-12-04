/**
 * GSC CSV (2026-11) kaynaklı CTR / niyet overrides.
 * Amaç: yüksek gösterim + düşük tık / gömülü para sayfalarını snippet’te güçlendirmek.
 * Sıralama garantisi yok — verified NAP/trust dışı uydurma yok.
 */

export type MetaPair = { title: string; description: string };

/** /bolgeler/{district}/{service} meta */
export const PAIR_CTR_META: Record<string, MetaPair> = {
  'sariyer/ev-temizligi': {
    title: 'Sarıyer Ev Temizliği | Zekeriyaköy Villa',
    description:
      'Sarıyer ev temizliği: Zekeriyaköy villa & site. Ücretsiz keşif, şeffaf kapsam. Fiyat hesapla veya hemen ara — aynı gün dönüş.',
  },
  'sariyer/dis-cephe-temizligi': {
    title: 'Sarıyer Dış Cephe Temizliği | Ücretsiz Keşif',
    description:
      'Sarıyer bina/plaza dış cephe temizliği. Güvenli erişim, ücretsiz keşif. Cam paneller ayrı planlanır. Zekeriyaköy–Boğaz hattı — ara.',
  },
  'sariyer/cam-temizligi': {
    title: 'Sarıyer Cam Temizliği | Villa & Ofis',
    description:
      'Sarıyer cam temizliği: villa, site, ofis. İç/dış cam, ücretsiz keşif. Zekeriyaköy ve Boğaz hattı ekip. Fiyat hesapla veya ara.',
  },
  'sariyer/koltuk-yikama': {
    title: 'Sarıyer Koltuk Yıkama | Yerinde Temizlik',
    description:
      'Sarıyer koltuk yıkama: yerinde kanepe/döşeme. Ücretsiz keşif, hızlı randevu. Zekeriyaköy–Maslak hattı. Fiyat için yazın veya ara.',
  },
  'sariyer/ofis-temizligi': {
    title: 'Sarıyer Ofis Temizliği | Plaza & İş Yeri',
    description:
      'Sarıyer ofis ve iş yeri temizliği: plaza, mesai dışı. Maslak derin sayfa ayrıca var. Ücretsiz keşif — kurumsal teklif.',
  },
  'sariyer/insaat-sonrasi-temizlik': {
    title: 'Sarıyer İnşaat Sonrası Temizlik | Fiyat',
    description:
      'Sarıyer inşaat sonrası temizlik: ince toz, teslim checklist. Villa & yeni teslim. Ücretsiz keşif, net kapsam ve fiyat.',
  },
};

/** Pair sayfa H1 (SERP ile hizalı, tek H1) */
export const PAIR_CTR_H1: Record<string, string> = {
  'sariyer/dis-cephe-temizligi': 'Sarıyer Dış Cephe Temizliği — Ücretsiz Keşif',
  'sariyer/cam-temizligi': 'Sarıyer Cam Temizliği',
  'sariyer/koltuk-yikama': 'Sarıyer Koltuk Yıkama',
  'sariyer/ev-temizligi': 'Sarıyer Ev Temizliği',
  'sariyer/ofis-temizligi': 'Sarıyer Ofis Temizliği',
  'sariyer/insaat-sonrasi-temizlik': 'Sarıyer İnşaat Sonrası Temizlik',
};

/** Semt landing H1 — “şirketi” niyeti (GSC) */
export const NEIGHBORHOOD_CTR_H1: Record<string, string> = {
  zekeriyakoy: 'Zekeriyaköy Temizlik Şirketi — Villa & Müstakil',
  maslak: 'Maslak Temizlik Şirketi — Ofis & Rezidans',
  'maslak-ofis-temizligi': 'Maslak Ofis Temizliği — Plaza & İş Yeri',
};

/** /hizmetler/{slug} görünür H1 + kısa intro + CTA (SERP niyeti) */
export type ServiceHeroOverride = {
  h1: string;
  intro: string;
  idealForH2?: string;
  processH2?: string;
  blogHref?: string;
  blogLabel?: string;
  intentParam?: string;
};

export const SERVICE_HERO_OVERRIDES: Record<string, ServiceHeroOverride> = {
  'ev-temizligi': {
    h1: 'Ev Temizliği — Villa, Daire & Site',
    intro:
      'Sarıyer ve Zekeriyaköy odaklı detaylı ev temizliği: mutfak, banyo, zemin ve seçilen alanlar. Tek seferlik veya düzenli paket; kapsam keşifte yazılır.',
    idealForH2: 'Villa, daire ve site evlerinde temizlik kimler için?',
    processH2: 'Ev temizliği keşif ve uygulama süreci',
    blogHref: '/blog/istanbul-temizlik-fiyatlari-online-hesaplama-2026',
    blogLabel: 'Fiyat hesaplama rehberi',
    intentParam: 'ev-temizligi',
  },
  'insaat-sonrasi-temizlik': {
    h1: 'İnşaat Sonrası Temizlik — Tadilat & Teslim',
    intro:
      'İnce toz, tadilat sonrası ve sıfır daire teslim temizliği. Sarıyer–Zekeriyaköy odaklı ekip; kapsam keşifte netleşir.',
    idealForH2: 'İnşaat ve tadilat sonrası temizlik ne zaman gerekir?',
    processH2: 'İnşaat sonrası temizlik keşif ve teslim süreci',
    blogHref: '/blog/insaat-sonrasi-temizlik-fiyatlari-2026',
    blogLabel: '2026 fiyat rehberi',
    intentParam: 'insaat-sonrasi-temizlik',
  },
  'ofis-temizligi': {
    h1: 'Ofis Temizliği — Plaza, İş Yeri & Kurumsal',
    intro:
      'Mesai dışı plaza ve iş yeri hijyeni: ortak alan, toplantı odası, mutfakette. Maslak–Sarıyer hattı; kapsam keşifte yazılır.',
    idealForH2: 'Kurumsal ofis, plaza ve iş yeri temizliği kimler için?',
    processH2: 'Ofis temizliği teklif ve uygulama süreci',
    blogHref: '/blog/ofis-temizligi-fiyatlari-2026-istanbul',
    blogLabel: 'Ofis fiyat rehberi',
    intentParam: 'ofis-temizligi',
  },
  'cam-temizligi': {
    h1: 'Cam Temizliği — Villa, Ofis & Geniş Cam Yüzey',
    intro:
      'İç/dış cam, villa cephe camı ve ofis vitrinleri. Erişim ve güvenlik keşifte planlanır; dış cephe bina yüzeyi ayrı hizmettir.',
    idealForH2: 'Villa, ofis ve geniş cam yüzeylerde cam temizliği ne zaman gerekir?',
    processH2: 'Cam temizliği keşif ve uygulama süreci',
    blogHref: '/blog/cam-temizligi-fiyatlari-2026-istanbul',
    blogLabel: 'Cam fiyat rehberi',
    intentParam: 'cam-temizligi',
  },
  'dis-cephe-temizligi': {
    h1: 'Dış Cephe Temizliği — Bina & Plaza',
    intro:
      'Bina cephesi ve yüksek erişimli dış yüzey temizliği. Cam silme ayrı planlanır; güvenli erişim ve keşif zorunludur.',
    idealForH2: 'Bina ve plaza dış cephe temizliği ne zaman tercih edilir?',
    processH2: 'Dış cephe temizliği keşif ve güvenlik süreci',
    blogHref: '/blog/dis-cephe-temizligi-fiyatlari-2026',
    blogLabel: 'Dış cephe fiyat rehberi',
    intentParam: 'dis-cephe-temizligi',
  },
  'koltuk-yikama': {
    h1: 'Koltuk Yıkama — Yerinde Kanepe & Döşeme',
    intro:
      'Yerinde koltuk ve kanepe yıkama: kumaş tipine uygun uygulama, leke ön işlemi ve kontrollü kuruma. Sarıyer hattı; kapsam keşifte netleşir.',
    idealForH2: 'Yerinde koltuk yıkama kimler için uygundur?',
    processH2: 'Koltuk yıkama keşif ve uygulama süreci',
    blogHref: '/blog/koltuk-yikama-fiyatlari-2026-istanbul',
    blogLabel: 'Koltuk fiyat rehberi',
    intentParam: 'koltuk-yikama',
  },
  'hali-temizligi': {
    h1: 'Halı Temizliği — Yerinde Derin Yıkama',
    intro:
      'Salon ve oda halılarında yerinde derin temizlik: lif tipine uygun ürün, toz alma ve kontrollü kuruma. Kesin bedel keşif sonrası yazılır.',
    idealForH2: 'Halı temizliği hangi durumlarda tercih edilir?',
    processH2: 'Halı temizliği keşif ve yıkama süreci',
    blogHref: '/blog/hali-temizligi-fiyatlari-2026-istanbul',
    blogLabel: 'Halı fiyat rehberi',
    intentParam: 'hali-temizligi',
  },
};

/** /hizmetler/{slug} meta — title ≤60, desc ≤158 hedefi */
export const SERVICE_CTR_META: Record<string, MetaPair> = {
  'ev-temizligi': {
    title: 'Ev Temizliği İstanbul | Villa & Daire',
    description:
      'İstanbul ev temizliği: Zekeriyaköy–Sarıyer villa ve daire. Mutfak–banyo detay, ücretsiz keşif. Fiyat hesapla veya hemen ara.',
  },
  'insaat-sonrasi-temizlik': {
    title: 'İnşaat Sonrası Temizlik | Tadilat & Teslim',
    description:
      'İnşaat ve tadilat sonrası temizlik: ince toz, sıfır daire, villa teslim. Sarıyer ekibi. Ücretsiz keşif — kapsam için ara.',
  },
  'ofis-temizligi': {
    title: 'Ofis Temizliği İstanbul | Plaza & İş Yeri',
    description:
      'İstanbul ofis ve iş yeri temizliği: plaza, mesai dışı, periyodik paket. Maslak–Sarıyer. Ücretsiz keşif — kurumsal teklif.',
  },
  'cam-temizligi': {
    title: 'Cam Temizliği İstanbul | Villa & Ofis Cam',
    description:
      'İstanbul cam temizliği: villa, kış bahçesi, ofis/vitrin. İç/dış yüzey, ücretsiz keşif. Sarıyer hattı — hesapla veya ara.',
  },
  'dis-cephe-temizligi': {
    title: 'Dış Cephe Temizliği İstanbul | Bina & Plaza',
    description:
      'İstanbul dış cephe temizliği: bina ve plaza yüzeyi, güvenli erişim. Cam ayrı planlanır. Ücretsiz keşif — teklif için ara.',
  },
  'koltuk-yikama': {
    title: 'Koltuk Yıkama İstanbul | Yerinde Kanepe',
    description:
      'İstanbul yerinde koltuk yıkama: kanepe ve döşeme. Kumaşa uygun uygulama, ücretsiz keşif. Sarıyer hattı — ara veya hesapla.',
  },
  'hali-temizligi': {
    title: 'Halı Temizliği İstanbul | Yerinde Yıkama',
    description:
      'İstanbul yerinde halı temizliği: salon/oda halısı, lif dostu yıkama. Ücretsiz keşif. Sarıyer hattı — teklif için ara.',
  },
};

/** Yüksek gösterimli blog slug → SERP CTR */
export const BLOG_CTR_META: Record<string, MetaPair> = {
  'insaat-sonrasi-temizlik-fiyatlari-2026': {
    title: 'İnşaat Sonrası Temizlik Fiyatları 2026 | İstanbul',
    description:
      '2026 inşaat/tadilat sonrası temizlik fiyat rehberi (tahmini). Hizmet kapsamı + ücretsiz keşif. Online hesapla veya ara.',
  },
  'ofis-temizligi-fiyatlari-2026-istanbul': {
    title: 'Ofis Temizliği Fiyatları 2026 | İstanbul',
    description:
      'İstanbul ofis temizliği fiyatları 2026 (tahmini). Plaza/işyeri paketleri, ücretsiz keşif. Maslak–Sarıyer hattı — teklif al.',
  },
  'cam-temizligi-fiyatlari-2026-istanbul': {
    title: 'Cam Temizliği Fiyatları 2026 | İstanbul',
    description:
      'İstanbul cam temizliği fiyatları 2026. Ofis & villa cam silme, ücretsiz keşif. Sarıyer hattı — hesapla veya ara.',
  },
  'dis-cephe-temizligi-fiyatlari-2026': {
    title: 'Dış Cephe Temizliği Fiyatları 2026 | İstanbul',
    description:
      'Dış cephe temizliği fiyatları 2026 (tahmini). Cam & bina cephe, güvenli erişim. Ücretsiz keşif — Sarıyer odaklı ekip.',
  },
  'zekeriyakoy-temizlik-fiyatlari-2026': {
    title: 'Zekeriyaköy Temizlik Fiyatları 2026 | Villa',
    description:
      'Zekeriyaköy temizlik fiyatları 2026. Villa/site tahmini aralık, ücretsiz keşif. Temizlik şirketi teklifi — ara veya hesapla.',
  },
  'istanbuldaki-siddetli-yagmur-ve-sel-sonrasi-evlerde-su-hasari-temizlik-icin-acil-yapilmasi-gerekenler': {
    title: 'Sel / Su Baskını Sonrası Ev Temizliği | Acil Rehber',
    description:
      'Yağmur ve sel sonrası evde su hasarı: acil adımlar + profesyonel temizlik. İstanbul / Sarıyer ekibi — ücretsiz keşif için ara.',
  },
  // 2026-11-04 audit: GSC "(sayfa raporu)" sızıntısı scrub — premium CTR meta
  'anti-bakteriyel-temizlik-nedir-hangi-odalarda-sarttir': {
    title: 'Anti-Bakteriyel Temizlik Nedir? | Hangi Odalar',
    description:
      'Anti-bakteriyel temizlik nedir, mutfak-banyo-çocuk odasında ne zaman şart? Pratik rehber + profesyonel hijyen. Ücretsiz keşif için ara.',
  },
  'evde-kedi-kopek-tuyu-temizligi-hayat-kurtaran-cozumler': {
    title: 'Evde Kedi Köpek Tüyü Temizliği | Pratik Çözüm',
    description:
      'Kedi-köpek tüyü için evde işe yarayan yöntemler + profesyonel destek. Halı/koltuk tüy temizliği. Sarıyer hattı — keşif için ara.',
  },
  'evin-gunlerce-guzel-kokmas-icin-temizlik-suyuna-ne-katilmali': {
    title: 'Temizlik Suyuna Ne Katmalı? | Kalıcı Ev Kokusu',
    description:
      'Evin günlerce güzel kokması için temizlik suyuna ne katılır? Güvenli ipuçları + profesyonel ev temizliği. Ücretsiz keşif.',
  },
  'istanbul-temizlik-fiyatlari-online-hesaplama-2026': {
    title: 'İstanbul Temizlik Fiyatları 2026 | Online Hesap',
    description:
      'İstanbul temizlik fiyatları 2026 (tahmini). Online hesaplama, ücretsiz keşif. Ev/ofis/inşaat sonrası — Sarıyer odaklı ekip.',
  },
  'kimyasal-kullanmadan-ekolojik-dogal-ev-temizligi-mumkun-mu': {
    title: 'Doğal Ev Temizliği | Kimyasalsız Rehber 2026',
    description:
      'Kimyasalsız / ekolojik ev temizliği mümkün mü? Güvenli yöntemler + profesyonel destek. İstanbul — ücretsiz keşif için ara.',
  },
  'koltuk-yikama-fiyatlari-2026-istanbul': {
    title: 'Koltuk Yıkama Fiyatları 2026 | İstanbul',
    description:
      'İstanbul koltuk yıkama fiyatları 2026 (tahmini). Yerinde kanepe/döşeme. Ücretsiz keşif — Sarıyer hattı ekip.',
  },
  'maslak-ev-temizligi-fiyatlari-2026': {
    title: 'Maslak Ev Temizliği Fiyatları 2026 | Tablo',
    description:
      'Maslak ev temizliği 2026 fiyat aralıkları (tahmini). Plaza/site daire. Ücretsiz keşif — online hesapla veya ara.',
  },
  'musteri-yorumlari-deneyimleri-temizlik-sirketi-seciminde-neden-belirleyici': {
    title: 'Temizlik Firması Seçiminde Yorumlar Neden Önemli',
    description:
      'Müşteri yorumları temizlik şirketi seçimini nasıl etkiler? Güven sinyalleri + Google Maps ipuçları. Zümrüt Vadi Temizlik.',
  },
  'nisantasi-ev-temizligi-fiyatlari-2026': {
    title: 'Nişantaşı Ev Temizliği Fiyatları 2026',
    description:
      'Nişantaşı ev temizliği 2026 tahmini fiyat tablosu. Şeffaf kapsam, ücretsiz keşif. Avrupa yakası ekip — ara veya hesapla.',
  },
  'plaza-dis-cephe-cam-temizligi-profesyonel-cozumler-neden-onemli': {
    title: 'Plaza Dış Cephe Cam Temizliği | Profesyonel',
    description:
      'Plaza ve dış cephe cam temizliği neden profesyonel ekip ister? Güvenli erişim + iz bırakmayan sonuç. Ücretsiz keşif.',
  },
  'sariyer-temizlik-fiyatlari-2026': {
    title: 'Sarıyer Temizlik Fiyatları 2026 | Semt Rehber',
    description:
      'Sarıyer temizlik fiyatları 2026: Zekeriyaköy ve semt semt tahmini. Ücretsiz keşif — online hesapla veya hemen ara.',
  },
  'temizlik-personeli-sigortal-guvenilir-neden-onemli': {
    title: 'Sigortalı Temizlik Personeli Neden Önemli?',
    description:
      'Temizlik personelinin sigortalı ve güvenilir olması neden kritik? Kontrol listesi + profesyonel ekip. Ücretsiz keşif.',
  },
  'zumrut-vadi-temizlik-referanslar-calisma-prensibi': {
    title: 'Zümrüt Vadi Referanslar & Çalışma Prensibi',
    description:
      'Zümrüt Vadi Temizlik çalışma prensibi ve referans yaklaşımı. Google Maps yorumları, şeffaf kapsam — keşif için ara.',
  },
};

export function pairCtrKey(districtSlug: string, serviceSlug: string): string {
  return `${districtSlug}/${serviceSlug}`;
}

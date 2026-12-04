/**
 * Phase 2 SEO-004 — ticari blog → hizmet köprüleri (HİZMETE BAĞLA).
 * Runtime: blog detay sayfasında slug eşleşince gösterilir (DB reseed gerekmez).
 */

export type BlogMoneyBridge = {
  eyebrow: string;
  headline: string;
  body: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string }[];
};

/** Onaylı P1 HİZMETE BAĞLA (blog_url_action_matrix) */
export const BLOG_MONEY_BRIDGES: Record<string, BlogMoneyBridge> = {
  'insaat-sonrasi-temizlik-fiyatlari-2026': {
    eyebrow: 'Hizmet sayfası',
    headline: 'İnşaat sonrası temizlik için kapsam ve teklif',
    body: 'Fiyat rehberi tahmini aralık verir. Tadilat sonrası, sıfır daire ve teslim öncesi işlerde kapsam listesi, süreç ve ücretsiz keşif hizmet sayfasındadır.',
    primary: {
      href: '/hizmetler/insaat-sonrasi-temizlik',
      label: 'İnşaat sonrası temizlik hizmeti',
    },
    secondary: [
      { href: '/fiyat-hesaplama?intent=insaat-sonrasi-temizlik', label: 'Online fiyat hesapla' },
      { href: '/randevu', label: 'Ücretsiz keşif randevusu' },
      { href: '/bolgeler/sariyer/insaat-sonrasi-temizlik', label: 'Sarıyer inşaat sonrası' },
    ],
  },
  'ofis-temizligi-fiyatlari-2026-istanbul': {
    eyebrow: 'Hizmet sayfası',
    headline: 'Ofis ve plaza temizliği teklifi',
    body: 'm² ve paket notları rehberdedir. Mesai dışı plan, kurumsal checklist ve teklif süreci ofis temizliği hizmet sayfasında.',
    primary: {
      href: '/hizmetler/ofis-temizligi',
      label: 'Ofis temizliği hizmeti',
    },
    secondary: [
      { href: '/bolgeler/sariyer/maslak-ofis-temizligi', label: 'Maslak ofis temizliği' },
      { href: '/bolgeler/sariyer/maslak', label: 'Maslak temizlik şirketi' },
      { href: '/fiyat-hesaplama?intent=ofis-temizligi', label: 'Fiyat hesapla' },
      { href: '/randevu', label: 'Keşif randevusu' },
    ],
  },
  'cam-temizligi-fiyatlari-2026-istanbul': {
    eyebrow: 'Hizmet sayfası',
    headline: 'Cam temizliği — villa, ofis, vitrin',
    body: 'Fiyat örnekleri rehberde. İç/dış cam, erişim ve keşif akışı cam temizliği hizmet sayfasında. Bina cephesi ayrı dış cephe hizmetidir.',
    primary: {
      href: '/hizmetler/cam-temizligi',
      label: 'Cam temizliği hizmeti',
    },
    secondary: [
      { href: '/hizmetler/dis-cephe-temizligi', label: 'Dış cephe temizliği' },
      { href: '/fiyat-hesaplama?intent=cam-temizligi', label: 'Fiyat hesapla' },
      { href: '/randevu', label: 'Ücretsiz keşif' },
    ],
  },
  'dis-cephe-temizligi-fiyatlari-2026': {
    eyebrow: 'Hizmet sayfası',
    headline: 'Dış cephe temizliği — güvenli erişim',
    body: 'Fiyat rehberi tahmini aralık verir. Bina cephesi, plaza dış yüzeyi ve keşif süreci dış cephe hizmet sayfasındadır; cam paneller ayrı planlanır.',
    primary: {
      href: '/hizmetler/dis-cephe-temizligi',
      label: 'Dış cephe temizliği hizmeti',
    },
    secondary: [
      { href: '/hizmetler/cam-temizligi', label: 'Cam temizliği' },
      { href: '/fiyat-hesaplama?intent=dis-cephe-temizligi', label: 'Fiyat hesapla' },
      { href: '/randevu', label: 'Ücretsiz keşif' },
    ],
  },
  'istanbul-temizlik-fiyatlari-online-hesaplama-2026': {
    eyebrow: 'Hesaplama + hizmetler',
    headline: 'Tahmini aralık hesaplayın, hizmeti seçin',
    body: 'Online hesaplayıcı tahmini aralık üretir; kesin bedel keşif sonrası netleşir. Ev, ofis, cam veya inşaat sonrası için doğru hizmet sayfasına geçin.',
    primary: {
      href: '/fiyat-hesaplama',
      label: 'Online fiyat hesaplama',
    },
    secondary: [
      { href: '/hizmetler/ev-temizligi', label: 'Ev temizliği' },
      { href: '/hizmetler/insaat-sonrasi-temizlik', label: 'İnşaat sonrası' },
      { href: '/hizmetler/ofis-temizligi', label: 'Ofis temizliği' },
      { href: '/hizmetler/cam-temizligi', label: 'Cam temizliği' },
      { href: '/randevu', label: 'Ücretsiz keşif' },
    ],
  },
  'plaza-dis-cephe-cam-temizligi-profesyonel-cozumler-neden-onemli': {
    eyebrow: 'Hizmet sayfaları',
    headline: 'Plaza cam ve dış cephe temizliği',
    body: 'Güvenli erişim ve kurumsal planlama için cam veya dış cephe hizmet sayfalarından teklif alın. Maslak plaza ofisleri için ofis sayfası ayrıdır.',
    primary: {
      href: '/hizmetler/dis-cephe-temizligi',
      label: 'Dış cephe temizliği',
    },
    secondary: [
      { href: '/hizmetler/cam-temizligi', label: 'Cam temizliği' },
      { href: '/hizmetler/ofis-temizligi', label: 'Ofis temizliği' },
      { href: '/bolgeler/sariyer/maslak-ofis-temizligi', label: 'Maslak ofis temizliği' },
    ],
  },
  'maslak-ev-temizligi-fiyatlari-2026': {
    eyebrow: 'Maslak bölge',
    headline: 'Maslak’ta doğru sayfayı seçin',
    body: 'Rezidans/daire fiyat notları rehberdedir. Firma ve ofis/plaza niyeti için semt veya ofis sayfasına geçin.',
    primary: {
      href: '/bolgeler/sariyer/maslak',
      label: 'Maslak temizlik şirketi',
    },
    secondary: [
      { href: '/bolgeler/sariyer/maslak-ofis-temizligi', label: 'Maslak ofis temizliği' },
      { href: '/hizmetler/ev-temizligi', label: 'Ev temizliği' },
      { href: '/randevu', label: 'Ücretsiz keşif' },
    ],
  },
  'zekeriyakoy-temizlik-fiyatlari-2026': {
    eyebrow: 'Zekeriyaköy bölge',
    headline: 'Villa ve müstakil ev için semt sayfası',
    body: 'Fiyat notları rehberdedir. Zekeriyaköy villa/müstakil operasyon, kapsam ve ücretsiz keşif semt sayfasında; ev temizliği derin sayfa ayrıdır.',
    primary: {
      href: '/bolgeler/sariyer/zekeriyakoy',
      label: 'Zekeriyaköy temizlik',
    },
    secondary: [
      { href: '/bolgeler/sariyer/zekeriyakoy-ev-temizligi', label: 'Zekeriyaköy ev temizliği' },
      { href: '/hizmetler/insaat-sonrasi-temizlik', label: 'İnşaat sonrası temizlik' },
      { href: '/hizmetler/cam-temizligi', label: 'Cam temizliği' },
      { href: '/randevu', label: 'Ücretsiz keşif' },
    ],
  },
  'koltuk-yikama-fiyatlari-2026-istanbul': {
    eyebrow: 'Hizmet sayfası',
    headline: 'Yerinde koltuk yıkama teklifi',
    body: 'Fiyat rehberi tahmini aralık verir. Kumaşa uygun yerinde yıkama, kuruma ve ücretsiz keşif koltuk yıkama hizmet sayfasındadır.',
    primary: {
      href: '/hizmetler/koltuk-yikama',
      label: 'Koltuk yıkama hizmeti',
    },
    secondary: [
      { href: '/hizmetler/hali-temizligi', label: 'Halı temizliği' },
      { href: '/fiyat-hesaplama?intent=koltuk-yikama', label: 'Fiyat hesapla' },
      { href: '/randevu', label: 'Ücretsiz keşif' },
    ],
  },
  'hali-temizligi-fiyatlari-2026-istanbul': {
    eyebrow: 'Hizmet sayfası',
    headline: 'Yerinde halı temizliği teklifi',
    body: 'Metraj ve tahmini aralık rehberdedir. Lif tipine uygun yerinde yıkama ve keşif süreci hizmet sayfasındadır.',
    primary: {
      href: '/hizmetler/hali-temizligi',
      label: 'Halı temizliği hizmeti',
    },
    secondary: [
      { href: '/hizmetler/koltuk-yikama', label: 'Koltuk yıkama' },
      { href: '/fiyat-hesaplama?intent=hali-temizligi', label: 'Fiyat hesapla' },
      { href: '/randevu', label: 'Ücretsiz keşif' },
    ],
  },
};

export function getBlogMoneyBridge(slug: string): BlogMoneyBridge | null {
  return BLOG_MONEY_BRIDGES[slug] ?? null;
}

/**
 * GBP panel — yapıştırılabilir hizmet adları + kısa açıklamalar.
 * Kaynak: SERVICE_LANDINGS + Google “Temizlik Hizmetleri” predefined listesi.
 * Peyzaj / tekne yok. Sıralama garantisi yok.
 *
 * Not: Predefined hizmet ADLARI Google’ın sabit listesidir; panelde çoğu
 * zaman yeniden adlandırılamaz — yalnızca açıklama + ek (custom) hizmet.
 */
import { SERVICE_LANDINGS } from '@/config/programmatic-seo';

export type GbpServiceCopy = {
  slug: string;
  /** GBP predefined / custom service adı */
  name: string;
  /** GBP service description (~300 karakter altı; fiyat/link/telefon yok) */
  description: string;
  /** Site kanonik URL path (yoksa custom/predefined eşleşmesi) */
  sitePath?: string;
  kind: 'predefined' | 'custom';
};

/**
 * Google birincil kategori “Temizlik Hizmetleri” altındaki
 * ekrandaki predefined satırlar — adları olduğu gibi bırak.
 */
export const GBP_PREDEFINED_SERVICES: GbpServiceCopy[] = [
  {
    slug: 'detayli-temizlik',
    kind: 'predefined',
    name: 'Detaylı temizlik',
    sitePath: '/hizmetler/ev-temizligi',
    description:
      'Sarıyer ve Zekeriyaköy odaklı detaylı ev ve villa temizliği: mutfak, banyo, zemin ve seçilen alanlar. Kapsam ücretsiz keşifte yazılır; kesin fiyat keşif sonrası netleşir.',
  },
  {
    slug: 'ofis-ve-is-yeri-temizligi',
    kind: 'predefined',
    name: 'Ofis ve iş yeri temizliği',
    sitePath: '/hizmetler/ofis-temizligi',
    description:
      'Maslak ve Sarıyer hattında ofis / iş yeri temizliği: günlük, haftalık veya aylık plan; mesai dışı seçenek. Ortak alan, WC ve mutfak hijyeni keşifte planlanır.',
  },
  {
    slug: 'standart-temizlik',
    kind: 'predefined',
    name: 'Standart temizlik',
    sitePath: '/hizmetler/ev-temizligi',
    description:
      'Düzenli veya tek seferlik standart ev temizliği. Sarıyer öncelik hattında checklist’li uygulama; tahmini aralık online, kesin bedel ücretsiz keşif sonrası.',
  },
  {
    slug: 'doseme-temizligi',
    kind: 'predefined',
    name: 'Döşeme temizliği',
    sitePath: '/hizmetler/koltuk-yikama',
    description:
      'Koltuk ve döşeme yüzeylerinde yerinde temizlik / yıkama. Kumaş tipine uygun ürün; leke ve kuruma süresi keşif veya kısa brifte netleşir.',
  },
  {
    slug: 'ic-ve-dis-pencere-temizligi',
    kind: 'predefined',
    name: 'İç ve dış pencere temizliği',
    sitePath: '/hizmetler/cam-temizligi',
    description:
      'Konut ve ofiste iç–dış cam / pencere temizliği. Boğaz hattı ve site erişimi keşifte kontrol edilir; yüksek/erişim zor yüzeyler ayrı planlanır.',
  },
  {
    slug: 'tasinma-temizligi',
    kind: 'predefined',
    name: 'Taşınma temizliği',
    sitePath: '/hizmetler/ev-temizligi',
    description:
      'Taşınma öncesi veya sonrası boş / eşyalı daire ve villa temizliği. Teslime hazır kapsam ücretsiz keşifte yazılır; Sarıyer–Zekeriyaköy öncelikli.',
  },
  {
    slug: 'yatak-temizligi',
    kind: 'predefined',
    name: 'Yatak temizliği',
    sitePath: '/hizmetler/koltuk-yikama',
    description:
      'Yatak ve yatak yüzeyi hijyeni taleplerinde kumaşa uygun yöntem. Gerçekten sunuyorsanız tutun; sunmuyorsanız bu satırı GBP’den silin.',
  },
];

/** Site para hizmetleri — GBP’de “Hizmet ekle” ile custom olarak ekle */
export const GBP_CUSTOM_SERVICES: GbpServiceCopy[] = [
  {
    slug: 'ev-temizligi',
    kind: 'custom',
    name: 'Ev temizliği',
    sitePath: '/hizmetler/ev-temizligi',
    description:
      'Zekeriyaköy, Sarıyer ve Boğaz hattında ev / villa / site temizliği. Mutfak–banyo–zemin; tek seferlik veya düzenli. Kapsam ve fiyat ücretsiz keşif sonrası.',
  },
  {
    slug: 'insaat-sonrasi-temizlik',
    kind: 'custom',
    name: 'İnşaat sonrası temizlik',
    sitePath: '/hizmetler/insaat-sonrasi-temizlik',
    description:
      'Tadilat ve inşaat sonrası teslim temizliği: ince toz, boya kalıntısı, cam ve zemin detay. Süre ve ekip keşifte netleşir; Sarıyer hattı öncelikli.',
  },
  {
    slug: 'koltuk-yikama',
    kind: 'custom',
    name: 'Koltuk yıkama',
    sitePath: '/hizmetler/koltuk-yikama',
    description:
      'Yerinde koltuk ve kanepe yıkama; leke çıkarma ve kumaşa özel ürün. Takım tipi ve kuruma süresi kısa brifte planlanır.',
  },
  {
    slug: 'hali-temizligi',
    kind: 'custom',
    name: 'Halı temizliği',
    sitePath: '/hizmetler/hali-temizligi',
    description:
      'Halı ve kilim temizliği; dokuya uygun yöntem. Yerinde veya atölye uygunluğu keşifte belirlenir.',
  },
  {
    slug: 'cam-temizligi',
    kind: 'custom',
    name: 'Cam temizliği',
    sitePath: '/hizmetler/cam-temizligi',
    description:
      'Sarıyer / Boğaz hattı konut ve ofis cam temizliği. İç–dış cam; erişim ve güvenlik keşifte planlanır.',
  },
  {
    slug: 'dis-cephe-temizligi',
    kind: 'custom',
    name: 'Dış cephe temizliği',
    sitePath: '/hizmetler/dis-cephe-temizligi',
    description:
      'Villa ve plaza dış cephe / cam cephe temizliği. İş güvenliği ekipmanı; yüksek kat için ayrı plan. Peyzaj / bahçe düzenleme yoktur.',
  },
];

const EXTRA_BLURBS: Record<string, string> = Object.fromEntries(
  GBP_CUSTOM_SERVICES.map((s) => [s.slug, s.description])
);

/** Admin GEO API — site hizmetleriyle hizalı liste */
export const GBP_SERVICES_COPY: GbpServiceCopy[] = SERVICE_LANDINGS.map((s) => ({
  slug: s.slug,
  kind: 'custom' as const,
  name: s.name,
  description: EXTRA_BLURBS[s.slug] ?? s.shortPitch.slice(0, 280),
  sitePath: `/hizmetler/${s.slug}`,
}));

/** Panel checklist */
export const GBP_SERVICES_PANEL_HINT =
  '1) Tekne / Peyzaj ek kategorisini sil. 2) Predefined açıklamaları GBP_PREDEFINED_SERVICES ile güncelle. 3) Custom: Ev, İnşaat sonrası, Koltuk, Halı, Cam, Dış cephe ekle. Ad stuffing yok.';

/** Panelde sırayla yapıştırma için birleşik export */
export const GBP_ALL_SERVICES_FOR_PANEL: GbpServiceCopy[] = [
  ...GBP_PREDEFINED_SERVICES.filter((s) => s.slug !== 'yatak-temizligi'),
  ...GBP_CUSTOM_SERVICES,
];

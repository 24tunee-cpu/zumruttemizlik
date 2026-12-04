/**
 * İlçe sayfaları için GEO FAQ — passage-first cevaplar.
 */
import { V2_DISTRICTS } from '@/lib/seed-blog-v2-content';
import { GEO_BRAND_NAME } from '@/config/geo-entity';
import { formatGoogleTrustLine } from '@/config/trust-signals';

export type GeoDistrictFaq = { question: string; answer: string };

export function getDistrictGeoFaqs(districtSlug: string, districtName: string): GeoDistrictFaq[] {
  if (districtSlug === 'zeytinburnu') {
    return [
      {
        question: 'Zeytinburnu bölgesinde ev ve işyeri temizliği nasıl planlanır?',
        answer: `${GEO_BRAND_NAME}, Zeytinburnu’da sanayi, lojistik ve konut alanlarına göre esnek vardiya ile ev temizliği, atölye/işyeri ve inşaat sonrası temizlik sunar; Kazlıçeşme, Veliefendi ve Merkezefendi hatlarında hızlı ekip yönlendirmesi yapılır.`,
      },
      {
        question: 'Zeytinburnu temizlik fiyatları 2026 ne kadar?',
        answer: `${GEO_BRAND_NAME}, Zeytinburnu bölgesinde ev, işyeri ve inşaat sonrası temizlik için tahmini aralığı online fiyat hesaplama aracıyla görebilirsiniz; kesin bedel ücretsiz keşif sonrası metrekare, kirlilik ve kapsama göre netleşir.`,
      },
      {
        question: 'Zeytinburnu ile Maltepe (Anadolu Yakası) karışır mı?',
        answer: 'Hayır. Zeytinburnu Avrupa Yakası’ndadır; sitedeki Zeytinburnu içeriği yalnızca bu ilçeyi hedefler. Anadolu Yakası Maltepe ilçesi için ayrı bölge sayfamız vardır.',
      },
    ];
  }

  return [
    {
      question: `${districtName} bölgesinde ev temizliği fiyatları ne kadar?`,
      answer: `${GEO_BRAND_NAME}, ${districtName} bölgesinde ev temizliği için tahmini aralığı online fiyat hesaplama aracından görebilirsiniz. Daire tipi, kirlilik ve ekstralar keşifte netleşir; kesin teklif ücretsiz keşif sonrası yazılır.`,
    },
    {
      question: `${districtName} için güvenilir temizlik firması nasıl seçilir?`,
      answer: `${districtName}’de sigortalı ekip, yazılı kapsam ve keşif sonrası net fiyat isteyin. ${GEO_BRAND_NAME} bu süreci ${districtName}/İstanbul hattında uygular; ${formatGoogleTrustLine()} doğrulanabilir geri bildirim sunar.`,
    },
    {
      question: `${districtName} bölgesinde temizlik hizmeti ne kadar sürer?`,
      answer: `${districtName} adreslerinde standart ev temizliği genelde 3–5 saat, ofis temizliği metrekareye göre 2–6 saat sürer. ${GEO_BRAND_NAME} keşif sonrası net süre ve ekip planını yazılı olarak paylaşır.`,
    },
  ];
}

export function getDistrictGeoPassageLead(
  districtName: string,
  districtSlug?: string
): string {
  if (districtSlug === 'sariyer') {
    return `${GEO_BRAND_NAME}, Sarıyer’de ev temizliği ve villa/site hijyeninde öncelikli çalışır; Zekeriyaköy, Maslak, Tarabya, Bahçeköy ve Uskumruköy odaklı ücretsiz keşif, sigortalı ekip ve online fiyat hesaplama ile hizmet verir.`;
  }
  return `${GEO_BRAND_NAME}, ${districtName} bölgesinde ev temizliği, ofis temizliği, inşaat sonrası temizlik, koltuk yıkama ve cam temizliği hizmetleri sunar; ${districtName} ve çevresinde ücretsiz keşif, sigortalı ekip ve online fiyat hesaplama aracı ile hizmet verir.`;
}

/** geo-sss mini sayfa tanımları — ilçe × 3 konu */
export type GeoSssPage = {
  slug: string;
  districtSlug: string;
  districtName: string;
  title: string;
  directAnswer: string;
  details: string[];
  relatedLinks: { href: string; label: string }[];
};

const SSS_TOPICS = [
  {
    key: 'ev-temizligi-fiyati',
    titleSuffix: 'Ev Temizliği Fiyatı 2026',
    answer: (name: string) =>
      `${GEO_BRAND_NAME}, ${name} bölgesinde ev temizliği için tahmini aralığı online fiyat hesaplama aracıyla paylaşır; kesin bedel ücretsiz keşif sonrası netleşir.`,
    details: (name: string) => [
      `${name} bölgesinde fiyat; daire tipi, kirlilik düzeyi, cam/balkon ekstraları ve erişim koşullarına göre değişir.`,
      'Sayısal aralık için fiyat hesaplama sayfasını kullanın; kesin teklif keşif sonrası yazılır.',
    ],
  },
  {
    key: 'guvenilir-firma',
    titleSuffix: 'Güvenilir Temizlik Firması',
    answer: (name: string) =>
      `${name}’de sigortalı ekip, yazılı kapsam ve keşif sonrası net fiyat isteyin; ${GEO_BRAND_NAME} bu süreci ${name}/İstanbul hattında uygular (${formatGoogleTrustLine()}).`,
    details: (name: string) => [
      `${name} adreslerinde site güvenliği, otopark ve asansör bilgisi operasyon süresini etkileyebilir.`,
      'Teklif karşılaştırmasında yalnızca fiyat değil, dahil olan iş kalemleri değerlendirilmelidir.',
    ],
  },
  {
    key: 'kira-teslim-suresi',
    titleSuffix: 'Kira Teslim Temizliği Süresi',
    answer: (name: string) =>
      `${name} bölgesinde kira teslim temizliği tipik 1+1 dairelerde 4–6 saat, 3+1 dairelerde 6–8 saat sürer; ${GEO_BRAND_NAME} keşif sonrası net süre paylaşır.`,
    details: (name: string) => [
      `${name} dairelerinde mutfak dolap içi, buzdolabı ve banyo kireç temizliği depozito iadesi için kritiktir.`,
      'Profesyonel kira teslim paketi yazılı kapsam listesi içermelidir.',
    ],
  },
] as const;

function buildGeoSssPages(): GeoSssPage[] {
  const pages: GeoSssPage[] = [];
  for (const d of V2_DISTRICTS) {
    for (const topic of SSS_TOPICS) {
      pages.push({
        slug: `${d.slug}-${topic.key}-2026`,
        districtSlug: d.slug,
        districtName: d.name,
        title: `${d.name} ${topic.titleSuffix}`,
        directAnswer: topic.answer(d.name),
        details: topic.details(d.name),
        relatedLinks: [
          { href: `/bolgeler/${d.slug}`, label: `${d.name} temizlik` },
          { href: `/blog/${d.slug}-ev-temizligi-fiyatlari-2026`, label: `${d.name} fiyat rehberi` },
          { href: '/fiyat-hesaplama', label: 'Fiyat hesapla' },
          { href: '/randevu', label: 'Ücretsiz keşif' },
        ],
      });
    }
  }
  return pages;
}

export const GEO_SSS_PAGES = buildGeoSssPages();

export function getGeoSssBySlug(slug: string): GeoSssPage | undefined {
  return GEO_SSS_PAGES.find((p) => p.slug === slug);
}

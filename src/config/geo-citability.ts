/**
 * GEO citability — ESG-tarzı extractable bloklar (AGENTS: uydurma ISO/MERSİS/yıl yok).
 * Fiyatlar `@/config/pricing` ile aynı tahmini aralıklar.
 */
import { ROOM_PRICES, formatTL, M2_RATES } from '@/config/pricing';
import { VERIFIED_TRUST, formatGoogleTrustLine } from '@/config/trust-signals';
import { SITE_CONTACT } from '@/config/site-contact';

/** Sarıyer soft mahalle şeridi — şube iddiası yok; rota/keşif dili */
export const SARIYER_SOFT_NEIGHBORHOODS = [
  'Ferahevler',
  'Zekeriyaköy',
  'Maslak',
  'Tarabya',
  'Bahçeköy',
  'Uskumruköy',
  'İstinye',
  'Yeniköy',
  'Emirgan',
  'Kilyos',
  'Demirciköy',
  'Rumelifeneri',
] as const;

export type CitabilityFact = { label: string; value: string };

export function buildDistrictShortFacts(districtName: string): CitabilityFact[] {
  return [
    { label: 'Öncelik hattı', value: `${districtName} · Sarıyer / Zekeriyaköy ağırlıklı` },
    { label: 'Fiyat', value: 'Online tahmini aralık · kesin bedel ücretsiz keşif sonrası' },
    { label: 'Keşif', value: 'Ücretsiz · WhatsApp fotoğraf ile ön değerlendirme mümkün' },
    { label: 'Garanti sınırı', value: 'Keşifte yazılı kapsam; keşif dışı ekstra ayrıca teklif' },
    { label: 'Güven', value: formatGoogleTrustLine() },
    { label: 'İletişim', value: `${SITE_CONTACT.phoneDisplay} · 7/24` },
  ];
}

export type CitabilityServiceRow = {
  service: string;
  forWhom: string;
  howPrice: string;
  href: string;
};

export const DISTRICT_SERVICE_CITABILITY_ROWS: CitabilityServiceRow[] = [
  {
    service: 'Ev / villa temizliği',
    forWhom: 'Site dairesi, müstakil villa',
    howPrice: 'Oda / ıslak hacim · tahmini online',
    href: '/hizmetler/ev-temizligi',
  },
  {
    service: 'Ofis temizliği',
    forWhom: 'Plaza, ofis, işyeri',
    howPrice: 'm² · tahmini online',
    href: '/hizmetler/ofis-temizligi',
  },
  {
    service: 'İnşaat sonrası',
    forWhom: 'Tadilat / teslim',
    howPrice: 'm² + kirlilik · keşif',
    href: '/hizmetler/insaat-sonrasi-temizlik',
  },
  {
    service: 'Cam temizliği',
    forWhom: 'İç / erişilebilir cam',
    howPrice: 'Metraj · keşif',
    href: '/hizmetler/cam-temizligi',
  },
];

/** Extractable tahmini fiyat satırları — kesin fiyat değil */
export type EstimatedPriceRow = { label: string; range: string; note: string };

export function buildEstimatedPriceRows(): EstimatedPriceRow[] {
  return [
    {
      label: 'Ev 1+1 (tek seferlik detay)',
      range: `${formatTL(ROOM_PRICES['1+1'][0])} – ${formatTL(ROOM_PRICES['1+1'][1])}`,
      note: 'Tahmini',
    },
    {
      label: 'Ev 3+1 (tek seferlik detay)',
      range: `${formatTL(ROOM_PRICES['3+1'][0])} – ${formatTL(ROOM_PRICES['3+1'][1])}`,
      note: 'Tahmini',
    },
    {
      label: 'Ofis (küçük paket tabanı)',
      range: `${formatTL(M2_RATES.ofis.floorMin)} – ${formatTL(M2_RATES.ofis.floorMax)}+`,
      note: `≈ ${M2_RATES.ofis.min}–${M2_RATES.ofis.max} TL/m²`,
    },
    {
      label: 'İnşaat sonrası (taban)',
      range: `${formatTL(M2_RATES.insaat.floorMin)} – ${formatTL(M2_RATES.insaat.floorMax)}+`,
      note: `≈ ${M2_RATES.insaat.min}–${M2_RATES.insaat.max} TL/m²`,
    },
  ];
}

export const PRICE_CITABILITY_DISCLAIMER =
  'Tüm rakamlar İstanbul piyasasına göre TAHMİNÎ aralıktır. Anlaşılan kesin bedel ücretsiz keşif sonrası yazılır; keşif kapsamı içinde sürpriz ek ücret dili kullanılmaz. Keşif dışı ekstra ayrıca teklif edilir.';

export const GOOGLE_REVIEWS_HYGIENE = {
  rating: VERIFIED_TRUST.googleRating,
  count: VERIFIED_TRUST.googleReviewCount,
  verifiedAt: VERIFIED_TRUST.verifiedAt,
  sourceLine: `Kaynak: Google İşletme Profili · ${formatGoogleTrustLine()} (doğrulama ${VERIFIED_TRUST.verifiedAt}). Site metinleri özetler; asıl yorumlar Maps’te doğrulanır. Uydurma / satın alınmış yorum yok.`,
} as const;

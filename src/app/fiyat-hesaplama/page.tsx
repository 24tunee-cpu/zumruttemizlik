import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '../site/layout';
import { FiyatHesaplamaCalculator } from '@/components/site/FiyatHesaplamaCalculator';
import { PricingTablesSection } from '@/components/site/PricingTablesSection';
import {
  canonicalUrl,
  generateBreadcrumbSchema,
  generateWebPageSchema,
  generateFAQSchema,
  serializeSchemaGraph,
} from '@/lib/seo';
import { metadataForParamAwarePage } from '@/lib/param-page-metadata';
import { StickySeoCtaBar } from '@/components/site/StickySeoCtaBar';
import { WhyChooseZvt } from '@/components/site/WhyChooseZvt';
import { SITE_CONTACT, toTelHref } from '@/config/site-contact';
import { clampMetaDescription, clampMetaTitle } from '@/lib/meta-clamp';

const pageTitle = clampMetaTitle('Temizlik Fiyatları 2026 & Anında Fiyat Hesaplama | İstanbul');
const pageDescription = clampMetaDescription(
  'İstanbul temizlik fiyatları 2026: ev, ofis, inşaat sonrası ve dış cephe temizliği için güncel fiyat aralıkları. Anında fiyat hesaplama aracıyla saniyeler içinde tahmini fiyatınızı görün, ücretsiz keşif alın. Sarıyer, Zekeriyaköy ve İstanbul Avrupa Yakası.'
);

const BASE_METADATA: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  keywords: [
    'temizlik fiyatları 2026',
    'istanbul temizlik fiyatları',
    'online temizlik fiyat hesaplama',
    'ev temizliği fiyatı',
    'ofis temizliği fiyatı',
    'inşaat sonrası temizlik fiyatı',
    'dış cephe temizliği fiyatı',
    'zekeriyaköy temizlik fiyatları',
    'sarıyer temizlik fiyatları',
  ],
  alternates: { canonical: canonicalUrl('/fiyat-hesaplama') },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: canonicalUrl('/fiyat-hesaplama'),
    type: 'website',
    locale: 'tr_TR',
    siteName: 'Zümrüt Vadi Temizlik',
    images: [
      {
        url: canonicalUrl('/logo.png'),
        width: 1200,
        height: 630,
        alt: 'Zümrüt Vadi Temizlik - Anında Fiyat Hesaplama',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: [canonicalUrl('/logo.png')],
  },
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = await searchParams;
  return metadataForParamAwarePage('/fiyat-hesaplama', BASE_METADATA, sp);
}

const FAQ_ITEMS = [
  {
    question: 'Temizlik fiyatları neye göre belirlenir?',
    answer:
      'Fiyatlar; mekan tipine (ev, ofis, işyeri, inşaat sonrası, dış cephe), evlerde oda sayısına, diğer mekanlarda metrekareye ve cam temizliği, koltuk/halı yıkama gibi ekstralara göre belirlenir. Kirlilik düzeyi ve erişim koşulları da etkilidir.',
  },
  {
    question: 'Fiyat hesaplama aracı kesin fiyat mı veriyor?',
    answer:
      'Hayır. Araç 2026 İstanbul piyasasına göre TAHMİNÎ bir fiyat aralığı gösterir. Kesin fiyat, ücretsiz keşif ve ön değerlendirme sonrası netleşir.',
  },
  {
    question: 'Buzdolabı/fırın içi ve balkon temizliği ücretli mi?',
    answer:
      'Ev, ofis ve işyeri temizliğinde buzdolabı/fırın içi ve balkon temizliğini ücretsiz hediye olarak sunuyoruz. Cam temizliği ve koltuk/halı yıkama isteğe bağlı ek hizmetlerdir.',
  },
  {
    question: 'Zekeriyaköy ve Sarıyer’de temizlik hizmeti veriyor musunuz?',
    answer:
      'Evet. Sarıyer ve özellikle Zekeriyaköy öncelikli hizmet bölgemizdir. İstanbul Avrupa Yakası başta olmak üzere İstanbul genelinde hizmet veriyoruz.',
  },
  {
    question: 'Ücretsiz keşif var mı?',
    answer:
      'Evet, keşif ve ön değerlendirme ücretsizdir. Fiyatınızı hesapladıktan sonra WhatsApp veya iletişim formu üzerinden randevu oluşturabilirsiniz.',
  },
];

const jsonLd = serializeSchemaGraph([
  generateWebPageSchema({
    path: '/fiyat-hesaplama',
    title: pageTitle,
    description: pageDescription,
  }),
  generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Fiyat Hesaplama', url: '/fiyat-hesaplama' },
  ]) as Record<string, unknown>,
  generateFAQSchema(FAQ_ITEMS) as Record<string, unknown>,
]);

export default function FiyatHesaplamaPage() {
  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      {/* Hero + araç */}
      <section className="relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/40 via-slate-900 to-slate-950" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">
          <div>
            <p className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
              2026 Güncel Fiyat Rehberi
            </p>
            <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              İstanbul Temizlik Fiyatları &{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">
                Anında Fiyat Hesaplama
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-slate-300 sm:text-lg">
              Ev, ofis, inşaat sonrası ve dış cephe temizliği için tahmini fiyatınızı saniyeler
              içinde öğrenin. Sarıyer, Zekeriyaköy ve İstanbul Avrupa Yakası başta olmak üzere
              İstanbul genelinde hizmet veriyoruz.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-300">
              <li>✅ Ücretsiz keşif ve ön değerlendirme</li>
              <li>✅ Buzdolabı/fırın içi ve balkon temizliği hediye</li>
              <li>✅ WhatsApp’tan hızlı randevu</li>
            </ul>
          </div>
          <div>
            <FiyatHesaplamaCalculator />
          </div>
        </div>
      </section>

      {/* Fiyat tabloları (SSR) */}
      <section className="bg-white py-14 dark:bg-slate-900">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            2026 İstanbul Temizlik Fiyat Listesi (Tahmini)
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Aşağıdaki aralıklar orta–üst segment hizmet için 2026 piyasa değerleridir. Kesin fiyat,
            ücretsiz keşif sonrası netleşir.{' '}
            <Link href="/fiyatlar" className="font-medium text-emerald-600 hover:underline dark:text-emerald-400">
              Tam fiyat listesi →
            </Link>
          </p>
          <PricingTablesSection />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-14 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Sık Sorulan Sorular
          </h2>
          <div className="mt-6 space-y-3">
            {FAQ_ITEMS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800"
              >
                <summary className="cursor-pointer list-none font-semibold text-slate-900 dark:text-white">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 p-6 text-center text-white">
            <h2 className="text-xl font-bold sm:text-2xl">Net fiyat için ücretsiz keşif alın</h2>
            <p className="mt-2 text-sm text-white/90">
              Tahmini fiyatınızı hesapladınız mı? Kesin fiyat için hemen randevu oluşturun.
            </p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/randevu"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-emerald-700 transition-transform hover:-translate-y-0.5"
              >
                Randevu Oluştur
              </Link>
              <a
                href={toTelHref(SITE_CONTACT.phoneE164)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Ara: {SITE_CONTACT.phoneDisplay}
              </a>
              <Link
                href="/iletisim"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                İletişime Geç
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 dark:bg-slate-900">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <WhyChooseZvt
            tone="light"
            contextLabel="Fiyat hesaplama"
            sourcePrefix="fiyat-hesaplama-why-zvt"
          />
        </div>
      </section>

      <StickySeoCtaBar contextLabel="Fiyat hesaplama" sourcePrefix="fiyat-hesaplama-sticky" />
    </SiteLayout>
  );
}

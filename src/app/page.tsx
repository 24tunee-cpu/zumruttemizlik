/**
 * @fileoverview Home Page
 * @description Ana sayfa — yerel niyet, doğrulanmış trust, SSR yorum + hizmet, AEO FAQ.
 */

import type { Metadata } from 'next';
import { Suspense, cache } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import SiteLayout from './site/layout';
import { Hero } from '@/components/site/Hero';
import { canonicalUrl, getSiteUrl, serializeSchemaGraph } from '@/lib/seo';
import DeferredHomeSections from '@/components/site/DeferredHomeSections';
import RelatedSeoLinks from '@/components/site/RelatedSeoLinks';
import { WhyChooseZvt } from '@/components/site/WhyChooseZvt';
import { StickySeoCtaBar } from '@/components/site/StickySeoCtaBar';
import { SERVICE_SEED_DATA } from '@/lib/seed-services';
import { clampMetaDescription, clampMetaTitle } from '@/lib/meta-clamp';
import { fetchPublicTestimonialsForSeo } from '@/lib/testimonials-seo';
import { formatGoogleTrustLine } from '@/config/trust-signals';
import { SITE_CONTACT } from '@/config/site-contact';
import { prisma } from '@/lib/prisma';

const getHomeTestimonials = cache(fetchPublicTestimonialsForSeo);

const Services = dynamic(() => import('@/components/site/Services').then((mod) => mod.Services), {
  loading: () => <div className="h-96 animate-pulse bg-slate-50" />,
});

/** 50–60 karakter bandı (SERP); meta keywords yok (Google yok sayar) */
const homeTitle = clampMetaTitle('İstanbul Temizlik Şirketi | Sarıyer ve Zekeriyaköy');
const homeDescription = clampMetaDescription(
  `Sarıyer ve Zekeriyaköy’de ev, ofis ve inşaat sonrası temizlik. ${formatGoogleTrustLine()}. Ücretsiz keşif, aynı gün randevu — hemen ara: ${SITE_CONTACT.phoneDisplay}.`
);

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: {
    canonical: canonicalUrl('/'),
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: canonicalUrl('/'),
    siteName: SITE_CONTACT.companyName,
    images: [
      {
        url: canonicalUrl('/og-image.jpg'),
        width: 1200,
        height: 630,
        alt: 'Zümrüt Vadi Temizlik - Sarıyer Zekeriyaköy',
      },
    ],
    locale: 'tr_TR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const activeServices = SERVICE_SEED_DATA.filter((s) => s.isActive !== false);

const homeServicesItemListJson = serializeSchemaGraph([
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Sarıyer ve Zekeriyaköy temizlik hizmetleri — Zümrüt Vadi Temizlik',
    description:
      'Sarıyer ve Zekeriyaköy odaklı ev, ofis, inşaat sonrası, koltuk, halı, cam ve dış cephe temizlik hizmetleri (İstanbul Avrupa Yakası planlama).',
    itemListElement: activeServices.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.title,
      url: canonicalUrl(`/hizmetler/${s.slug}`),
    })),
  },
]);

/** AEO — kısa, doğrulanmış cevaplar (FAQ rich spam değil) */
const HOME_AEO_FAQS = [
  {
    q: 'Sarıyer ve Zekeriyaköy’de temizlik hizmeti veriyor musunuz?',
    a: 'Evet. Öncelik hattımız Sarıyer (Zekeriyaköy, Maslak, Tarabya, Bahçeköy, Uskumruköy). Avrupa Yakası ve İstanbul geneli talepleri rota/kapasiteye göre planlıyoruz; kesin onay ücretsiz keşif sonrasındadır.',
  },
  {
    q: 'İstanbul temizlik fiyatı nasıl netleşir?',
    a: 'Metrekare, kirlilik, hizmet türü ve ekip süresi fiyatı etkiler. Online hesaplayıcı tahmini verir; kesin teklif ücretsiz keşif veya kısa bilgi sonrası netleşir.',
  },
  {
    q: 'Kalite ve kapsam nasıl netleşir? Garanti sınırı nedir?',
    a: 'Kapsam ücretsiz keşifte yazılır. Checklist’li uygulama sonrası eksik kalırsa aynı plan kapsamında düzeltilir. Garanti sınırı keşifte yazılı işlerdir; keşif dışı ekstra ayrıca teklif edilir. Online fiyat kesin teklif değildir. Bahçe düzenleme hizmetimiz yoktur.',
  },
  {
    q: 'Google yorumlarınız nerede?',
    a: `${formatGoogleTrustLine()}. Güncel puan ve yorumlar için Harita & Yorumlar sayfasından bakabilirsiniz.`,
  },
  {
    q: 'Aynı gün randevu mümkün mü?',
    a: 'Kapasite uygunsa aynı gün keşif/randevu açılabilir. 7/24 destek hattımızdan veya randevu formundan yazın.',
  },
] as const;

const homeFaqJson = serializeSchemaGraph([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_AEO_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
]);

const siteRoot = getSiteUrl();
const homeWebPageJson = serializeSchemaGraph([
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${siteRoot}/#webpage`,
    url: canonicalUrl('/'),
    name: `${SITE_CONTACT.companyName} — Sarıyer & Zekeriyaköy temizlik şirketi`,
    headline: `${SITE_CONTACT.companyName} — Sarıyer & Zekeriyaköy temizlik şirketi`,
    description: homeDescription,
    isPartOf: { '@id': `${siteRoot}/#website` },
    about: { '@id': `${siteRoot}/#business` },
    inLanguage: 'tr-TR',
    primaryImageOfPage: canonicalUrl('/og-image.jpg'),
  },
]);

const initialHomeServices = activeServices.map((s) => ({
  id: `seed-${s.slug}`,
  title: s.title,
  slug: s.slug,
  shortDesc: s.shortDesc,
  image: typeof s.image === 'string' ? s.image : null,
  icon: typeof s.icon === 'string' ? s.icon : null,
}));

function SectionLoading({ height = 'h-96' }: { height?: string }) {
  return (
    <div className={`${height} flex items-center justify-center animate-pulse bg-slate-100`}>
      <span className="sr-only">Yükleniyor...</span>
    </div>
  );
}

/** ISR: yorumlar güncellenince yenilensin */
export const revalidate = 86400;

export default async function HomePage() {
  const [rows, homeBlogRaw] = await Promise.all([
    getHomeTestimonials(),
    prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      take: 6,
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        image: true,
        author: true,
        createdAt: true,
        category: true,
        tags: true,
      },
    }).catch(() => []),
  ]);
  const initialTestimonials = rows.slice(0, 12).map((t) => ({
    id: t.id,
    name: t.name,
    location: t.location ?? '',
    rating: t.rating,
    content: t.content,
    avatar: t.avatar ?? undefined,
    service: t.service ?? undefined,
    isActive: true as const,
  }));
  const initialBlogPosts = homeBlogRaw.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    excerpt: (p.excerpt || '').slice(0, 180),
    coverImage: p.image || undefined,
    publishedAt: p.createdAt.toISOString(),
    author: p.author,
    category: p.category,
    tags: p.tags,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homeWebPageJson }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homeServicesItemListJson }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homeFaqJson }}
      />
      <SiteLayout>
        <Suspense fallback={<SectionLoading height="h-screen" />}>
          <Hero />
        </Suspense>

        <section
          className="border-b border-slate-800 bg-slate-950 px-4 py-10 sm:px-6 lg:px-8"
          aria-labelledby="home-intro-heading"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="home-intro-heading"
              className="text-2xl font-bold text-white sm:text-3xl"
            >
              Sarıyer ve Zekeriyaköy odaklı profesyonel temizlik
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {SITE_CONTACT.companyName}; ev, ofis, inşaat sonrası, koltuk ve cam temizliğinde
              ücretsiz keşif ile kapsamı netleştirir. Öncelik hattımız Sarıyer (Zekeriyaköy,
              Maslak, Tarabya, Bahçeköy, Uskumruköy); Avrupa Yakası talepleri rota ve kapasiteye
              göre planlanır. Online fiyat tahmindir — kesin teklif keşif sonrası yazılır.
            </p>
          </div>
        </section>

        <Suspense fallback={<SectionLoading height="h-96" />}>
          <Services initialServices={initialHomeServices} />
        </Suspense>

        <div className="bg-slate-900 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <WhyChooseZvt
              tone="dark"
              variant="full"
              contextLabel="Ana sayfa temizlik teklifi"
              sourcePrefix="home-why-zvt"
            />
            <RelatedSeoLinks
              tone="dark"
              heading="Öncelikli semtler"
              intro="Sarıyer hattı ve sık sorulanlar."
              groups={[
                {
                  title: 'Semtler',
                  links: [
                    { href: '/bolgeler/sariyer/zekeriyakoy', label: 'Zekeriyaköy' },
                    {
                      href: '/bolgeler/sariyer/zekeriyakoy-ev-temizligi',
                      label: 'Zekeriyaköy ev temizliği',
                    },
                    {
                      href: '/bolgeler/sariyer/maslak-ofis-temizligi',
                      label: 'Maslak ofis',
                    },
                    { href: '/bolgeler/sariyer', label: 'Sarıyer temizlik' },
                  ],
                },
                {
                  title: 'SSS',
                  links: [
                    { href: '/sss/fiyat', label: 'Fiyat SSS' },
                    { href: '/sss/bolge', label: 'Bölge SSS' },
                    { href: '/geo-sss', label: 'İlçe SSS' },
                    { href: '/harita-ve-yorumlar', label: 'Harita & yorumlar' },
                  ],
                },
                {
                  title: 'Teklif',
                  links: [
                    { href: '/randevu', label: 'Ücretsiz keşif' },
                    { href: '/fiyat-hesaplama', label: 'Fiyat hesapla' },
                    { href: '/hizmetler', label: 'Hizmetler' },
                  ],
                },
              ]}
            />

            <section className="mt-10" aria-labelledby="home-aeo-faq-heading">
              <h2 id="home-aeo-faq-heading" className="text-xl font-semibold text-white">
                Sık sorulanlar
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Kısa cevaplar — detay için{' '}
                <Link href="/sss" className="font-medium text-emerald-300 underline underline-offset-2">
                  SSS
                </Link>{' '}
                veya{' '}
                <Link
                  href="/geo-sss"
                  className="font-medium text-emerald-300 underline underline-offset-2"
                >
                  ilçe soru-cevap
                </Link>
                .
              </p>
              <dl className="mt-6 space-y-4">
                {HOME_AEO_FAQS.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-xl border border-slate-700/80 bg-slate-800/40 px-4 py-3"
                  >
                    <dt className="font-medium text-emerald-200">{item.q}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-slate-300">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        <DeferredHomeSections
          initialTestimonials={initialTestimonials}
          initialBlogPosts={initialBlogPosts}
        />
        <StickySeoCtaBar contextLabel="Ana sayfa" sourcePrefix="home-sticky" />
      </SiteLayout>
    </>
  );
}

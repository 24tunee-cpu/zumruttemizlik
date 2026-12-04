import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import SiteLayout from '../../site/layout';
import { prisma } from '@/lib/prisma';
import {
  DISTRICT_LANDINGS,
  SERVICE_LANDINGS,
  formatDistrictSide,
  getDistrictDeepDive,
  getDistrictBySlug,
  getDistrictOperationalSignals,
  findNeighborhoodLandingForDistrictNeighborhood,
  getNeighborhoodLandingsForDistrict,
  districtCoverageDisclaimer,
} from '@/config/programmatic-seo';
import { canonicalUrl, generateFAQSchema, serializeSchemaGraph } from '@/lib/seo';
import {
  getDistrictGeoFaqs,
  getDistrictGeoPassageLead,
} from '@/config/geo-district-faqs';
import { DistrictBreadcrumb } from '@/components/site/DistrictBreadcrumb';
import { DistrictHubLinks } from '@/components/site/DistrictHubLinks';
import { StickySeoCtaBar } from '@/components/site/StickySeoCtaBar';
import { ConversionSeoAside } from '@/components/site/ConversionSeoAside';
import { GeoCitabilityBlock } from '@/components/site/GeoCitabilityBlock';
import { SITE_CONTACT, toTelHref } from '@/config/site-contact';
import { formatGoogleTrustLine } from '@/config/trust-signals';
import { clampMetaDescription, clampMetaTitle } from '@/lib/meta-clamp';

type Props = {
  params: Promise<{ district: string }>;
};

/** ISR: 24 saat — bkz. src/lib/isr-config.ts */
export const revalidate = 86400;

export function generateStaticParams() {
  return DISTRICT_LANDINGS.map((district) => ({ district: district.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { district } = await params;
  const districtData = getDistrictBySlug(district);
  if (!districtData) return { title: 'Bölge Bulunamadı' };

  const isSariyerHub = districtData.slug === 'sariyer';
  const descBase =
    districtData.regionBlurb ||
    `${districtData.name} bölgesinde ofis temizliği, inşaat sonrası temizlik, koltuk yıkama ve daha fazlası için hızlı teklif alın.`;
  const description = clampMetaDescription(
    isSariyerHub
      ? `Sarıyer temizlik şirketi: villa, müstakil ev, taşınma ve inşaat sonrası. Zekeriyaköy–Maslak hattı. ${formatGoogleTrustLine()}. Ücretsiz keşif · fiyat hesapla.`
      : descBase
  );
  const pageTitle = clampMetaTitle(
    isSariyerHub
      ? 'Sarıyer Temizlik Şirketi | Ücretsiz Keşif'
      : `${districtData.name} Temizlik Hizmetleri | İstanbul`
  );

  return {
    title: { absolute: pageTitle },
    description,
    openGraph: {
      title: pageTitle,
      description,
      url: canonicalUrl(`/bolgeler/${districtData.slug}`),
      type: 'website',
      locale: 'tr_TR',
      siteName: SITE_CONTACT.companyName,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
    },
    alternates: {
      canonical: canonicalUrl(`/bolgeler/${districtData.slug}`),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

export default async function DistrictPage({ params }: Props) {
  const { district } = await params;
  const districtData = getDistrictBySlug(district);
  if (!districtData) notFound();
  const operationalSignals = getDistrictOperationalSignals(districtData);
  const districtDeepDive = getDistrictDeepDive(districtData);

  const isSariyerHub = districtData.slug === 'sariyer';
  const districtFaqs = getDistrictGeoFaqs(districtData.slug, districtData.name);
  const faqSchema = generateFAQSchema(
    districtFaqs.map((f) => ({ question: f.question, answer: f.answer }))
  );
  const passageLead = getDistrictGeoPassageLead(districtData.name, districtData.slug);
  const trustLine = formatGoogleTrustLine();
  const callHref = toTelHref(SITE_CONTACT.phoneE164);
  const waHref = `https://wa.me/${SITE_CONTACT.whatsappDigits}?text=${encodeURIComponent(
    `Merhaba, ${districtData.name} temizlik için ücretsiz keşif ve fiyat teklifi almak istiyorum.`
  )}`;
  const h1 = isSariyerHub
    ? 'Sarıyer Temizlik Şirketi — Villa, Ev & İnşaat Sonrası'
    : `${districtData.name} Temizlik Hizmetleri`;

  const publishedDistrictBlogs = await prisma.blogPost.findMany({
    where: {
      published: true,
      slug: { startsWith: `${districtData.slug}-` },
    },
    select: { slug: true },
    take: 8,
  });

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: canonicalUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Bölgeler', item: canonicalUrl('/bolgeler') },
      {
        '@type': 'ListItem',
        position: 3,
        name: districtData.name,
        item: canonicalUrl(`/bolgeler/${districtData.slug}`),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeSchemaGraph([breadcrumbSchema, faqSchema]),
        }}
      />
      <SiteLayout>
        <div className="min-h-screen bg-slate-900 pb-28 pt-28 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <DistrictBreadcrumb
              items={[
                { label: 'Ana Sayfa', href: '/' },
                { label: 'Bölgeler', href: '/bolgeler' },
                { label: districtData.name },
              ]}
            />

            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-bold sm:text-4xl">{h1}</h1>
              {formatDistrictSide(districtData) && (
                <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  {formatDistrictSide(districtData)}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-emerald-200/90">{trustLine}</p>
            <aside className="mt-4 max-w-3xl rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
              <p className="text-sm font-medium text-emerald-200">Özet</p>
              <p className="mt-2 text-sm text-emerald-50">{passageLead}</p>
            </aside>
            <p className="mt-4 max-w-3xl text-slate-300">
              {districtData.regionBlurb ? (
                <>
                  {districtData.regionBlurb}{' '}
                  <span className="text-slate-400">
                    ({districtData.populationNote})
                  </span>
                </>
              ) : (
                <>
                  {districtData.name} için {districtData.populationNote} odağında hizmet planlarız.
                </>
              )}{' '}
              Aşağıdaki hizmet sayfalarından teklif alabilirsiniz.
            </p>
            <p className="mt-3 max-w-3xl text-sm text-slate-400">
              {districtCoverageDisclaimer(districtData)}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={callHref}
                data-source={`district-${districtData.slug}-phone`}
                className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-600"
              >
                Ara: {SITE_CONTACT.phoneDisplay}
              </a>
              <a
                href={waHref}
                data-source={`district-${districtData.slug}-whatsapp`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-emerald-400/50 px-4 py-2 text-sm font-medium text-emerald-100 hover:bg-emerald-500/20"
              >
                WhatsApp
              </a>
              <Link
                href="/randevu"
                data-source={`district-${districtData.slug}-randevu`}
                className="rounded-lg border border-emerald-400/50 px-4 py-2 text-sm font-medium text-emerald-100 hover:bg-emerald-500/20"
              >
                Ücretsiz keşif
              </Link>
              <Link
                href={`/fiyat-hesaplama?district=${districtData.slug}`}
                data-source={`district-${districtData.slug}-fiyat`}
                className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 hover:border-emerald-500/40"
              >
                Fiyat hesapla
              </Link>
            </div>

            {isSariyerHub ? (
              <div className="mt-5 flex flex-wrap gap-2 text-sm">
                <Link
                  href="/hizmetler/ev-temizligi"
                  className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                >
                  Ev temizliği hizmeti
                </Link>
                <span className="text-slate-600">·</span>
                <Link
                  href="/bolgeler/sariyer/zekeriyakoy"
                  className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                >
                  Zekeriyaköy
                </Link>
                <span className="text-slate-600">·</span>
                <Link
                  href="/bolgeler/sariyer/zekeriyakoy-ev-temizligi"
                  className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                >
                  Zekeriyaköy ev temizliği
                </Link>
                <span className="text-slate-600">·</span>
                <Link
                  href="/bolgeler/sariyer/maslak"
                  className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                >
                  Maslak temizlik şirketi
                </Link>
                <span className="text-slate-600">·</span>
                <Link
                  href="/bolgeler/sariyer/maslak-ofis-temizligi"
                  className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                >
                  Maslak ofis
                </Link>
                <span className="text-slate-600">·</span>
                <Link
                  href="/hizmetler/insaat-sonrasi-temizlik"
                  className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                >
                  İnşaat sonrası
                </Link>
                <span className="text-slate-600">·</span>
                <Link
                  href="/hizmetler/ofis-temizligi"
                  className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                >
                  Ofis temizliği
                </Link>
                <span className="text-slate-600">·</span>
                <Link
                  href="/bolgeler/sariyer/cam-temizligi"
                  className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                >
                  Sarıyer cam temizliği
                </Link>
                <span className="text-slate-600">·</span>
                <Link
                  href="/harita-ve-yorumlar"
                  className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                >
                  Harita & yorumlar
                </Link>
              </div>
            ) : null}

            <GeoCitabilityBlock
              districtName={districtData.name}
              tone="dark"
              showSoftNeighborhoods={isSariyerHub}
              showPriceEstimates
              showServiceTable
            />

            <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
              <p className="text-sm font-medium text-emerald-100">Yakın bölgeler</p>
              <p className="mt-1 text-xs text-emerald-100/80">
                Komşu ilçelerde de aynı hizmet kalitesiyle çalışıyoruz; ilgili bölge sayfasına geçebilirsiniz.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {DISTRICT_LANDINGS.filter((d) => d.slug !== districtData.slug)
                  .slice(0, 8)
                  .map((d) => (
                    <Link
                      key={d.slug}
                      href={`/bolgeler/${d.slug}`}
                      className="rounded-full border border-emerald-400/40 bg-slate-900/40 px-3 py-1 text-xs font-medium text-emerald-100 transition-colors hover:bg-emerald-500/20"
                    >
                      {d.name}
                    </Link>
                  ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-700 bg-slate-800/40 p-4">
              <p className="text-sm font-medium text-white">Hizmet verdiğimiz mahalle ve semtler</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {districtData.neighborhoods.map((n) => {
                  const landing = findNeighborhoodLandingForDistrictNeighborhood(districtData.slug, n);
                  if (landing) {
                    return (
                      <Link
                        key={n}
                        href={`/bolgeler/${landing.districtSlug}/${landing.slug}`}
                        className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/20"
                      >
                        {n}
                      </Link>
                    );
                  }
                  return (
                    <span
                      key={n}
                      className="rounded-full border border-slate-600 bg-slate-800/60 px-3 py-1 text-xs text-slate-200"
                    >
                      {n}
                    </span>
                  );
                })}
              </div>
            </div>

            {getNeighborhoodLandingsForDistrict(districtData.slug).length > 0 && (
              <section className="mt-8 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
                <h2 className="text-xl font-semibold text-emerald-200">Semt rehber sayfaları</h2>
                <p className="mt-2 text-sm text-emerald-100/80">
                  {districtData.name} içinde öncelikli semtler için detaylı hizmet rehberleri.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {getNeighborhoodLandingsForDistrict(districtData.slug).map((n) => (
                    <Link
                      key={n.slug}
                      href={`/bolgeler/${n.districtSlug}/${n.slug}`}
                      className="rounded-lg border border-emerald-400/40 bg-slate-900/40 px-4 py-2 text-sm font-medium text-emerald-100 transition-colors hover:bg-emerald-500/20"
                    >
                      {n.name} temizlik
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-8 rounded-xl border border-amber-500/30 bg-amber-500/10 p-5">
              <h2 className="text-xl font-semibold text-amber-100">
                {districtData.name} temizlik fiyatı nasıl hesaplanır?
              </h2>
              <p className="mt-2 text-sm text-amber-50/90">
                {districtData.name} için fiyat; metrekare, oda/ıslak hacim, kirlilik ve erişime göre değişir.
                Aşağıdaki araç tahmini aralık verir — kesin fiyat ücretsiz keşif sonrası netleşir. Liste
                referansı için genel fiyat sayfamızı da kullanabilirsiniz.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/fiyat-hesaplama?district=${districtData.slug}`}
                  className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-400"
                >
                  {districtData.name} fiyat hesapla
                </Link>
                <Link
                  href="/fiyatlar"
                  className="rounded-lg border border-amber-400/40 px-4 py-2 text-sm font-medium text-amber-100 hover:bg-amber-500/20"
                >
                  2026 fiyat listesi
                </Link>
                <Link
                  href="/randevu"
                  className="rounded-lg border border-amber-400/40 px-4 py-2 text-sm font-medium text-amber-100 hover:bg-amber-500/20"
                >
                  Ücretsiz keşif
                </Link>
              </div>
            </section>

            <section className="mt-8 rounded-xl border border-slate-700 bg-slate-800/40 p-5">
              <h2 className="text-xl font-semibold text-white">Bölgeye özel notlar</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
                {operationalSignals.map((signal) => (
                  <li key={signal}>{signal}</li>
                ))}
              </ul>
            </section>

            {districtDeepDive.length > 0 && (
              <section className="mt-8 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
                <h2 className="text-xl font-semibold text-emerald-200">
                  {districtData.name} için çalışma yaklaşımımız
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-6 text-emerald-100/90">
                  {districtDeepDive.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICE_LANDINGS.map((service) => (
                <Link
                  key={service.slug}
                  href={`/bolgeler/${districtData.slug}/${service.slug}`}
                  className="rounded-xl border border-slate-700 bg-slate-800/50 p-4 transition-colors hover:border-emerald-500/50 hover:bg-slate-800"
                >
                  <p className="font-medium">{service.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{service.shortPitch}</p>
                </Link>
              ))}
            </section>

            <DistrictHubLinks
              districtSlug={districtData.slug}
              districtName={districtData.name}
              blogSlugs={publishedDistrictBlogs.map((b) => b.slug)}
            />

            <section className="mt-8 rounded-xl border border-slate-700 bg-slate-800/40 p-5">
              <h2 className="text-xl font-semibold text-white">Sık sorulan sorular — {districtData.name}</h2>
              <div className="mt-4 space-y-4">
                {districtFaqs.map((f) => (
                  <div key={f.question}>
                    <h3 className="text-base font-medium text-emerald-300">{f.question}</h3>
                    <p className="mt-1 text-sm text-slate-300">{f.answer}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Link href="/geo-sss" className="text-sm text-emerald-400 hover:underline">
                  {districtData.name} ilçe soru-cevap →
                </Link>
              </div>
            </section>

            <section className="mt-8 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
              <h2 className="text-lg font-semibold text-emerald-200">Google Harita & Yorumlar</h2>
              <p className="mt-2 text-sm text-emerald-100/80">
                {SITE_CONTACT.addressLocality} ve İstanbul genelindeki konumumuzu haritada görün, yorumlarınızı okuyun.
              </p>
              <div className="mt-4">
                <Link
                  href="/harita-ve-yorumlar"
                  className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-600 transition-colors"
                >
                  Haritayı Aç
                </Link>
              </div>
            </section>
          </div>

          <ConversionSeoAside
            contextLabel={`${districtData.name} temizlik teklifi`}
            sourcePrefix={`district-${districtData.slug}-aside`}
            tone="dark"
            showRegionChips
          />
          <StickySeoCtaBar
            contextLabel={`${districtData.name} temizlik`}
            sourcePrefix="district-sticky-cta"
          />
        </div>
      </SiteLayout>
    </>
  );
}

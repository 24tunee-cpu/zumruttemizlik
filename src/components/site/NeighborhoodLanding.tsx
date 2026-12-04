import Link from 'next/link';
import SiteLayout from '@/app/site/layout';
import {
  type NeighborhoodLanding as NeighborhoodLandingData,
  getServiceBySlug,
} from '@/config/programmatic-seo';
import RelatedSeoLinks from '@/components/site/RelatedSeoLinks';
import { StickySeoCtaBar } from '@/components/site/StickySeoCtaBar';
import { WhyChooseZvt } from '@/components/site/WhyChooseZvt';
import { GeoCitabilityBlock } from '@/components/site/GeoCitabilityBlock';
import { buildNeighborhoodSeoLinks } from '@/lib/internal-seo-links';
import { buildCalculatorHref } from '@/lib/intent-analytics';
import { SITE_CONTACT, toTelHref } from '@/config/site-contact';
import { canonicalUrl, getSiteUrl } from '@/lib/seo';
import { getPublicMapsUrl, withGmbUtm } from '@/lib/gbp-links';
import { formatGoogleTrustLine } from '@/config/trust-signals';
import { NEIGHBORHOOD_CTR_H1 } from '@/lib/gsc-ctr-overrides';

export default function NeighborhoodLanding({ data }: { data: NeighborhoodLandingData }) {
  const canonical = canonicalUrl(`/bolgeler/${data.districtSlug}/${data.slug}`);
  const siteRoot = getSiteUrl();
  const callHref = toTelHref(SITE_CONTACT.phoneE164);
  const mapsHref = withGmbUtm(getPublicMapsUrl(), `neighborhood-${data.slug}`, {
    content: data.districtSlug,
  });
  const intentSlug = data.calculatorIntentSlug ?? 'tasinma-temizligi';
  const pageHeading =
    NEIGHBORHOOD_CTR_H1[data.slug] ??
    (/temizlik/i.test(data.name) ? data.name : `${data.name} Temizlik`);

  const featuredServices = data.featuredServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => !!s);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    additionalType: 'https://schema.org/CleaningService',
    name: pageHeading,
    serviceType: 'Temizlik Hizmeti',
    areaServed: [data.name, data.districtName, 'İstanbul'],
    provider: {
      '@id': `${siteRoot}/#business`,
    },
    url: canonical,
    description: data.metaDescription,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: canonicalUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Bölgeler', item: canonicalUrl('/bolgeler') },
      {
        '@type': 'ListItem',
        position: 3,
        name: data.districtName,
        item: canonicalUrl(`/bolgeler/${data.districtSlug}`),
      },
      { '@type': 'ListItem', position: 4, name: data.name, item: canonical },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <SiteLayout>
        <div className="min-h-screen bg-slate-900 pb-16 pt-28 text-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-bold sm:text-4xl">{pageHeading}</h1>
              <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                {data.districtName} · Avrupa Yakası
              </span>
            </div>
            <p className="mt-4 text-slate-300">{data.intro}</p>
            <p className="mt-3 text-sm text-slate-400">
              {formatGoogleTrustLine()} ·{' '}
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 underline-offset-2 hover:underline"
              >
                Google Harita
              </a>{' '}
              · ücretsiz keşif
            </p>

            <section className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
              <h2 className="text-lg font-semibold text-emerald-200">Öne çıkan hizmetler</h2>
              <ul className="mt-3 grid gap-2 text-sm text-emerald-100/90 sm:grid-cols-2">
                {data.highlights.map((h) => (
                  <li key={h}>✅ {h}</li>
                ))}
              </ul>
            </section>

            <GeoCitabilityBlock
              districtName={data.name}
              tone="dark"
              showSoftNeighborhoods={data.districtSlug === 'sariyer'}
              showPriceEstimates
              showServiceTable
              title={`${data.name}: kısa bilgiler`}
            />

            <div className="mt-8 space-y-4 text-slate-300">
              {data.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={callHref}
                data-source={`neighborhood-${data.slug}-phone`}
                className="rounded-lg bg-emerald-500 px-5 py-2.5 font-medium text-white transition-colors hover:bg-emerald-600"
              >
                Ara: {SITE_CONTACT.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${SITE_CONTACT.whatsappDigits}?text=${encodeURIComponent(
                  `Merhaba, ${data.name} temizlik için teklif almak istiyorum.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                data-source={`neighborhood-${data.slug}-wa`}
                className="rounded-lg border border-emerald-500/40 px-5 py-2.5 font-medium text-emerald-200 transition-colors hover:bg-emerald-500/10"
              >
                WhatsApp teklif
              </a>
              <Link
                href={buildCalculatorHref({ intent: intentSlug, district: data.districtSlug })}
                className="rounded-lg border border-slate-600 px-5 py-2.5 font-medium text-slate-200 transition-colors hover:border-emerald-500/40"
              >
                Anında Fiyat Hesapla
              </Link>
              <Link
                href="/randevu"
                className="rounded-lg border border-slate-600 px-5 py-2.5 font-medium text-slate-200 transition-colors hover:border-emerald-500/40"
              >
                Ücretsiz keşif
              </Link>
            </div>

            {featuredServices.length > 0 && (
              <section className="mt-10 rounded-2xl border border-slate-700 bg-slate-800/40 p-6">
                <h2 className="text-xl font-semibold">{data.name}’de sunduğumuz hizmetler</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {featuredServices.map((s) => {
                    const href =
                      data.slug === 'maslak' && s.slug === 'ofis-temizligi'
                        ? '/bolgeler/sariyer/maslak-ofis-temizligi'
                        : `/bolgeler/${data.districtSlug}/${s.slug}`;
                    const label =
                      data.slug === 'maslak' && s.slug === 'ofis-temizligi'
                        ? 'Maslak Ofis Temizliği'
                        : `${data.districtName} ${s.name}`;
                    return (
                      <Link
                        key={s.slug}
                        href={href}
                        className="rounded-lg border border-slate-700 bg-slate-800/50 p-4 transition-colors hover:border-emerald-500/40 hover:bg-slate-800"
                      >
                        <p className="font-medium text-white">{label}</p>
                        <p className="mt-1 line-clamp-2 text-sm text-slate-400">{s.shortPitch}</p>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            <section className="mt-8 rounded-2xl border border-slate-700 bg-slate-800/40 p-6">
              <h2 className="text-xl font-semibold">Sık Sorulan Sorular</h2>
              <div className="mt-4 space-y-4">
                {data.faq.map((faq) => (
                  <div key={faq.q}>
                    <h3 className="font-medium text-white">{faq.q}</h3>
                    <p className="mt-1 text-sm text-slate-300">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <WhyChooseZvt
              tone="dark"
              contextLabel={`${data.name} temizlik`}
              sourcePrefix="neighborhood-why-zvt"
            />

            {(() => {
              const seo = buildNeighborhoodSeoLinks(data.districtSlug, data.slug);
              return (
                <RelatedSeoLinks
                  tone="dark"
                  heading={`${data.name} için ilgili sayfalar`}
                  intro="Bölge, hizmet ve çözüm sayfaları."
                  groups={[
                    { title: 'Hizmet × bölge', links: seo.services },
                    { title: 'Yakın semtler', links: seo.siblings },
                    { title: 'Rehberler', links: seo.hubs },
                    { title: 'Hemen başla', links: seo.cta },
                  ]}
                />
              );
            })()}

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href={`/cozumler/${intentSlug}/${data.districtSlug}`}
                className="rounded-lg border border-emerald-500/30 px-5 py-2.5 font-medium text-emerald-200 transition-colors hover:bg-emerald-500/10"
              >
                İlgili Çözüm Rehberi
              </Link>
              <Link
                href="/randevu"
                className="rounded-lg bg-emerald-500 px-5 py-2.5 font-medium text-white transition-colors hover:bg-emerald-600"
              >
                Ücretsiz Keşif / Randevu
              </Link>
              <Link
                href={`/bolgeler/${data.districtSlug}`}
                className="rounded-lg border border-slate-600 px-5 py-2.5 font-medium text-slate-200 transition-colors hover:bg-slate-800"
              >
                {data.districtName} Bölge Sayfası
              </Link>
              <Link
                href="/harita-ve-yorumlar"
                className="rounded-lg border border-emerald-500/30 px-5 py-2.5 font-medium text-emerald-200 transition-colors hover:border-emerald-500/60 hover:bg-emerald-500/10"
              >
                Harita & Yorumlar
              </Link>
            </div>
          </div>
          <StickySeoCtaBar
            contextLabel={`${data.name} temizlik`}
            sourcePrefix="neighborhood-sticky"
          />
        </div>
      </SiteLayout>
    </>
  );
}

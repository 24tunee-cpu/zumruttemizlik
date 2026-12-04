/**
 * @fileoverview Service Detail Page (Dynamic Route)
 * @description Dinamik hizmet detay sayfası.
 * Prisma'dan veri çeken, SEO optimizasyonlu server component.
 *
 * @architecture
 * - Server Component (Server-Side Rendering)
 * - Dynamic Route Segment [slug]
 * - Prisma ORM database access
 * - JSON-LD structured data (Service schema)
 * - ISR/SSG compatible
 *
 * @admin-sync
 * Hizmet içerikleri admin paneldeki /admin/hizmetler sayfasından yönetilir.
 * Slug bazlı dinamik routing.
 */

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import SiteLayout from '../../site/layout';
import { Sparkles, Check, ArrowRight, Phone, Clock, Shield } from 'lucide-react';
import Link from 'next/link';
import { DISTRICT_LANDINGS, getServiceBySlug } from '@/config/programmatic-seo';
import { SITE_CONTACT, toTelHref } from '@/config/site-contact';
import RelatedSeoLinks from '@/components/site/RelatedSeoLinks';
import { StickySeoCtaBar } from '@/components/site/StickySeoCtaBar';
import { WhyChooseZvt } from '@/components/site/WhyChooseZvt';
import { GeoCitabilityBlock } from '@/components/site/GeoCitabilityBlock';
import {
  GeoExtractAnswer,
  buildServiceExtractAnswer,
} from '@/components/site/GeoExtractAnswer';
import { buildServicePageSeoLinks } from '@/lib/internal-seo-links';
import { SERVICE_CTR_META, SERVICE_HERO_OVERRIDES } from '@/lib/gsc-ctr-overrides';
import {
  canonicalUrl,
  generateBreadcrumbSchema,
  generateFAQSchema,
  getSiteUrl,
  serializeSchemaGraph,
} from '@/lib/seo';
import { keywordsForPage } from '@/lib/seo-keywords';
import { serviceFaqFromFeatures, serviceKeywordsFromTitleAndSlug } from '@/lib/service-seo-targets';
import { clampMetaDescription, clampMetaTitle, stripMetaEmoji } from '@/lib/meta-clamp';
import { formatGoogleTrustLine } from '@/config/trust-signals';
import { isStockImageUrl, pickServiceImage } from '@/lib/service-images';
import { getCanonicalServiceCopy } from '@/lib/service-canonical-copy';
import { sanitizeRichHtml } from '@/lib/sanitize-html';

// ============================================
// TYPES
// ============================================

/** Page props for dynamic route */
interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Service data with Prisma fields */
interface ServiceData {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  description: string | null;
  metaDesc: string | null;
  metaTitle: string | null;
  image: string | null;
  features: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

type ServiceContentPack = {
  idealFor: string[];
  process: string[];
  equipment: string[];
  standards: string[];
};

const DEFAULT_CONTENT_PACK: ServiceContentPack = {
  idealFor: [
    'Taşınma, tadilat veya sezonluk genel toparlama sonrası detaylı temizlik ihtiyacında',
    'Düzenli bakım planı kurmak isteyen ev ve iş yeri kullanıcılarında',
    'Hijyen standardını yükseltmek ve kontrol listesi ile ilerlemek gereken senaryolarda',
  ],
  process: [
    'Talep ve alan bilgisi alınır, kapsam netleştirilir.',
    'Yüzey türüne uygun ürün ve ekipman planı yapılır.',
    'Uygulama sonrası kalite kontrol adımıyla teslim tamamlanır.',
  ],
  equipment: ['HEPA filtreli profesyonel süpürge', 'Mikrofiber yüzey setleri', 'Buhar ve ekstraksiyon ekipmanı'],
  standards: [
    'Alan bazlı kontrol listesi ile adım adım uygulama',
    'Yüzeye uygun ürün seçimi ve güvenli dozaj',
    'Uygulama sonrası eksik kontrolü ve hızlı geri bildirim',
  ],
};

const SERVICE_CONTENT_PACKS: Record<string, ServiceContentPack> = {
  'ev-temizligi': {
    idealFor: [
      'Zekeriyaköy–Sarıyer hattında villa, müstakil veya site dairesi düzenli bakımında',
      'Taşınma öncesi/sonrası, misafir öncesi veya mevsim geçişi genel temizlikte',
      'Mutfak–banyo odaklı hijyen ve seçilen yaşam alanlarında detay isteyen hanelerde',
      'Tek seferlik derin temizlik veya haftalık/aylık paket planı kurmak isteyenlerde',
    ],
    process: [
      'Keşif veya brieften öncelik alanları (mutfak, banyo, yaşam alanı) belirlenir.',
      'Toz alma, yüzey, ıslak hacim ve zemin uygulaması sıralı yürütülür.',
      'İsteğe bağlı cam veya koltuk/halı ayrı hizmet olarak planlanabilir.',
      'Nihai kontrol ve kullanıcı notları ile süreç kapatılır; kesin bedel keşif sonrası yazılır.',
    ],
    equipment: ['Mikrofiber toz alma seti', 'Yüzey uyumlu pH dengeli ürünler', 'Derz ve köşe detay ekipmanları'],
    standards: [
      'Temas yoğun yüzeyler için artırılmış hijyen protokolü',
      'Kullanıcı hassasiyetine göre ürün seçimi (çocuk/evcil hayvan vb.)',
      'Tekrarlı randevuda aynı kaliteyi koruyan kontrol şablonu',
      'Online hesaplayıcı tahmini; kesin fiyat keşif sonrası',
    ],
  },
  'ofis-temizligi': {
    idealFor: [
      'Plaza katı, açık ofis veya butik iş yerinde mesaiyi bozmadan hijyen isteyen ekiplerde',
      'Toplantı odası, mutfakette, tuvalet ve ortak alan checklist’i gereken kurumsal yapılarda',
      'Maslak–Sarıyer hattında mesai dışı / hafta sonu slot arayan plaza yönetiminde',
      'Taşınma, tadilat sonrası ofis teslimi veya periyodik sözleşmeli paket ihtiyacında',
    ],
    process: [
      'Keşif: m², kat planı, erişim kartı/güvenlik ve tercih edilen vardiya not edilir.',
      'Kapsam checklist’i yazılır (masa çevresi, ortak alan, ıslak hacim, mutfakette).',
      'Mesai dışı veya hafta sonu uygulamada sessiz ekipman ve alan önceliği uygulanır.',
      'Periyodik işlerde sabit gün/ekip; tek seferlik derin temizlikte ayrı teslim kontrolü yapılır.',
    ],
    equipment: [
      'Sessiz çalışma modlu profesyonel ekipman',
      'Kurumsal yüzey ve cam bakım setleri',
      'Alan bazlı kontrol checklist’i',
    ],
    standards: [
      'Mesai dışı plan ile iş sürekliliği',
      'Temas noktalarında düzenli hijyen',
      'Yazılı kapsam; kesin bedel keşif sonrası',
      'Ofis camı ayrı kalem olabilir — cam hizmeti ile paketlenebilir',
    ],
  },
  'insaat-sonrasi-temizlik': {
    idealFor: [
      'Yeni teslim / sıfır daire veya kentsel dönüşüm sonrası ince inşaat tozu olduğunda',
      'Mutfak–banyo tadilatı veya boya sonrası oturmaya hazır fine-clean gerektiğinde',
      'Villa veya geniş metrekarede cam, derz, dolap içi ve zemin teslim standardı istendiğinde',
      'Müteahhit rough clean sonrası kullanıcı teslimi öncesi son kontrol gerektiğinde',
    ],
    process: [
      'Keşif: kirlilik seviyesi, cam metrajı, zemin koruma sökümü ve erişim not edilir; yazılı kapsam paylaşılır.',
      'Kaba kalıntı / streç–karton ayrıştırması ve alan güvenlik kontrolü yapılır.',
      'İnce toz, yüzey, ıslak hacim, cam ve zemin katmanlı temizlikle tamamlanır.',
      'Teslim checklisti ile eksikler kapatılır; gerekirse aynı gün düzeltme planlanır.',
    ],
    equipment: [
      'Yüksek emişli ince toz ekipmanı',
      'Yüzeye uygun inşaat sonrası ürün seti',
      'Cam, derz ve köşe detay ekipmanları',
    ],
    standards: [
      'Yüzey türüne göre hasarsız uygulama',
      'Katmanlı sıra ile toz geri dönüşünü azaltma',
      'Teslim checklisti ve net kapanış',
      'Kesin bedel keşif sonrası; online araç yalnızca tahmini aralık verir',
    ],
  },
  'koltuk-yikama': {
    idealFor: [
      'Leke, koku veya yoğun kullanım sonrası kanepe ve koltuk yenilemesinde',
      'Çocuk/evcil hayvanlı evlerde düzenli döşeme bakımında',
      'Ofis bekleme alanlarında profesyonel görünüm gerektiğinde',
      'Yerinde yıkama ile mobilyayı taşımak istemeyen ev ve iş yerlerinde',
    ],
    process: [
      'Keşif: kumaş/deri tipi, leke profili ve kuruma alanı not edilir.',
      'Ön işlem, ekstraksiyon yıkama ve kontrollü kurutma uygulanır.',
      'Son kontrol ile koku ve leke durumu değerlendirilir; beklenti önceden paylaşılır.',
      'Halı veya ev genel temizliği ayrı talep edilirse aynı randevu planına eklenebilir.',
    ],
    equipment: ['Ekstraksiyon yıkama makinesi', 'Kumaş tipine uygun ürünler', 'Hızlı kurutma ekipmanı'],
    standards: [
      'Kumaş güvenliği öncelikli ürün seçimi',
      'Leke tipine göre ön işlem; abartılı garanti iddiası yok',
      'Kullanım öncesi kuruluk kontrolü',
      'Kesin bedel keşif sonrası; fiyat rehberi yalnızca tahmini',
    ],
  },
  'hali-temizligi': {
    idealFor: [
      'Salon ve oda halılarında derin kir ve toz birikiminde',
      'Taşınma veya mevsim geçişi sonrası genel yenilemede',
      'Alerjen ve koku kontrolü istenen hanelerde',
      'Yerinde yıkama ile halıyı taşımak istemeyen daire ve villalarda',
    ],
    process: [
      'Keşif: halı tipi, metraj, leke/koku ve kuruma alanı değerlendirilir.',
      'Kuru toz alma + yüzeye uygun ıslak yıkama/kurutma sırası uygulanır.',
      'Teslim öncesi görünüm ve koku kontrolü yapılır.',
      'Koltuk veya genel ev temizliği istenirse ayrı checklist ile planlanır.',
    ],
    equipment: ['Profesyonel halı yıkama ünitesi', 'Lif dostu deterjanlar', 'Hızlı kurutma desteği'],
    standards: [
      'Lif ve renk koruma önceliği',
      'Derin toz ve alerjen azaltma hedefi',
      'Kuruluk sonrası teslim',
      'Kesin bedel keşif sonrası; online araç tahmini aralık verir',
    ],
  },
  'cam-temizligi': {
    idealFor: [
      'Villa ve sitelerde geniş cam / kış bahçesi cam yüzeylerinde',
      'Ofis ve plaza katında iç/dış cam veya vitrin parlaklığı istendiğinde',
      'Yağmur izi ve şehir kirliliği sonrası görünürlük kaybında',
      'Teslim veya periyodik bakımda lekesiz cam bitişi gerektiğinde',
    ],
    process: [
      'Keşif: cam metrajı, iç/dış ayrımı, erişim ve güvenlik not edilir.',
      'İç cam, dış cam, çerçeve ve pervaz sırayla temizlenir.',
      'Leke/iz kontrolü yapılır; yüksek erişim güvenli aparatlarla planlanır.',
      'Bina cephesi (taş/kompozit vb.) ayrıysa dış cephe hizmeti önerilir.',
    ],
    equipment: ['Profesyonel silecek seti', 'Uzatma/erişim aparatları', 'İz bırakmayan cam ürünleri'],
    standards: [
      'Güvenli erişim önceliği',
      'Çerçeve ve conta detayı',
      'İz bırakmayan bitiş',
      'Cam ≠ dış cephe: malzeme farklıysa ayrı teklif',
    ],
  },
  'dis-cephe-temizligi': {
    idealFor: [
      'Villa, site ve işyeri dış yüzeylerinde kir, yosun veya şehir kirliliği birikiminde',
      'Plaza / iş merkezi dış görünüm yenilemesi veya teslim öncesi cephe temizliğinde',
      'Cam + cephe kombine bakım gerektiğinde (ayrı checklist’lerle)',
      'Güvenli erişim ve çevre koruması zorunlu olan yüksek yüzeylerde',
    ],
    process: [
      'Keşif: cephe malzemesi, yükseklik, erişim yöntemi ve komşu/çevre riski belirlenir.',
      'Uygun basınç ve ürün ile yüzey temizliği yapılır; cam paneller ayrı sıraya alınabilir.',
      'Çevre ve yaya koruması uygulanır; son görünüm kontrolü tamamlanır.',
    ],
    equipment: ['Yüzeye uygun basınçlı yıkama', 'Cephe dostu kimyasallar', 'Güvenli erişim ekipmanı'],
    standards: [
      'Malzeme uyumlu uygulama',
      'Çevre ve komşu koruması',
      'Güvenlik protokolü',
      'Kesin bedel keşif sonrası; online araç tahmini aralık verir',
    ],
  },
};

function toAbsoluteUrl(pathOrUrl: string | null | undefined): string | undefined {
  if (!pathOrUrl?.trim()) return undefined;
  const input = pathOrUrl.trim();
  if (/^https?:\/\//i.test(input)) return input;
  const base = getSiteUrl();
  return `${base}${input.startsWith('/') ? input : `/${input}`}`;
}

function normalizeMetaTitle(input: string): string {
  return stripMetaEmoji(input)
    .replace(/(\s*\|\s*G[uü]nen Temizlik\s*)+$/iu, '')
    .replace(/(\s*\|\s*G[uü]nen\s*)+$/iu, '')
    .replace(/(\s*\|\s*Zümrüt Vadi Temizlik\s*)+$/iu, '')
    .trim();
}

// ============================================
// METADATA GENERATION
// ============================================

/**
 * Generate dynamic metadata for service detail page
 * @param params Route parameters with slug
 * @returns SEO metadata
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const service = await prisma.service.findUnique({
      where: { slug },
    });

    if (!service || !service.isActive) {
      return {
        title: 'Hizmet Bulunamadı',
        description: 'Aradığınız hizmet bulunamadı.'
      };
    }

    const ctr = SERVICE_CTR_META[service.slug];
    const rawTitle = normalizeMetaTitle(
      ctr?.title || service.metaTitle?.trim() || `${service.title} İstanbul`
    );
    const title = clampMetaTitle(rawTitle);
    const description = clampMetaDescription(
      ctr?.description || service.metaDesc || service.shortDesc
    );
    const canonical = canonicalUrl(`/hizmetler/${service.slug}`);
    const pickedImage = pickServiceImage(service.slug, service.image);
    const imageUrl = toAbsoluteUrl(pickedImage) ?? canonicalUrl('/logo.png');
    const derivedKeywords = serviceKeywordsFromTitleAndSlug(`${service.title} ${service.slug}`);

    return {
      title: { absolute: title },
      description,
      keywords: keywordsForPage('hizmetler', [...derivedKeywords, ...service.features]),
      alternates: {
        canonical,
      },
      openGraph: {
        title,
        description,
        type: 'website',
        url: canonical,
        locale: 'tr_TR',
        siteName: 'Zümrüt Vadi Temizlik',
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
            alt: service.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [imageUrl],
      },
      robots: {
        index: true,
        follow: true,
      },
    };
  } catch (error) {
    return {
      title: 'Temizlik Hizmet Detayı | İstanbul',
      description: 'İstanbul genelinde profesyonel temizlik hizmet detayları ve teklif bilgileri.',
    };
  }
}

// ============================================
// JSON-LD STRUCTURED DATA HELPER
// ============================================

/**
 * Generate JSON-LD structured data for Service schema
 * @param service Service data from Prisma
 * @returns JSON-LD object
 */
function generateServiceSchema(
  service: ServiceData,
  copy?: { description?: string | null; shortDesc?: string }
) {
  const image = toAbsoluteUrl(pickServiceImage(service.slug, service.image));
  const url = canonicalUrl(`/hizmetler/${service.slug}`);
  const description = copy?.description || copy?.shortDesc || service.description || service.shortDesc;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    "name": service.title,
    "url": url,
    "serviceType": service.title,
    "provider": {
      "@id": `${getSiteUrl()}/#business`,
    },
    "areaServed": [
      { "@type": "City", "name": "Sarıyer" },
      { "@type": "City", "name": "Zekeriyaköy" },
      { "@type": "City", "name": "Maslak" },
      { "@type": "City", "name": "Tarabya" },
      { "@type": "AdministrativeArea", "name": "İstanbul Avrupa Yakası" },
    ],
    "description": description,
    "image": image || canonicalUrl('/logo.png'),
  };
}

// ============================================
// MAIN PAGE COMPONENT
// ============================================

/**
 * Service Detail Page Component
 * Dinamik hizmet detay sayfası.
 * 
 * @param params Route parameters
 * @returns Service detail page
 * @throws notFound() if service not found or inactive
 */
export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;

  // Fetch service data from database
  const service = await prisma.service.findUnique({
    where: { slug },
  });

  // Handle not found or inactive service
  if (!service || !service.isActive) {
    notFound();
  }

  const contentPack = SERVICE_CONTENT_PACKS[service.slug] ?? DEFAULT_CONTENT_PACK;
  const displayImage = pickServiceImage(service.slug, service.image);
  const usingStockImage = isStockImageUrl(displayImage);
  const serviceMeta = getServiceBySlug(service.slug);
  const heroCopy = SERVICE_HERO_OVERRIDES[service.slug];
  const canonicalCopy = getCanonicalServiceCopy(service.slug);
  const displayShortDesc = heroCopy?.intro ?? canonicalCopy?.shortDesc ?? service.shortDesc;
  const displayDescription = canonicalCopy?.description ?? service.description;
  const displayFeatures =
    canonicalCopy?.features?.length ? canonicalCopy.features : service.features;
  // Generate structured data (kanonik gövde ile)
  const serviceSchema = generateServiceSchema(service as ServiceData, {
    description: displayDescription,
    shortDesc: displayShortDesc,
  });
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Hizmetler', url: '/hizmetler' },
    { name: service.title, url: `/hizmetler/${service.slug}` },
  ]);
  const serviceFaq = (() => {
    const fromLanding =
      serviceMeta?.faq.map((item) => ({ question: item.q, answer: item.a })) ?? [];
    const fromFeatures = serviceFaqFromFeatures(displayFeatures || []);
    const seen = new Set<string>();
    const merged: Array<{ question: string; answer: string }> = [];
    for (const item of [...fromLanding, ...fromFeatures]) {
      const key = item.question.trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
      if (merged.length >= 5) break;
    }
    return merged;
  })();
  const relatedBlogs = serviceMeta
    ? await prisma.blogPost.findMany({
        where: {
          published: true,
          OR: [
            { tags: { hasSome: serviceMeta.blogTagHints } },
            { title: { contains: service.title, mode: 'insensitive' } },
            { excerpt: { contains: service.title, mode: 'insensitive' } },
          ],
        },
        orderBy: [{ updatedAt: 'desc' }, { views: 'desc' }],
        take: 4,
        select: {
          id: true,
          title: true,
          slug: true,
          excerpt: true,
          category: true,
        },
      })
    : [];
  const faqSchema = generateFAQSchema(serviceFaq);
  const schemaGraph = serializeSchemaGraph([
    serviceSchema as Record<string, unknown>,
    breadcrumbSchema,
    faqSchema,
  ]);

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaGraph }} />

      <SiteLayout>
        {/* Hero Section */}
        <section
          className="bg-slate-900 pt-24 pb-12 sm:pt-28 sm:pb-14 md:pt-32 md:pb-16"
          aria-label="Hizmet başlığı"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 sm:h-20 sm:w-20">
              <Sparkles className="h-8 w-8 text-emerald-400 sm:h-10 sm:w-10" aria-hidden="true" />
            </div>
            {(() => {
              const hero = SERVICE_HERO_OVERRIDES[service.slug];
              const callHref = toTelHref(SITE_CONTACT.phoneE164);
              const waHref = `https://wa.me/${SITE_CONTACT.whatsappDigits}?text=${encodeURIComponent(
                `Merhaba, ${service.title} için teklif almak istiyorum.`
              )}`;
              const h1 = hero
                ? hero.h1
                : /istanbul/i.test(service.title)
                  ? service.title
                  : `${service.title} — İstanbul`;
              const intro = hero?.intro ?? service.shortDesc;
              return (
                <>
                  <h1 className="text-balance break-words text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                    {h1}
                  </h1>
                  <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">{intro}</p>
                  <div className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-2">
                    <a
                      href={callHref}
                      data-source={`service-${service.slug}-hero-phone`}
                      className="inline-flex min-h-[44px] items-center rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600"
                    >
                      Ara: {SITE_CONTACT.phoneDisplay}
                    </a>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-source={`service-${service.slug}-hero-wa`}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-emerald-400/50 px-4 py-2.5 text-sm font-medium text-emerald-100 hover:bg-emerald-500/15"
                    >
                      WhatsApp teklif
                    </a>
                    <Link
                      href="/randevu"
                      data-source={`service-${service.slug}-hero-randevu`}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-500 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-emerald-500/40"
                    >
                      Ücretsiz keşif
                    </Link>
                    {hero?.intentParam ? (
                      <Link
                        href={`/fiyat-hesaplama?intent=${hero.intentParam}`}
                        data-source={`service-${service.slug}-hero-fiyat`}
                        className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-500 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-emerald-500/40"
                      >
                        Fiyat hesapla
                      </Link>
                    ) : null}
                    {hero?.blogHref && hero.blogLabel ? (
                      <Link
                        href={hero.blogHref}
                        data-source={`service-${service.slug}-hero-blog`}
                        className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-500 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-emerald-500/40"
                      >
                        {hero.blogLabel}
                      </Link>
                    ) : null}
                  </div>
                </>
              );
            })()}
            <p className="mx-auto mt-3 text-sm text-slate-400">
              {formatGoogleTrustLine()} · ücretsiz keşif · 7/24 destek
            </p>
            <div className="mx-auto mt-6 max-w-2xl">
              <GeoExtractAnswer
                label="Kısa cevap"
                answer={buildServiceExtractAnswer({
                  serviceName: service.title,
                  shortDesc: displayShortDesc,
                })}
              />
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="bg-white dark:bg-slate-900">
          <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
            {service.slug === 'ev-temizligi' || service.slug === 'ofis-temizligi' ? (
              <GeoCitabilityBlock
                districtName="Sarıyer / İstanbul"
                tone="light"
                showSoftNeighborhoods={service.slug === 'ev-temizligi'}
                showPriceEstimates
                showServiceTable
                title={`${service.title}: kısa bilgiler`}
              />
            ) : null}

            {/* Service Image */}
            {displayImage ? (
              <figure className="mb-12 aspect-video overflow-hidden rounded-2xl">
                <Image
                  src={displayImage}
                  alt={`${service.title} — Zümrüt Vadi Temizlik${usingStockImage ? ' (temsili görsel)' : ''}`}
                  width={1200}
                  height={630}
                  className="h-full w-full object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 896px"
                />
                {usingStockImage ? (
                  <figcaption className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
                    Temsili görsel · gerçek iş fotoğrafları için{' '}
                    <Link href="/galeri" className="text-emerald-600 underline-offset-2 hover:underline dark:text-emerald-400">
                      galeri
                    </Link>
                  </figcaption>
                ) : null}
              </figure>
            ) : null}

            {getServiceBySlug(service.slug) && (
              <section className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/40">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Bu hizmetin verildiği bölgeler</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Bölgenize özel sayfalardan hızlıca teklif alabilir, süreç detaylarını görebilirsiniz.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {DISTRICT_LANDINGS.slice(0, 6).map((district) => (
                    <Link
                      key={district.slug}
                      href={`/bolgeler/${district.slug}/${service.slug}`}
                      className="rounded-full border border-emerald-500/30 px-3 py-1.5 text-sm text-emerald-600 transition-colors hover:bg-emerald-500/10 dark:text-emerald-300"
                    >
                      {district.name} {service.title}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Description — kanonik seed kopyası DB gecikmesini ezer */}
            <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-slate-900 dark:prose-headings:text-white prose-p:text-slate-600 dark:prose-p:text-slate-300">
              {displayDescription ? (
                displayDescription.includes('<') ? (
                  <div
                    dangerouslySetInnerHTML={{
                      __html: sanitizeRichHtml(displayDescription),
                    }}
                  />
                ) : (
                  displayDescription
                    .split(/\n\n+/)
                    .filter(Boolean)
                    .map((para) => <p key={para.slice(0, 48)}>{para}</p>)
                )
              ) : (
                <p>{displayShortDesc}</p>
              )}
            </div>

            {/* Features */}
            {displayFeatures.length > 0 && (
              <section className="mt-12" aria-label="Hizmet özellikleri">
                <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
                  Hizmet Özellikleri
                </h2>
                <ul className="space-y-4">
                  {displayFeatures.map((feature: string, index: number) => (
                    <li
                      key={index}
                      className="flex items-start gap-3"
                    >
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50">
                        <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      </div>
                      <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/40">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {heroCopy?.idealForH2 ??
                  `İstanbul'da ${service.title} hangi durumlarda tercih edilir?`}
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700 dark:text-slate-300">
                {contentPack.idealFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/40">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {heroCopy?.processH2 ?? `${service.title} süreci nasıl ilerliyor?`}
              </h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700 dark:text-slate-300">
                {contentPack.process.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>

            <section className="mt-12 grid gap-4 md:grid-cols-2" aria-label="Ekipman ve standartlar">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/40">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Kullandığımız ekipmanlar</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700 dark:text-slate-300">
                  {contentPack.equipment.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/40">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Uygulama standartlarımız</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700 dark:text-slate-300">
                  {contentPack.standards.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Trust Indicators */}
            <section className="mt-12 grid gap-4 sm:grid-cols-2" aria-label="Güvenceler">
              <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <Shield className="h-6 w-6 text-emerald-500" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Kalite Kontrol Adımı</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Uygulama sonrası eksik kontrol ve hızlı geri bildirim</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <Clock className="h-6 w-6 text-emerald-500" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">24 saat açık</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Acil durumlar için her zaman</p>
                </div>
              </div>
            </section>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              {formatGoogleTrustLine()} ·{' '}
              <Link
                href="/harita-ve-yorumlar"
                className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
              >
                Harita ve yorumlar
              </Link>
              {' · '}
              <Link
                href="/galeri"
                className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
              >
                Galeri
              </Link>
            </p>

            <section className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/40">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Sık sorulanlar</h2>
              <div className="mt-4 space-y-3">
                {serviceFaq.map((faq) => (
                  <div key={faq.question} className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{faq.question}</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {(() => {
              const seo = buildServicePageSeoLinks(service.slug, service.title);
              return (
                <RelatedSeoLinks
                  tone="light"
                  heading={`${service.title} — bölgeler ve ilgili sayfalar`}
                  intro="İstanbul’da bu hizmeti ilçe bazında inceleyin; Sarıyer ve Zekeriyaköy öncelikli bölgelerimizdir."
                  groups={[
                    { title: 'İlçe sayfaları', links: seo.districts },
                    { title: 'Rehberler', links: seo.hubs },
                    { title: 'Çözüm rehberleri', links: seo.intents },
                    { title: 'Teklif / randevu', links: seo.cta },
                  ]}
                />
              );
            })()}

            {relatedBlogs.length > 0 && (
              <section className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/40">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                  {service.title} ile ilgili blog rehberleri
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Hizmete karar verirken size yardımcı olacak içerikler:
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {relatedBlogs.map((post) => (
                    <Link
                      key={post.id}
                      href={`/blog/${post.slug}`}
                      className="rounded-lg border border-slate-200 bg-white p-3 transition-colors hover:border-emerald-500/40 dark:border-slate-700 dark:bg-slate-900/40"
                    >
                      <p className="text-xs text-emerald-600 dark:text-emerald-300">{post.category}</p>
                      <p className="mt-1 font-medium text-slate-900 dark:text-white">{post.title}</p>
                      <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{post.excerpt}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <WhyChooseZvt
              tone="light"
              contextLabel={service.title}
              sourcePrefix="service-why-zvt"
            />

            {/* CTA Buttons */}
            <nav
              className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
              aria-label="Hizmet aksiyonları"
            >
              <a
                href={toTelHref(SITE_CONTACT.phoneE164)}
                data-source={`service-${service.slug}-footer-phone`}
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-4 text-white font-semibold hover:bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                <Phone size={20} aria-hidden="true" />
                Ara: {SITE_CONTACT.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${SITE_CONTACT.whatsappDigits}?text=${encodeURIComponent(
                  `Merhaba, ${service.title} için teklif almak istiyorum.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                data-source={`service-${service.slug}-footer-wa`}
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-500/50 px-8 py-4 text-emerald-700 dark:text-emerald-300 font-semibold hover:bg-emerald-500/10 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                WhatsApp teklif
              </a>
              <Link
                href="/randevu"
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-slate-300 dark:border-slate-600 px-8 py-4 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
              >
                Ücretsiz keşif
              </Link>
              <Link
                href="/hizmetler"
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-slate-300 dark:border-slate-600 px-8 py-4 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
              >
                <ArrowRight size={20} aria-hidden="true" />
                Tüm Hizmetler
              </Link>
            </nav>
          </article>
        </main>
        <StickySeoCtaBar contextLabel={service.title} sourcePrefix="service-sticky" />
      </SiteLayout>
    </>
  );
}

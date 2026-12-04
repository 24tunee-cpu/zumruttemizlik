/**
 * @fileoverview Blog Page
 * @description Blog sayfası - temizlik ipuçları ve bilgiler.
 * SEO optimizasyonu, structured data ve admin-site senkronizasyonu ile.
 *
 * @architecture
 * - Server Component (Server-Side Rendering)
 * - JSON-LD structured data (Blog schema)
 * - Dynamic blog posts from admin panel
 * - Content marketing optimized
 *
 * @admin-sync
 * Blog yazıları admin paneldeki /admin/blog sayfasından yönetilir.
 * Kategoriler ve etiketler admin panelden düzenlenir.
 */

import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import SiteLayout from '../site/layout';
import { BlogPost, BlogSection } from '@/components/site/BlogSection';
import { ArrowRight, Search, Calculator, Sparkles } from 'lucide-react';
import { PremiumPageHero } from '@/components/site/PremiumPageHero';
import { SeoPriorityStrip } from '@/components/site/SeoPriorityStrip';
import { BlogSiloNav } from '@/components/site/BlogSiloNav';
import { canonicalUrl } from '@/lib/seo';
import { keywordsForPage } from '@/lib/seo-keywords';
import { ConversionSeoAside } from '@/components/site/ConversionSeoAside';
import { StickySeoCtaBar } from '@/components/site/StickySeoCtaBar';
import { clampMetaDescription, clampMetaTitle } from '@/lib/meta-clamp';
/** ISR: 1 saat — bkz. src/lib/isr-config.ts ISR_BLOG_INDEX_SEC */
export const revalidate = 86400;

// ============================================
// METADATA (SEO)
// ============================================

type BlogSearchParams = {
  page?: string;
  tag?: string;
  q?: string;
};

type PageProps = {
  searchParams: Promise<BlogSearchParams>;
};

const PAGE_SIZE = 9;

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = await searchParams;
  const page = Math.max(1, Number.parseInt(sp.page || '1', 10) || 1);
  const tag = sp.tag?.trim() || '';
  const q = sp.q?.trim() || '';

  const suffix = [
    page > 1 ? `Sayfa ${page}` : null,
    tag ? `${tag} etiketi` : null,
    q ? `"${q}" araması` : null,
  ]
    .filter(Boolean)
    .join(' - ');

  const title = clampMetaTitle(
    suffix
      ? `${suffix} | İstanbul Temizlik Blogu`
      : 'İstanbul Temizlik Blogu | İpuçları ve Rehberler'
  );
  const description = clampMetaDescription(
    tag
      ? `${tag} etiketi için profesyonel temizlik makaleleri ve pratik öneriler.`
      : q
        ? `"${q}" araması için blog sonuçları ve uzman içerikler.`
        : 'Zekeriyaköy, Sarıyer ve İstanbul için 2026 fiyat rehberleri, ev-ofis temizliği ipuçları ve profesyonel hijyen önerileri.'
  );

  /** Filtreli liste sayfaları indekslenmez; kanonik her zaman /blog */
  const canonical = canonicalUrl('/blog');
  const shouldIndexListing = page === 1 && !tag && !q;

  return {
    title,
    description,
    keywords: keywordsForPage('blog', [tag, q].filter(Boolean)),
    alternates: {
      canonical,
      types: {
        'application/rss+xml': canonicalUrl('/feed.xml'),
        'application/atom+xml': canonicalUrl('/atom.xml'),
        'application/feed+json': canonicalUrl('/feed.json'),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      locale: 'tr_TR',
      siteName: 'Zümrüt Vadi Temizlik',
      images: [
        {
          url: canonicalUrl('/logo.png'),
          width: 1200,
          height: 630,
          alt: 'Zümrüt Vadi Temizlik - Blog',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [canonicalUrl('/logo.png')],
    },
    robots: shouldIndexListing
      ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
        },
      }
      : {
        index: false,
        follow: true,
        googleBot: {
          index: false,
          follow: true,
        },
      },
  };
}

// ============================================
// JSON-LD STRUCTURED DATA (Blog)
// ============================================

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Zümrüt Vadi Temizlik Blog",
  "description": "Profesyonel temizlik hakkında faydalı bilgiler, ipuçları ve güncel makaleler",
  "url": canonicalUrl('/blog'),
  "publisher": {
    "@type": "Organization",
    "name": "Zümrüt Vadi Temizlik Şirketi",
    "logo": {
      "@type": "ImageObject",
      "url": canonicalUrl('/logo.png')
    }
  },
  "about": {
    "@type": "Thing",
    "name": "Temizlik ve Hijyen"
  }
};

const blogBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Ana Sayfa',
      item: canonicalUrl('/'),
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Blog',
      item: canonicalUrl('/blog'),
    },
  ],
};

// ============================================
// LOADING FALLBACK
// ============================================

const EXCERPT_MAX = 180;

function mapPosts(rows: Array<{
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string | null;
  author: string;
  createdAt: Date;
  category?: string | null;
  tags?: string[];
}>): BlogPost[] {
  return rows.map((p) => {
    const raw = (p.excerpt || '').trim();
    const excerpt =
      raw.length > EXCERPT_MAX ? `${raw.slice(0, EXCERPT_MAX - 1).trimEnd()}…` : raw;
    return {
      id: p.id,
      title: p.title,
      slug: p.slug,
      excerpt,
      coverImage: p.image || undefined,
      publishedAt: p.createdAt.toISOString(),
      author: p.author,
      category: p.category || undefined,
      tags: p.tags,
    };
  });
}

// ============================================
// MAIN COMPONENT
// ============================================

/**
 * Blog Page Component
 * Blog sayfası - temizlik ipuçları ve makaleler.
 * 
 * @admin-sync Blog yazıları /admin/blog'dan yönetilir
 */
export default async function BlogPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const currentPage = Math.max(1, Number.parseInt(sp.page || '1', 10) || 1);
  const tag = sp.tag?.trim() || '';
  const q = sp.q?.trim() || '';
  const searchQuery = q.length >= 2 ? q : '';

  const where = {
    published: true,
    ...(tag ? { tags: { has: tag } } : {}),
    ...(searchQuery
      ? {
          /* content taranmaz — hub payload + DB maliyeti; title/excerpt/tags yeterli */
          OR: [
            { title: { contains: searchQuery, mode: 'insensitive' as const } },
            { excerpt: { contains: searchQuery, mode: 'insensitive' as const } },
            { tags: { has: searchQuery } },
          ],
        }
      : {}),
  };

  const [totalCount, allTagsRaw] = await Promise.all([
    prisma.blogPost.count({ where }),
    prisma.blogPost.findMany({
      where: { published: true },
      select: { tags: true },
      take: 80,
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  const topTags = [...new Set(allTagsRaw.flatMap((p) => p.tags).filter(Boolean))].slice(0, 12);
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const postsRaw = await prisma.blogPost.findMany({
    where,
    orderBy: [{ createdAt: 'desc' }],
    skip: (safeCurrentPage - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      image: true,
      author: true,
      createdAt: true,
    },
  });

  const pageItems = mapPosts(postsRaw);
  const listQuery = {
    ...(tag ? { tag } : {}),
    ...(searchQuery ? { q: searchQuery } : {}),
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    numberOfItems: totalCount,
    itemListElement: pageItems.map((post, index) => ({
      '@type': 'ListItem',
      position: (safeCurrentPage - 1) * PAGE_SIZE + index + 1,
      url: canonicalUrl(`/blog/${post.slug}`),
      name: post.title,
    })),
  };

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogBreadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <SiteLayout>
        <div className="flex min-h-full flex-1 flex-col bg-slate-950">
          <PremiumPageHero
            badge="Temizlik Rehberi"
            badgeIcon="book"
            title="İstanbul Temizlik Blogu"
            description="2026 fiyat rehberleri, Zekeriyaköy & Sarıyer odaklı içerikler, ev-ofis temizliği ipuçları ve profesyonel hijyen önerileri."
          >
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/fiyat-hesaplama"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                Online Fiyat Hesapla
              </Link>
              <Link
                href="/randevu"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-emerald-500/50"
              >
                Ücretsiz Keşif
              </Link>
            </div>
          </PremiumPageHero>

          <BlogSiloNav />

          <div className="border-b border-slate-800/80 py-3">
            <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 text-xs text-slate-500 sm:px-6 lg:px-8">
              <span>Abone / makine feed:</span>
              <Link href="/feed.xml" className="text-emerald-400/90 hover:text-emerald-300">
                RSS
              </Link>
              <Link href="/atom.xml" className="text-emerald-400/90 hover:text-emerald-300">
                Atom
              </Link>
              <Link href="/feed.json" className="text-emerald-400/90 hover:text-emerald-300">
                JSON Feed
              </Link>
            </p>
          </div>

          {/* Search + filters */}
          <section className="border-b border-slate-800 py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <form action="/blog" className="mx-auto flex w-full max-w-3xl items-center gap-2">
                <input
                  type="search"
                  name="q"
                  defaultValue={searchQuery}
                  placeholder="Blog içinde ara (örn. zekeriyaköy fiyat, ofis temizliği)"
                  className="min-h-11 w-full rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
                />
                {tag ? <input type="hidden" name="tag" value={tag} /> : null}
                <button
                  type="submit"
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-600"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Ara
                </button>
              </form>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
                <Link
                  href="/blog"
                  className={`inline-flex min-h-11 items-center rounded-full border px-3 py-1.5 transition ${
                    !tag ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-300' : 'border-slate-700 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  Tümü
                </Link>
                {topTags.map((t) => (
                  <Link
                    key={t}
                    href={`/blog?tag=${encodeURIComponent(t)}`}
                    rel="nofollow"
                    className={`inline-flex min-h-11 items-center rounded-full border px-3 py-1.5 transition ${
                      tag === t ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-300' : 'border-slate-700 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    #{t}
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-center text-sm text-slate-400">
                Belirli bir konu mu arıyorsunuz?
                <Link href="/sss" className="ml-1 font-medium text-emerald-400 hover:underline">
                  SSS sayfamıza göz atın
                </Link>
              </p>

              <div className="mt-8">
                <SeoPriorityStrip title="Öne çıkan fiyat rehberleri ve dönüşüm linkleri" />
              </div>
            </div>
          </section>

          {/* Blog Section */}
          <div className="flex min-h-0 flex-1 flex-col">
            <BlogSection
              paginate
              serverPaginated
              pageSize={PAGE_SIZE}
              initialPosts={pageItems}
              currentPage={safeCurrentPage}
              totalCount={totalCount}
              listQuery={listQuery}
              compactHeader
              title={tag ? `#${tag} etiketi` : searchQuery ? `"${searchQuery}" araması` : 'Tüm Yazılar'}
              description={
                tag
                  ? `${tag} etiketi altındaki yazılar ve pratik rehberler`
                  : searchQuery
                    ? `"${searchQuery}" ile ilgili makaleler`
                    : 'Zekeriyaköy, Sarıyer ve İstanbul geneli için 2026 fiyat rehberleri ve temizlik ipuçları.'
              }
            />
          </div>

          {/* CTA Section */}
          <section className="border-t border-slate-800 bg-slate-900/50 py-16">
            <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
              <Sparkles className="mx-auto mb-4 h-8 w-8 text-emerald-400" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Profesyonel yardıma mı ihtiyacınız var?
              </h2>
              <p className="mx-auto mt-3 mb-8 max-w-2xl text-slate-400">
                Blog yazılarımızdaki fiyat rehberlerini okuduktan sonra ücretsiz keşif talep edin
                veya online fiyat hesaplayın.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/iletisim"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-medium text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
                >
                  Ücretsiz Keşif Talep Edin
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/fiyat-hesaplama"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-6 py-3 font-medium text-slate-200 transition hover:border-emerald-500/50"
                >
                  <Calculator className="h-5 w-5" aria-hidden="true" />
                  Fiyat Hesapla
                </Link>
              </div>
            </div>
          </section>

          <ConversionSeoAside
            contextLabel="Blog okuyucusu temizlik teklifi"
            sourcePrefix="blog-aside"
            tone="dark"
          />
          <StickySeoCtaBar contextLabel="Blog" sourcePrefix="blog-sticky" />
        </div>
      </SiteLayout>
    </>
  );
}

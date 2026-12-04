import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { resolveLegacyRedirect } from '@/lib/legacy-url-redirects';
import { resolveSafeRedirectTarget } from '@/lib/safe-redirect';

/**
 * Edge proxy — Prisma Edge'de yok; DB redirect kuralları Node API üzerinden çözülür.
 * Resolve endpoint yalnızca x-middleware-fetch ile çağrılır.
 */
function sanitizeIndexNowKey(raw: string): string {
  return raw.trim().replace(/[^a-zA-Z0-9-]/g, '');
}

/** Next.js App Router flight/prefetch — tarayıcı `RSC` header gönderir; Googlebot göndermez. */
function isNextRscFlightRequest(request: NextRequest): boolean {
  if (request.headers.get('rsc') === '1') return true;
  if (request.headers.get('next-router-prefetch')) return true;
  if (request.headers.get('next-router-state-tree')) return true;
  return false;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /**
   * `?_rsc=` — bot/crawler (RSC header yok) → temiz URL 308.
   * Gerçek App Router flight (`rsc: 1` vb.) dokunulmaz.
   * CDN HIT + query ile 200 HTML = crawl kopyası; redirect zorunlu.
   */
  const rawUrl = request.url;
  const sp = request.nextUrl.searchParams;
  const hasRscQuery =
    sp.has('_rsc') ||
    rawUrl.includes('?_rsc=') ||
    rawUrl.includes('&_rsc=') ||
    /(?:\?|&)_rsc(?:=|&|$)/.test(rawUrl);
  if (hasRscQuery && !isNextRscFlightRequest(request)) {
    const clean = new URL(request.url);
    clean.searchParams.delete('_rsc');
    // Boş / bozuk query artığı temizle
    if ([...clean.searchParams.keys()].length === 0) {
      clean.search = '';
    }
    return NextResponse.redirect(clean, 308);
  }

  const legacy = resolveLegacyRedirect(pathname);
  if (legacy) {
    const target = new URL(legacy.to, request.nextUrl.origin).toString();
    return NextResponse.redirect(target, legacy.permanent ? 308 : 307);
  }

  /**
   * IndexNow sahiplik dosyası — public/{key}.txt yoksa bile env ile sun.
   * build: `npm run indexnow:sync` dosyayı da yazar; bu katman runtime yedek.
   */
  const indexNowFile = pathname.match(/^\/([a-zA-Z0-9-]{8,128})\.txt$/);
  if (indexNowFile) {
    const fileKey = indexNowFile[1];
    const envRaw = process.env.INDEXNOW_KEY?.trim();
    const envKey = envRaw ? sanitizeIndexNowKey(envRaw) : '';
    if (envKey && envKey.length >= 8 && fileKey === envKey) {
      return new NextResponse(envKey, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          'X-Robots-Tag': 'noindex',
        },
      });
    }
  }

  const isSitemapPath = pathname === '/sitemap.xml' || pathname.endsWith('/sitemap.xml');
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/admin') ||
    pathname === '/robots.txt' ||
    isSitemapPath ||
    /\.[a-zA-Z0-9]{1,8}$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  /**
   * Prefetch / RSC flight — Node redirect resolve çağırma (Fluid CPU ana maliyet).
   * Gerçek navigasyonda resolve çalışır.
   */
  if (isNextRscFlightRequest(request)) {
    return NextResponse.next();
  }
  const purpose = request.headers.get('purpose') || request.headers.get('sec-purpose');
  if (purpose === 'prefetch') {
    return NextResponse.next();
  }

  /**
   * Canlı kanonik sayfalar DB redirect’ten geçmez — her HIT’te function açılmaz.
   * Admin RedirectRule genelde eski/bozuk path’ler içindir.
   */
  if (isCanonicalPublicPath(pathname)) {
    return NextResponse.next();
  }

  try {
    const url = new URL('/api/redirects/resolve', request.nextUrl.origin);
    url.searchParams.set('path', pathname);
    const cronSecret = process.env.CRON_SECRET?.trim();
    const res = await fetch(url.toString(), {
      headers: {
        'x-middleware-fetch': '1',
        ...(cronSecret ? { 'x-internal-redirect': cronSecret } : {}),
      },
      next: { revalidate: 1800 },
    });
    if (!res.ok) return NextResponse.next();
    const data = (await res.json()) as { redirect?: string | null; permanent?: boolean };
    if (!data.redirect || typeof data.redirect !== 'string') {
      return NextResponse.next();
    }
    const target = resolveSafeRedirectTarget(data.redirect, request.nextUrl.origin);
    if (!target) return NextResponse.next();
    return NextResponse.redirect(target, data.permanent ? 308 : 307);
  } catch {
    return NextResponse.next();
  }
}

/** Proxy’nin Node function’a gitmediği canlı surface’ler */
function isCanonicalPublicPath(pathname: string): boolean {
  if (pathname === '/') return true;
  const prefixes = [
    '/hizmetler',
    '/bolgeler',
    '/blog',
    '/cozumler',
    '/geo-sss',
    '/sss',
    '/iletisim',
    '/randevu',
    '/fiyat-hesaplama',
    '/fiyatlar',
    '/hakkimizda',
    '/galeri',
    '/referanslar',
    '/harita-ve-yorumlar',
    '/ekibimiz',
    '/kullanim-kosullari',
    '/gizlilik',
    '/kvkk',
    '/cerez',
    '/login',
    '/ara',
  ] as const;
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon\\.ico|favicon\\.svg|robots\\.txt|security\\.txt|humans\\.txt|manifest\\.webmanifest|\\.well-known/|.*sitemap\\.xml$).*)',
  ],
};

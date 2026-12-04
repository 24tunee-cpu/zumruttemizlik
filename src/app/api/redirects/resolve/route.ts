import { NextRequest, NextResponse } from 'next/server';
import { resolveRedirectRule } from '@/lib/redirect-resolve-cache';
import { getClientIp } from '@/lib/security';
import { checkDistributedRateLimit } from '@/lib/rate-limit';
import { safeEqualString } from '@/lib/cron-auth';

/** force-dynamic kaldırıldı — CDN/Data Cache ile Fluid CPU düşer */
export const revalidate = 1800;

/**
 * Proxy (Edge) → Node resolve. Harici abuse'u sınırlamak için:
 * - x-middleware-fetch: 1 zorunlu (proxy marker)
 * - CRON_SECRET varsa x-internal-redirect timing-safe zorunlu (S6)
 * - rate limit (IP)
 */
export async function GET(request: NextRequest) {
  const fromProxy = request.headers.get('x-middleware-fetch') === '1';
  if (!fromProxy) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const cronSecret = process.env.CRON_SECRET?.trim();
  if (cronSecret) {
    const provided = request.headers.get('x-internal-redirect') || '';
    if (!safeEqualString(provided, cronSecret)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
  }

  const ip = getClientIp(request);
  const limit = await checkDistributedRateLimit(`redirect-resolve:${ip}`, 120, 60_000);
  if (!limit.allowed) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  const path = request.nextUrl.searchParams.get('path') || '';
  if (!path.startsWith('/') || path.length > 512) {
    return NextResponse.json({ redirect: null }, { status: 200 });
  }

  const cacheHeaders = {
    'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=86400',
  };

  try {
    const rule = await resolveRedirectRule(path);
    if (!rule) {
      return NextResponse.json(
        { redirect: null, permanent: false },
        { headers: cacheHeaders }
      );
    }
    return NextResponse.json(
      { redirect: rule.toPath, permanent: rule.permanent },
      { headers: cacheHeaders }
    );
  } catch {
    return NextResponse.json({ redirect: null }, { status: 200, headers: cacheHeaders });
  }
}

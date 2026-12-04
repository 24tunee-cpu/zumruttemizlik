/**
 * S5 — Cookie-auth mutation’lar için Origin/Referer kontrolü (SameSite tamamlayıcı).
 */
import type { NextRequest } from 'next/server';
import { getSiteUrl } from '@/lib/seo';

function allowedHosts(): Set<string> {
  const hosts = new Set<string>(['www.zumrutvaditemizlik.com', 'zumrutvaditemizlik.com']);
  try {
    hosts.add(new URL(getSiteUrl()).hostname.toLowerCase());
  } catch {
    /* ignore */
  }
  if (process.env.NODE_ENV !== 'production') {
    hosts.add('localhost');
    hosts.add('127.0.0.1');
  }
  return hosts;
}

/** true = istek site origin’den geliyor veya Origin yok (aynı site navigasyon / curl). */
export function isTrustedMutationOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  if (!origin) {
    const referer = request.headers.get('referer');
    if (!referer) return true;
    try {
      return allowedHosts().has(new URL(referer).hostname.toLowerCase());
    } catch {
      return false;
    }
  }
  try {
    return allowedHosts().has(new URL(origin).hostname.toLowerCase());
  } catch {
    return false;
  }
}

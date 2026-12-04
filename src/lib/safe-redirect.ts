/**
 * Redirect hedefi güvenliği — açık yönlendirme / phishing önleme.
 */
import { getSiteUrl } from '@/lib/seo';

function siteHostnames(): Set<string> {
  const hosts = new Set<string>();
  try {
    hosts.add(new URL(getSiteUrl()).hostname.toLowerCase());
  } catch {
    /* ignore */
  }
  hosts.add('www.zumrutvaditemizlik.com');
  hosts.add('zumrutvaditemizlik.com');
  const extra = process.env.ALLOWED_REDIRECT_HOSTS?.split(',') ?? [];
  for (const h of extra) {
    const t = h.trim().toLowerCase();
    if (t) hosts.add(t);
  }
  return hosts;
}

/**
 * Admin redirect `toPath` — relative path veya allowlist host.
 * Geçersizse null.
 */
export function sanitizeRedirectToPath(raw: string): string | null {
  const value = raw.trim();
  if (!value || value.length > 2000) return null;

  if (value.startsWith('/') && !value.startsWith('//')) {
    if (value.includes('\\') || /[\u0000-\u001f]/.test(value)) return null;
    return value.split('#')[0] || value;
  }

  try {
    const u = new URL(value);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    if (!siteHostnames().has(u.hostname.toLowerCase())) return null;
    return u.toString();
  } catch {
    return null;
  }
}

/** Proxy’de çözülen hedef — harici host’a izin yok (site origin’e zorla). */
export function resolveSafeRedirectTarget(
  redirect: string,
  origin: string
): string | null {
  const cleaned = sanitizeRedirectToPath(redirect);
  if (!cleaned) return null;
  if (cleaned.startsWith('/')) {
    try {
      return new URL(cleaned, origin).toString();
    } catch {
      return null;
    }
  }
  return cleaned;
}

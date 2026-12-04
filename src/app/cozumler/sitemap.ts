import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';
import { allCozumlerSitemapPaths } from '@/config/intent-seo';
import { revisionDate, withHonestLastmod } from '@/lib/sitemap-lastmod';

/**
 * Çözümler silosu sitemap — dürüst lastmod (revizyon tarihi).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const lastModified = revisionDate('cozumler');

  /** T6: niyet×ilçe noindex — sitemap’te yalnızca hub + niyet hub */
  return allCozumlerSitemapPaths()
    .filter((path) => path === '/cozumler' || path.split('/').filter(Boolean).length === 2)
    .map((path) => {
      const isHub = path === '/cozumler';
      const priority = isHub ? 0.94 : 0.93;

      return withHonestLastmod(
        {
          url: path === '/cozumler' ? `${base}/cozumler` : `${base}${path}`,
          changeFrequency: 'weekly' as const,
          priority,
        },
        lastModified
      );
    });
}

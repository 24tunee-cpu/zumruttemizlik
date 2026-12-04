/**
 * Kanonik hizmet gövde metni — DB seed gecikse bile para sayfa deploy ile düzelir.
 * Kaynak: SERVICE_SEED_DATA (tek gerçek içerik kaynağı).
 */
import { SERVICE_SEED_DATA } from '@/lib/seed-services';

export type CanonicalServiceCopy = {
  shortDesc: string;
  description: string;
  features: string[];
  metaTitle?: string | null;
  metaDesc?: string | null;
};

const BY_SLUG: Record<string, CanonicalServiceCopy> = Object.fromEntries(
  SERVICE_SEED_DATA.map((row) => [
    row.slug,
    {
      shortDesc: row.shortDesc,
      description: row.description,
      features: Array.isArray(row.features) ? [...row.features] : [],
      metaTitle: row.metaTitle ?? null,
      metaDesc: row.metaDesc ?? null,
    },
  ])
);

export function getCanonicalServiceCopy(slug: string): CanonicalServiceCopy | null {
  return BY_SLUG[slug] ?? null;
}

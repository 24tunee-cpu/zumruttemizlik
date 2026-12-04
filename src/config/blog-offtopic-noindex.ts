/**
 * Alakasız gündem blogları — noindex,follow (temizlik niyeti ASLA).
 *
 * Kaynak liste: blog-offtopic-noindex.slugs.json (Phase-2 matrix + güvenlik filtresi).
 * Yenilemek: `node scripts/generate-blog-offtopic-noindex.mjs`
 *
 * Kural hiyerarşisi:
 * 1) Temizlik niyeti (slug/title/tags/category) → her zaman INDEX
 * 2) Explicit offtopic slug set → NOINDEX
 * 3) Güçlü offtopic pattern (ve temizlik yok) → NOINDEX
 * 4) Varsayılan → INDEX (gri alanlara dokunma)
 */

import offtopicData from '@/config/blog-offtopic-noindex.slugs.json';

/** Temizlik / ticari hizmet niyeti — noindex’i her zaman ezer */
/** `temizli` → temizligi/temizlik ASCII slug varyantları */
export const BLOG_CLEANING_INTENT_RE =
  /(temizli|temizlik|yikama|yıkama|hijyen|koltuk|hali-|halı|insaat|inşaat|tadilat|ofis-temiz|(^|-)ofis(-|$)|villa|tasinma|taşınma|kira-teslim|dis-cephe|dış-cephe|cam-temiz|cam-sil|plaza-dis|bosaltma|dezenfekt|leke|ev-temiz|deep-clean|fine-clean|periyodik-temiz|genel-ev|mutfak-banyo|banyo-temiz|zemin-temiz)/i;

/**
 * Güçlü alakasız gündem sinyali (yalnızca temizlik niyeti yoksa).
 * Yeni engagement spam slug’ları için savunma katmanı.
 */
export const BLOG_OFFTOPIC_PATTERN_RE =
  /(sinema|dogalgaz|doğalgaz|elektrik-faturasi|vergi-dairesi|emlak-vergisi|belediye-vergi|vergi-takvimi|vergi-iadesi|thy-mil|otopark|metrobus|metrobüs|airpods|black-friday|cyber-monday|hepsiburada|trendyol|amazon-tr|5g-kapsama|whatsapp-|istanbulkart|muzeler|nufus-mudurlugu|nufus-artisi|grip-sezonu|-asisi-|kayak-sezonu|balik-pazari|tuketici-kredisi|enflasyon|ucak-bileti|konser-etkinlik|iphone-|android-yeni|android-guncelleme|trafik-ceza|kira-fiyatlari|kira-artisi|kira-artis|kira-sozlesmesi|market-fiyatlari|yaz-etkinlik|cocuk-atolye|deprem-zamani|konut-sigortasi|iett-otobus|ulasim-zammi|uludag-kayak|sahte-indirim|kasim-indirim|vizyon-kasim)/i;

const OFFTOPIC_SLUG_SET = new Set(
  (offtopicData.slugs as string[]).filter((slug) => {
    if (!slug || slug.includes('/')) return false;
    // Çift güvenlik: JSON’a sızmış temizlik slug’ı asla noindex olmasın
    return !BLOG_CLEANING_INTENT_RE.test(slug);
  })
);

export type BlogIndexSignals = {
  title?: string | null;
  tags?: string[] | null;
  category?: string | null;
};

export function isCleaningIntentBlog(slug: string, signals: BlogIndexSignals = {}): boolean {
  const hay = [slug, signals.title, signals.category, ...(signals.tags ?? [])]
    .filter(Boolean)
    .join(' ');
  return BLOG_CLEANING_INTENT_RE.test(hay);
}

/**
 * true → robots noindex,follow + sitemap dışı
 * false → index (veya diğer kurallar, örn. cannibal)
 */
export function shouldNoindexOfftopicBlog(
  slug: string,
  signals: BlogIndexSignals = {}
): boolean {
  if (!slug || slug.includes('/')) return false;
  if (isCleaningIntentBlog(slug, signals)) return false;

  if (OFFTOPIC_SLUG_SET.has(slug)) return true;

  // Pattern katmanı: listedeki kaçan yeni spam slug’lar
  if (BLOG_OFFTOPIC_PATTERN_RE.test(slug) && !isCleaningIntentBlog(slug, signals)) {
    return true;
  }

  return false;
}

export function getOfftopicNoindexSlugCount(): number {
  return OFFTOPIC_SLUG_SET.size;
}

export function isOfftopicNoindexSlug(slug: string): boolean {
  return OFFTOPIC_SLUG_SET.has(slug) && !BLOG_CLEANING_INTENT_RE.test(slug);
}

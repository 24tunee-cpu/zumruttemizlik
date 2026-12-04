import type { BlogSeedPost } from './seed-blog';

/** Sabit kuyruk başlangıcı — re-seed takvimi sıfırlamaz (13 Tem 2026 ilk gün) */
export const BLOG_SCHEDULE_ANCHOR_ISO = '2026-07-13T00:00:00.000Z';

/** V3 kuyruk başlangıcı — v2 bittikten sonra (2 Ağu 2026) */
export const BLOG_V3_SCHEDULE_ANCHOR_ISO = '2026-08-02T00:00:00.000Z';

/** V4 kuyruk başlangıcı — v3 tamamlandıktan sonra (17 Ağu 2026) */
export const BLOG_V4_SCHEDULE_ANCHOR_ISO = '2026-08-17T00:00:00.000Z';

/** V6 kuyruk — v4+v5 bitti; yarın (31 Eki 2026) 10/gün */
export const BLOG_V6_SCHEDULE_ANCHOR_ISO = '2026-10-31T00:00:00.000Z';

/** V7 ticari/yerel kuyruk — v6 sonrası (11 Kas 2026), Netlify için 5/gün */
export const BLOG_V7_SCHEDULE_ANCHOR_ISO = '2026-11-11T00:00:00.000Z';

/** v7 günlük yayın (CPU/keşif dengesi) */
export const BLOG_V7_PUBLISH_PER_DAY = 5;

/** V11 money/lead kuyruk — v10 sonrası (2 Ara 2026), 5/gün drip */
export const BLOG_V11_SCHEDULE_ANCHOR_ISO = '2026-12-02T00:00:00.000Z';

/** v11 günlük yayın */
export const BLOG_V11_PUBLISH_PER_DAY = 5;

/** v4 etkileşim içerikleri (geriye dönük) */
export const BLOG_V4_PUBLISH_PER_DAY = 5;

/** v4 + v5 birleşik etkileşim kuyruğu — günde 10 yayın */
export const BLOG_ENGAGEMENT_PUBLISH_PER_DAY = 10;

/** Günlük otomatik yayın adedi (v3+) */
export const BLOG_SEO_PER_DAY = 5;
export const BLOG_PRICING_PER_DAY = 5;
export const BLOG_PUBLISH_PER_DAY = BLOG_SEO_PER_DAY + BLOG_PRICING_PER_DAY;

/** v2 geriye dönük kuyruk karışımı (re-seed / repair) */
export const BLOG_V2_SEO_PER_DAY = 3;
export const BLOG_V2_PRICING_PER_DAY = 2;

/** Vercel cron UTC — Türkiye 08:00 (UTC+3) */
export const BLOG_PUBLISH_HOUR_UTC = 5;

/** Yazılar gün başında "due" — cron saati geldiğinde kesin yakalanır */
export const BLOG_SCHEDULE_DUE_HOUR_UTC = 0;

export type ScheduledBlogPost = BlogSeedPost & {
  scheduledPublishAt: Date;
  queueIndex: number;
};

export type PublishQueueMix = {
  seoPerDay?: number;
  pricingPerDay?: number;
};

/**
 * SEO öncelikli karışık kuyruk (varsayılan v3: günde 5 SEO + 5 fiyat).
 */
export function buildMixedPublishQueue(
  seoPosts: BlogSeedPost[],
  pricingPosts: BlogSeedPost[],
  mix?: PublishQueueMix
): BlogSeedPost[] {
  const seoPerDay = mix?.seoPerDay ?? BLOG_SEO_PER_DAY;
  const pricingPerDay = mix?.pricingPerDay ?? BLOG_PRICING_PER_DAY;
  const queue: BlogSeedPost[] = [];
  let si = 0;
  let pi = 0;

  while (si < seoPosts.length || pi < pricingPosts.length) {
    for (let i = 0; i < seoPerDay && si < seoPosts.length; i++) {
      queue.push(seoPosts[si++]);
    }
    for (let i = 0; i < pricingPerDay && pi < pricingPosts.length; i++) {
      queue.push(pricingPosts[pi++]);
    }
    if (queue.length > 500) break;
  }

  return queue;
}

/**
 * Kuyruktaki her yazıya gün slotu atar (günde BLOG_PUBLISH_PER_DAY yazı, gün başı UTC due).
 */
export function assignPublishSchedule(
  posts: BlogSeedPost[],
  options?: { startFrom?: Date; anchor?: Date; postsPerDay?: number }
): ScheduledBlogPost[] {
  const perDay = options?.postsPerDay ?? BLOG_PUBLISH_PER_DAY;
  const base = options?.anchor ?? options?.startFrom ?? new Date(BLOG_SCHEDULE_ANCHOR_ISO);
  const anchor = new Date(base);
  anchor.setUTCHours(BLOG_SCHEDULE_DUE_HOUR_UTC, 0, 0, 0);

  return posts.map((post, index) => {
    const dayOffset = Math.floor(index / perDay);
    const scheduled = new Date(anchor);
    scheduled.setUTCDate(scheduled.getUTCDate() + dayOffset);
    return {
      ...post,
      queueIndex: index,
      scheduledPublishAt: scheduled,
    };
  });
}

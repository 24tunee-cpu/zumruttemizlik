import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

/**
 * Dinamik robots.txt — ortam URL’si ve sitemap adresi `getSiteUrl()` ile uyumludur.
 * Not: Crawl-delay Google tarafından yok sayılır (zararsız gürültü); Bing vb. için tutulur.
 * IndexNow anahtarı yoksa autopilot uyarı verir — robots bunu engellemez.
 *
 * AI crawler politikası (GEO): arama + kullanıcı-tetiklemeli fetch + (bilinçli) eğitim/grounding Allow.
 * Admin/api/login ve query gürültüsü tüm gruplarda aynı Disallow (RFC 9309: kendi grubu *’ı tamamen değiştirir).
 *
 * Kaynaklar: Outrun GEO methodology · OpenAI bots · Anthropic · Perplexity · SEJ Nov 2026 UA list
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
 */
export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  /**
   * Query/filtre URL’leri + admin — tüm bot gruplarında aynı disallow.
   * Googlebot grubunda Disallow yoksa (eski hata) Google `?page`/`?utm` tarar,
   * meta noindex görür → GSC’de yüzlerce “noindex ile hariç” satırı şişer.
   */
  const disallow = [
    '/admin/',
    '/api/',
    '/login',
    '/ara',
    '/ara?',
    '/blog?',
    '/fiyat-hesaplama?',
    '/iletisim?',
    // Next.js RSC prefetch query — GSC “Diğer dosya türü” şişkinliği (HTML değil)
    '/*?*_rsc=',
  ];
  const indexNowConfigured = Boolean(process.env.INDEXNOW_KEY?.trim());
  if (!indexNowConfigured && process.env.VERCEL_ENV === 'production') {
    console.warn(
      '[robots] INDEXNOW_KEY production’da tanımlı değil — Bing/Yandex ping atlanır (P1 doğrulama)'
    );
  }

  /** Ortak public kural — her explicit grupta tekrarla (RFC 9309). */
  const publicAllow = {
    allow: '/' as const,
    disallow,
  };

  return {
    rules: [
      {
        userAgent: '*',
        ...publicAllow,
        crawlDelay: 1,
      },
      {
        userAgent: 'Googlebot',
        ...publicAllow,
        crawlDelay: 0.5,
      },
      {
        // Klasik arama + Apple Spotlight/Siri (Applebot-Extended = eğitim token’ı, ayrı grupta)
        userAgent: ['Bingbot', 'bingbot', 'Slurp', 'DuckDuckBot', 'Applebot', 'Yandex', 'YandexBot'],
        ...publicAllow,
        crawlDelay: 1,
      },
      {
        /**
         * AI / generative SEARCH index — Outrun “named explicitly” + vendor search opt-in.
         * Kritik üçlü: OAI-SearchBot, Claude-SearchBot, PerplexityBot.
         * Ek: DuckAssistBot, Amzn-SearchBot, MistralAI-Index, Meta AI index, Exa (place RAG).
         */
        userAgent: [
          'OAI-SearchBot',
          'Claude-SearchBot',
          'PerplexityBot',
          'DuckAssistBot',
          'Amzn-SearchBot',
          'MistralAI-Index',
          'meta-webindexer',
          'ExaSearchBot',
          'Diffbot',
        ],
        ...publicAllow,
        crawlDelay: 2,
      },
      {
        /**
         * Kullanıcı tetiklemeli fetch (ChatGPT/Claude/Perplexity “sayfayı aç”).
         * Bazıları robots’u kısmen yok sayabilir; yine de niyet = Allow + aynı Disallow.
         */
        userAgent: [
          'ChatGPT-User',
          'Claude-User',
          'Perplexity-User',
          'Amzn-User',
          'MistralAI-User',
          'Google-Agent',
          'Google-CloudVertexBot',
          'meta-externalfetcher',
          'OAI-AdsBot',
        ],
        ...publicAllow,
        crawlDelay: 2,
      },
      {
        /**
         * Eğitim / grounding / corpus — ZVT GEO politikası: Allow (opt-out değil).
         * Search görünürlüğü yukarıdaki search grubundan gelir; bu grup grounding/citability için.
         */
        userAgent: [
          'GPTBot',
          'ClaudeBot',
          'anthropic-ai',
          'Google-Extended',
          'Applebot-Extended',
          'Amazonbot',
          'MistralAI-Training',
          'Bytespider',
          'CCBot',
          'meta-externalagent',
          'facebookexternalhit',
          'Facebot',
        ],
        ...publicAllow,
        crawlDelay: 2,
      },
    ],
    sitemap: [
      `${base}/sitemap.xml`,
      `${base}/cozumler/sitemap.xml`,
      `${base}/bolgeler/sitemap.xml`,
      `${base}/blog/sitemap.xml`,
      `${base}/geo-sss/sitemap.xml`,
      `${base}/galeri/sitemap.xml`,
      // Google: RSS/Atom recent-URL keşfi (tam sitemap yerine değil, ek kanal)
      `${base}/feed.xml`,
      `${base}/atom.xml`,
    ],
    host: base,
  };
}

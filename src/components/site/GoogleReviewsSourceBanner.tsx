import Link from 'next/link';
import { GOOGLE_REVIEWS_HYGIENE } from '@/config/geo-citability';
import { getPublicMapsUrl, getPublicReviewUrl, withGmbUtm } from '@/lib/gbp-links';
import { formatGoogleTrustLine } from '@/config/trust-signals';

type GoogleReviewsSourceBannerProps = {
  className?: string;
};

/** ESG-tarzı Google kaynak hijyeni — sahte yorum yok; Maps doğrulama */
export function GoogleReviewsSourceBanner({ className = '' }: GoogleReviewsSourceBannerProps) {
  const mapsHref = withGmbUtm(getPublicMapsUrl(), 'referanslar-maps', { content: 'google-source' });
  const reviewHref = getPublicReviewUrl();
  const writeHref = reviewHref
    ? withGmbUtm(reviewHref, 'referanslar-review-ask', { content: 'write-review' })
    : mapsHref;

  return (
    <section
      className={`border-b border-emerald-500/20 bg-emerald-500/5 px-4 py-8 sm:px-6 lg:px-8 ${className}`}
      aria-label="Google yorum kaynağı"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">
          Google yorumları — tek doğrulanabilir kaynak
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {GOOGLE_REVIEWS_HYGIENE.sourceLine}
        </p>
        <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          {formatGoogleTrustLine()} · semt + hizmet (ör. Zekeriyaköy ev, Tarabya cam) yazılan yorumlar
          yerel keşif için değerlidir.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600"
          >
            Google’da yorumları gör
          </a>
          <a
            href={writeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg border border-emerald-500/40 px-5 py-2.5 text-sm font-medium text-emerald-800 hover:bg-emerald-500/10 dark:text-emerald-200"
          >
            Google’da yorum yaz
          </a>
          <Link
            href="/harita-ve-yorumlar"
            className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:border-emerald-500/40 dark:border-slate-600 dark:text-slate-200"
          >
            Harita &amp; yorumlar
          </Link>
        </div>
      </div>
    </section>
  );
}

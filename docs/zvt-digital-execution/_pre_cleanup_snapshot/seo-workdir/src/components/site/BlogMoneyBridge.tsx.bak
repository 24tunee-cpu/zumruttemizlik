import Link from 'next/link';
import type { BlogMoneyBridge as Bridge } from '@/config/blog-money-bridges';

/** Ticari blog → hizmet CTA şeridi (SEO-001/004). */
export function BlogMoneyBridge({ bridge }: { bridge: Bridge }) {
  return (
    <aside
      className="mb-10 rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-950/80 to-slate-900 p-5 sm:p-6"
      aria-label="İlgili temizlik hizmeti"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-400">
        {bridge.eyebrow}
      </p>
      <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">{bridge.headline}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{bridge.body}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          href={bridge.primary.href}
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600"
        >
          {bridge.primary.label}
        </Link>
        {bridge.secondary?.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-emerald-400/40 px-4 py-2.5 text-sm font-medium text-emerald-100 hover:bg-emerald-500/15"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}

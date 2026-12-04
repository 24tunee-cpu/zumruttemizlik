import Link from 'next/link';
import {
  buildDistrictShortFacts,
  buildEstimatedPriceRows,
  DISTRICT_SERVICE_CITABILITY_ROWS,
  PRICE_CITABILITY_DISCLAIMER,
  SARIYER_SOFT_NEIGHBORHOODS,
  type CitabilityFact,
  type CitabilityServiceRow,
} from '@/config/geo-citability';

type Tone = 'dark' | 'light';

type GeoCitabilityBlockProps = {
  districtName: string;
  tone?: Tone;
  /** Soft mahalle şeridi (yalnız Sarıyer hub) */
  showSoftNeighborhoods?: boolean;
  showPriceEstimates?: boolean;
  showServiceTable?: boolean;
  facts?: CitabilityFact[];
  serviceRows?: CitabilityServiceRow[];
  title?: string;
};

const toneBox: Record<Tone, string> = {
  dark: 'border-slate-700 bg-slate-800/40 text-slate-200',
  light: 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-200',
};

const toneMuted: Record<Tone, string> = {
  dark: 'text-slate-400',
  light: 'text-slate-600 dark:text-slate-400',
};

const toneHead: Record<Tone, string> = {
  dark: 'text-white',
  light: 'text-slate-900 dark:text-white',
};

export function GeoCitabilityBlock({
  districtName,
  tone = 'dark',
  showSoftNeighborhoods = false,
  showPriceEstimates = true,
  showServiceTable = true,
  facts,
  serviceRows = DISTRICT_SERVICE_CITABILITY_ROWS,
  title,
}: GeoCitabilityBlockProps) {
  const shortFacts = facts ?? buildDistrictShortFacts(districtName);
  const priceRows = buildEstimatedPriceRows();

  return (
    <section
      className={`mt-8 rounded-xl border p-5 ${toneBox[tone]}`}
      aria-label={`${districtName} kısa bilgiler`}
    >
      <h2 className={`text-xl font-semibold ${toneHead[tone]}`}>
        {title ?? `${districtName}’de temizlik: kısa bilgiler`}
      </h2>
      <ul className="mt-4 space-y-2 text-sm">
        {shortFacts.map((f) => (
          <li key={f.label}>
            <span className={`font-medium ${toneHead[tone]}`}>{f.label}:</span>{' '}
            <span className={toneMuted[tone]}>{f.value}</span>
          </li>
        ))}
      </ul>

      {showSoftNeighborhoods ? (
        <div className="mt-6">
          <h3 className={`text-base font-semibold ${toneHead[tone]}`}>
            Sarıyer hattında geldiğimiz semtler
          </h3>
          <p className={`mt-1 text-xs ${toneMuted[tone]}`}>
            Soft hizmet alanı — her mahallede fiziksel şube iddiası yok; rota ve ücretsiz keşif ile
            planlanır.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SARIYER_SOFT_NEIGHBORHOODS.map((n) => (
              <span
                key={n}
                className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200"
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {showServiceTable ? (
        <div className="mt-6 overflow-x-auto">
          <h3 className={`text-base font-semibold ${toneHead[tone]}`}>
            Hizmet · kimler için · fiyat nasıl netleşir
          </h3>
          <table className="mt-3 w-full min-w-[28rem] text-left text-sm">
            <thead>
              <tr className={toneMuted[tone]}>
                <th className="py-2 pr-3 font-semibold">Hizmet</th>
                <th className="py-2 pr-3 font-semibold">Kimler için?</th>
                <th className="py-2 font-semibold">Fiyat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {serviceRows.map((row) => (
                <tr key={row.service}>
                  <td className="py-2.5 pr-3">
                    <Link
                      href={row.href}
                      className="font-medium text-emerald-300 underline-offset-2 hover:underline"
                    >
                      {row.service}
                    </Link>
                  </td>
                  <td className={`py-2.5 pr-3 ${toneMuted[tone]}`}>{row.forWhom}</td>
                  <td className={`py-2.5 ${toneMuted[tone]}`}>{row.howPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {showPriceEstimates ? (
        <div className="mt-6 overflow-x-auto">
          <h3 className={`text-base font-semibold ${toneHead[tone]}`}>
            Tahmini başlangıç aralıkları (2026)
          </h3>
          <table className="mt-3 w-full min-w-[24rem] text-left text-sm">
            <thead>
              <tr className={toneMuted[tone]}>
                <th className="py-2 pr-3 font-semibold">Paket</th>
                <th className="py-2 pr-3 font-semibold">Tahmini aralık</th>
                <th className="py-2 font-semibold">Not</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {priceRows.map((row) => (
                <tr key={row.label}>
                  <td className={`py-2.5 pr-3 font-medium ${toneHead[tone]}`}>{row.label}</td>
                  <td className="py-2.5 pr-3 text-emerald-300">{row.range}</td>
                  <td className={`py-2.5 ${toneMuted[tone]}`}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={`mt-3 text-xs leading-5 ${toneMuted[tone]}`}>{PRICE_CITABILITY_DISCLAIMER}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href="/fiyat-hesaplama"
              className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600"
            >
              Anında fiyat hesapla
            </Link>
            <Link
              href="/fiyatlar"
              className="rounded-lg border border-emerald-500/40 px-3 py-1.5 text-xs font-medium text-emerald-200 hover:bg-emerald-500/10"
            >
              Tam fiyat listesi
            </Link>
            <Link
              href="/randevu"
              className="rounded-lg border border-slate-600 px-3 py-1.5 text-xs font-medium hover:border-emerald-500/40"
            >
              Ücretsiz keşif
            </Link>
          </div>
        </div>
      ) : null}
    </section>
  );
}

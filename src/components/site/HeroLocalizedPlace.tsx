'use client';

/**
 * Hero konum kişiselleştirmesi — badge + yer etiketi.
 * H1 sunucuda (Hero.tsx) kalır; burada yalnızca güncellenen adacıklar var (LCP).
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { MapPin, Sparkles } from 'lucide-react';
import { HERO_GEO_SSR_DEFAULT } from '@/config/istanbul-geo-points';
import {
  fallbackHeroPlace,
  resolveVisitorArea,
  type ResolvedHeroPlace,
} from '@/lib/resolve-visitor-area';

const CACHE_KEY = 'zvt-hero-place-v1';
const CACHE_TTL_MS = 12 * 60 * 60 * 1000;
const GEO_TIMEOUT_MS = 4500;
/** LCP sonrası — mobil ana iş parçacığını meşgul etmesin */
const GEO_START_DELAY_MS = 1800;

type CachePayload = {
  exp: number;
  place: ResolvedHeroPlace;
};

type HeroPlaceContextValue = {
  place: ResolvedHeroPlace;
  resolved: boolean;
};

const HeroPlaceContext = createContext<HeroPlaceContextValue | null>(null);

function readCache(): ResolvedHeroPlace | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachePayload;
    if (!parsed?.place?.label || !parsed.exp || Date.now() > parsed.exp) return null;
    return { ...parsed.place, source: 'cache' };
  } catch {
    return null;
  }
}

function writeCache(place: ResolvedHeroPlace) {
  try {
    const payload: CachePayload = {
      exp: Date.now() + CACHE_TTL_MS,
      place: { ...place, source: 'cache' },
    };
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    /* private mode */
  }
}

function getPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('unsupported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: GEO_TIMEOUT_MS,
      maximumAge: 10 * 60 * 1000,
    });
  });
}

function useHeroPlace(): HeroPlaceContextValue {
  const ctx = useContext(HeroPlaceContext);
  if (!ctx) {
    return {
      place: { ...HERO_GEO_SSR_DEFAULT, source: 'fallback' },
      resolved: false,
    };
  }
  return ctx;
}

export function HeroPlaceProvider({ children }: { children: ReactNode }) {
  const [place, setPlace] = useState<ResolvedHeroPlace>({
    ...HERO_GEO_SSR_DEFAULT,
    source: 'fallback',
  });
  const [resolved, setResolved] = useState(false);

  const apply = useCallback((next: ResolvedHeroPlace) => {
    setPlace(next);
    setResolved(true);
    if (next.source === 'geo' || next.source === 'fallback') {
      writeCache(next);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const safeApply = (next: ResolvedHeroPlace) => {
      if (cancelled) return;
      apply(next);
    };

    const cached = readCache();
    if (cached) {
      safeApply(cached);
      return;
    }

    const run = async () => {
      try {
        if (navigator.permissions?.query) {
          const status = await navigator.permissions.query({
            name: 'geolocation' as PermissionName,
          });
          if (status.state === 'denied') {
            safeApply(fallbackHeroPlace());
            return;
          }
        }
      } catch {
        /* Safari eski — devam */
      }

      try {
        const pos = await getPosition();
        safeApply(resolveVisitorArea(pos.coords.latitude, pos.coords.longitude));
      } catch {
        safeApply(fallbackHeroPlace());
      }
    };

    const start = () => {
      if (cancelled) return;
      void run();
    };

    let idleId: number | undefined;
    const timeoutId = window.setTimeout(start, GEO_START_DELAY_MS);
    if (typeof window.requestIdleCallback === 'function') {
      window.clearTimeout(timeoutId);
      idleId = window.requestIdleCallback(start, { timeout: GEO_START_DELAY_MS + 500 });
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      window.clearTimeout(timeoutId);
    };
  }, [apply]);

  const value = useMemo(() => ({ place, resolved }), [place, resolved]);

  return <HeroPlaceContext.Provider value={value}>{children}</HeroPlaceContext.Provider>;
}

/** Konum badge — H1 dışında */
export function HeroLocalizedBadge() {
  const { place, resolved } = useHeroPlace();

  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-emerald-400 backdrop-blur-sm sm:px-4 sm:py-2">
      {resolved && place.source !== 'fallback' ? (
        <MapPin size={16} className="shrink-0" aria-hidden="true" />
      ) : (
        <Sparkles
          size={16}
          className="shrink-0 max-md:animate-none md:animate-spin md:[animation-duration:3s]"
          aria-hidden="true"
        />
      )}
      <span className="truncate text-xs font-medium sm:text-sm">{place.badge}</span>
    </div>
  );
}

/** H1 içindeki yer adı — SSR varsayılanı ile hydrate */
export function HeroPlaceLabel() {
  const { place } = useHeroPlace();
  return <span className="transition-opacity duration-300">{place.label}</span>;
}

/** Geriye uyumluluk — badge + (eski) birleşik kullanım yok; Hero sunucu H1 kullanır */
export function HeroLocalizedPlace() {
  return <HeroLocalizedBadge />;
}

export default HeroLocalizedPlace;

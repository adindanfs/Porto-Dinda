// Grid 6 metrik dampak kuantitatif Adinda Natasya dengan angka tabular dan animasi hitung ringan.

import { useEffect, useRef, useState } from 'react';
import { IMPACT_METRICS } from '../config';

function AnimatedStatValue({
  target,
  suffix,
  fallback,
}: {
  target: number;
  suffix: string;
  fallback: string;
}) {
  const [display, setDisplay] = useState(fallback);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplay(fallback);
      return;
    }

    const node = elRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const durationMs = 450;
        const startTime = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.max(1, Math.round(eased * target));
          setDisplay(`${current}${suffix}`);
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplay(fallback);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, suffix, fallback]);

  return (
    <span ref={elRef} className="tabular-nums">
      {display}
    </span>
  );
}

export function ImpactMetrics() {
  return (
    <section
      id="dampak"
      aria-labelledby="dampak-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="dampak-heading"
            className="text-2xl font-bold tracking-tight text-[#1E132B]"
          >
            Matriks Dampak Utama
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Pencapaian terukur lintas kampanye digital nasional, KOL, dan standarisasi kompetensi.
          </p>
        </div>
        <p className="text-sm font-medium text-slate-500 tabular-nums">
          Rekam jejak terverifikasi · 2020–2026
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {IMPACT_METRICS.map((metric) => (
          <div
            key={metric.id}
            className="flex flex-col justify-between rounded-2xl border border-purple-200/70 bg-white p-6"
          >
            <div>
              <div className="text-3xl font-bold tracking-tight text-[#BE185D] sm:text-4xl">
                <AnimatedStatValue
                  target={metric.targetNumber}
                  suffix={metric.suffix}
                  fallback={metric.displayValue}
                />
              </div>
              <h3 className="mt-2 text-base font-semibold text-[#1E132B]">
                {metric.label}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {metric.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

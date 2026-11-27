// Garis waktu pengalaman kerja kronologis terbalik dengan kartu interaktif dan palet merah muda serta ungu.

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { CAREER_TIMELINE } from '../config';

export function CareerTimeline() {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    'komdigi-competency',
    'komdigi-marketing',
  ]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="karier"
      aria-labelledby="karier-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="karier-heading"
            className="text-2xl font-bold tracking-tight text-[#1E132B]"
          >
            Garis Waktu Pengalaman Kerja
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Perjalanan karier dari operasional MICE, kampanye KOL, hingga standarisasi kompetensi digital di Komdigi.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setExpandedIds(
              expandedIds.length === CAREER_TIMELINE.length
                ? []
                : CAREER_TIMELINE.map((c) => c.id)
            )
          }
          className="min-h-[40px] self-start whitespace-nowrap rounded-xl border border-purple-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-purple-50 hover:text-[#6B21A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE] sm:self-auto"
        >
          {expandedIds.length === CAREER_TIMELINE.length
            ? 'Tutup Semua Rincian'
            : 'Buka Semua Rincian'}
        </button>
      </div>

      <div className="mt-6 space-y-3">
        {CAREER_TIMELINE.map((job) => {
          const isExpanded = expandedIds.includes(job.id);
          return (
            <article
              key={job.id}
              className="rounded-2xl border border-purple-200/70 bg-white transition-colors duration-150"
            >
              <button
                type="button"
                onClick={() => toggleItem(job.id)}
                aria-expanded={isExpanded}
                aria-controls={`career-panel-${job.id}`}
                className="flex w-full min-h-[64px] items-start justify-between gap-4 rounded-2xl p-5 text-left transition-colors duration-150 hover:bg-purple-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE] sm:items-center sm:p-6"
              >
                <div className="grid w-full grid-cols-1 gap-1 sm:grid-cols-12 sm:items-center sm:gap-4">
                  <div className="sm:col-span-3">
                    <span className="text-sm font-semibold text-[#7E22CE] tabular-nums">
                      {job.period}
                    </span>
                  </div>

                  <div className="sm:col-span-9">
                    <h3 className="text-base font-bold text-[#1E132B] sm:text-lg">
                      {job.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-slate-600">
                      <span className="font-medium text-slate-700">
                        {job.organization}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-500">{job.highlightTag}</span>
                    </div>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-200/80 bg-[#F6EFF9] text-[#6B21A8] sm:mt-0"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {isExpanded && (
                <div
                  id={`career-panel-${job.id}`}
                  className="border-t border-purple-100 px-5 pb-6 pt-4 sm:px-6"
                >
                  <div className="sm:ml-[25%] sm:pl-4">
                    <ul className="space-y-2.5 text-sm leading-relaxed text-slate-600">
                      {job.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DB2777]"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

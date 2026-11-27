// Modal pratinjau Resume / CV ringkas yang dapat langsung dicetak atau disimpan sebagai PDF dari peramban.

import { Printer, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import {
  CAREER_TIMELINE,
  CERTIFICATIONS,
  EDUCATION_DATA,
  IMPACT_METRICS,
  LANGUAGE_PROFICIENCY,
  PROFILE_DATA,
  SKILL_CLUSTERS,
  VOLUNTEER_DATA,
} from '../config';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-2 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="print-only-sheet flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-purple-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_rgba(126,34,206,0.14)]">
        {/* Bilah Aksi Modal (disembunyikan saat print PDF) */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-purple-100 bg-[#F6EFF9] px-5 py-3.5 sm:px-6">
          <h2 id="resume-modal-title" className="text-base font-bold text-[#1E132B]">
            Ringkasan Resume / CV — {PROFILE_DATA.shortName}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#7E22CE] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#6B21A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Cetak / Simpan PDF
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau resume"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200 bg-white text-slate-600 transition-colors duration-150 hover:bg-purple-50 hover:text-[#1E132B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Lembar CV */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8 space-y-6 text-sm text-slate-700">
          <div className="border-b border-purple-100 pb-4">
            <h1 className="text-2xl font-bold text-[#1E132B]">
              {PROFILE_DATA.fullName}
            </h1>
            <p className="mt-1 font-semibold text-[#BE185D]">
              {PROFILE_DATA.roleTitle}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              {PROFILE_DATA.email} · {PROFILE_DATA.linkedinHandle} ·{' '}
              {PROFILE_DATA.location}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Ringkasan Dampak Utama
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {IMPACT_METRICS.map((m) => (
                <div key={m.id} className="rounded-lg bg-[#FDFBFE] border border-purple-100 p-2.5">
                  <span className="block text-base font-bold text-[#BE185D] tabular-nums">
                    {m.displayValue}
                  </span>
                  <span className="text-xs text-slate-600">{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Pengalaman Kerja
            </h3>
            <div className="mt-3 space-y-4">
              {CAREER_TIMELINE.map((job) => (
                <div key={job.id}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-bold text-[#1E132B]">{job.role}</span>
                    <span className="text-xs font-semibold text-[#7E22CE] tabular-nums">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-600">
                    {job.organization}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-600">
                    {job.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Pendidikan &amp; Bahasa
              </h3>
              <div className="mt-2 space-y-2 text-xs">
                <div>
                  <p className="font-bold text-[#0F172A]">
                    {EDUCATION_DATA.university.institution} (
                    {EDUCATION_DATA.university.period})
                  </p>
                  <p>
                    {EDUCATION_DATA.university.degree} — IPK{' '}
                    {EDUCATION_DATA.university.gpa} (Cum Laude)
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[#0F172A]">
                    {EDUCATION_DATA.highSchool.institution} (
                    {EDUCATION_DATA.highSchool.period})
                  </p>
                  <p>{EDUCATION_DATA.highSchool.major}</p>
                </div>
                <div className="pt-1">
                  {LANGUAGE_PROFICIENCY.map((l) => (
                    <p key={l.test}>
                      <span className="font-semibold text-[#0F172A]">{l.test}:</span>{' '}
                      {l.score} ({l.level})
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Sertifikasi Resmi
              </h3>
              <ul className="mt-2 space-y-1 text-xs">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.title}>
                    <span className="font-semibold text-[#0F172A]">{c.title}</span> —{' '}
                    {c.issuer} ({c.year})
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Keahlian &amp; Kepemimpinan Relawan
            </h3>
            <div className="mt-2 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              {SKILL_CLUSTERS.map((s) => (
                <div key={s.title}>
                  <p className="font-bold text-[#0F172A]">{s.title}</p>
                  <p className="text-slate-600">{s.items.join(', ')}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-600">
              <span className="font-bold text-[#0F172A]">Relawan:</span>{' '}
              {VOLUNTEER_DATA.asianGames.title} ({VOLUNTEER_DATA.asianGames.role}),
              serta Liaison Officer &amp; Registration Staff pada 6 pameran internasional (TEI, IIAPA, IFEX, FJB, Kongres Kebudayaan, Concrete Show SEA).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

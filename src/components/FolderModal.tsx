// Modal inspektor folder dengan palet merah muda dan ungu untuk rincian studi kasus serta navigasi antar-proyek.

import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FolderOpen,
  X,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PortfolioProject } from '../config';

interface FolderModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function FolderModal({ project, onClose, onNavigate }: FolderModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (e.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="folder-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1E132B]/50 p-0 sm:items-center sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-purple-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_rgba(126,34,206,0.14)] sm:rounded-2xl">
        {/* Header Folder Inspector */}
        <div className="flex items-start justify-between gap-4 border-b border-purple-100 bg-[#F6EFF9] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#7E22CE]">
              <FolderOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-[#BE185D]">{project.year}</span>
            </div>
            <h2
              id="folder-modal-title"
              className="mt-1.5 text-lg font-bold leading-snug text-[#1E132B] sm:text-xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup rincian folder"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-200 bg-white text-slate-600 transition-colors duration-150 hover:bg-purple-50 hover:text-[#1E132B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Isi Konten Scrollable */}
        <div className="space-y-6 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {/* Metadata Ringkas */}
          <dl className="grid grid-cols-1 gap-4 rounded-xl border border-purple-100 bg-[#FDFBFE] p-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-medium text-slate-500">
                Mitra / Institusi
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#1E132B]">
                {project.partner}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">
                Platform / Cakupan
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#1E132B]">
                {project.platform}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Peran</dt>
              <dd className="mt-1 text-sm font-semibold text-[#1E132B]">
                {project.role}
              </dd>
            </div>
          </dl>

          {/* Ringkasan Eksekusi & Hasil Utama */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-[#1E132B]">
                Cakupan Operasional &amp; Eksekusi
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {project.summary}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1E132B]">
                Metrik &amp; Hasil Utama
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* Tabel Rincian Lengkap untuk SKKNI, PON, & 504 Skema Sertifikasi */}
          {project.breakdown && (
            <div className="border-t border-purple-100 pt-5">
              <h3 className="text-sm font-bold text-[#1E132B]">
                {project.breakdown.subtitle}
              </h3>

              <div className="mt-4 space-y-4">
                {project.breakdown.rows.map((row) => (
                  <div
                    key={row.year}
                    className="overflow-hidden rounded-xl border border-purple-200/80"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F6EFF9] px-4 py-2.5 text-xs font-semibold text-[#1E132B]">
                      <span className="tabular-nums">Tahun {row.year}</span>
                      <span>{row.role}</span>
                    </div>
                    <ul className="divide-y divide-purple-50 bg-white">
                      {row.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm"
                        >
                          <div className="min-w-0">
                            <span className="font-medium text-[#1E132B]">
                              {item.name}
                            </span>
                            {item.detail && (
                              <span className="ml-2 text-slate-500 tabular-nums">
                                ({item.detail})
                              </span>
                            )}
                          </div>

                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                              item.status === 'Selesai'
                                ? 'bg-emerald-50 text-emerald-800'
                                : 'bg-amber-50 text-amber-800'
                            }`}
                          >
                            {item.status === 'Selesai' ? (
                              <CheckCircle2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <Clock
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            )}
                            {item.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigasi Antar Folder */}
        <div className="flex items-center justify-between gap-3 border-t border-purple-100 bg-[#F6EFF9] px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-purple-50 hover:text-[#6B21A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE] sm:text-sm"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Folder Sebelumnya
          </button>

          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-purple-50 hover:text-[#6B21A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE] sm:text-sm"
          >
            Folder Berikutnya
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

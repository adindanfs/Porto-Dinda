// Bagian Hero utama dengan palet dominan merah muda dan ungu, identitas profesional, narasi About Me, dan folder desktop interaktif.

import { ArrowDownRight, FileText, FolderOpen, Mail } from 'lucide-react';
import { useState } from 'react';
import { PROFILE_DATA } from '../config';

interface HeroSectionProps {
  onOpenProjectById: (projectId: string) => void;
  onOpenResume: () => void;
}

const OS_SHORTCUTS = [
  { id: 'dampak', label: 'Dampak', targetHref: '#dampak' },
  { id: 'karier', label: 'Karier', targetHref: '#karier' },
  { id: 'portofolio', label: 'Portofolio', targetHref: '#portofolio' },
  { id: 'kontak', label: 'Kontak', targetHref: '#kontak' },
];

const CONTEXT_HIGHLIGHTS = [
  {
    id: 'skema-sertifikasi-nasional',
    label: '504 Skema & Okupasi Nasional',
    sub: 'Komdigi · Lead PIC (2026)',
  },
  {
    id: 'jadi-jagoan-digital',
    label: '38M+ Impresi Digital Talent',
    sub: '5 Kanal Media Sosial Resmi',
  },
  {
    id: 'occupai-platform',
    label: 'Konsep Platform AI OCCUPAI',
    sub: 'Pemetaan Okupasi & KKNI',
  },
];

export function HeroSection({ onOpenProjectById, onOpenResume }: HeroSectionProps) {
  const [activeShortcut, setActiveShortcut] = useState('portofolio');
  const [activeHighlight, setActiveHighlight] = useState(CONTEXT_HIGHLIGHTS[0].id);

  const handleShortcutClick = (id: string, href: string) => {
    setActiveShortcut(id);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="beranda"
      className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pt-16"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Kolom Kiri: Identitas, Narasi About Me & Tombol Aksi */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-semibold text-[#7E22CE]">
            {PROFILE_DATA.roleTitle}
          </p>

          <h1 className="mt-3 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-[#1E132B] sm:text-4xl lg:text-5xl">
            Turning Ideas into{' '}
            <span className="font-serif font-semibold italic text-[#BE185D]">
              Impactful
            </span>{' '}
            Digital Experiences.
          </h1>

          <p className="mt-3 text-base font-semibold text-[#1E132B]">
            {PROFILE_DATA.fullName}
          </p>

          <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-slate-600">
            <p>{PROFILE_DATA.aboutParagraphs[0]}</p>
            <p>
              {PROFILE_DATA.aboutParagraphs[1]}{' '}
              <span className="font-serif italic text-[#4C1D95]">
                {PROFILE_DATA.aboutClosingItalic}
              </span>
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#kontak"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#7E22CE] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6B21A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Hubungi Adinda
            </a>

            <a
              href="#portofolio"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-pink-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#1E132B] transition-colors duration-150 hover:border-pink-400 hover:bg-pink-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
            >
              <FolderOpen className="h-4 w-4 text-[#BE185D]" aria-hidden="true" />
              Lihat Portofolio Kunci
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:bg-purple-100/70 hover:text-[#6B21A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Unduh Resume / CV
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
            <span>{PROFILE_DATA.location}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE_DATA.workModes}</span>
            <span aria-hidden="true">·</span>
            <span>Cum Laude PNJ (IPK 3.58)</span>
          </div>
        </div>

        {/* Kolom Kanan: Komposisi OS Desktop Folder Interaktif (Pink & Purple) */}
        <div className="flex flex-col justify-between rounded-2xl border border-purple-200/70 bg-[#F6EFF9] p-5 sm:p-6 lg:col-span-5">
          {/* Bilah Menu Aksi Bergaya OS */}
          <div className="flex justify-center">
            <div
              role="group"
              aria-label="Navigasi cepat portofolio"
              className="inline-flex items-center divide-x divide-purple-100 rounded-xl border border-purple-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_rgba(126,34,206,0.08)]"
            >
              {OS_SHORTCUTS.map((item) => {
                const isSelected = activeShortcut === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleShortcutClick(item.id, item.targetHref)}
                    className={`relative min-h-[40px] whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors duration-150 first:rounded-l-xl last:rounded-r-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE] sm:text-sm ${
                      isSelected
                        ? 'bg-[#FCE7F3] font-semibold text-[#9D174D]'
                        : 'text-slate-700 hover:bg-purple-50 hover:text-[#1E132B]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Judul Editorial Folder + Aksen Kursor Pixel */}
          <div className="relative my-5 text-center">
            <p className="text-xs font-medium text-slate-600">
              Eksplorasi Karya &amp; Karier (2018–2026)
            </p>
            <h2 className="mt-1 text-balance text-2xl font-bold tracking-tight text-[#1E132B] sm:text-[28px]">
              Apa Isi{' '}
              <span className="font-serif font-semibold italic text-[#BE185D]">
                Folder
              </span>{' '}
              Adinda?
            </h2>

            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="pointer-events-none mx-auto mt-1 h-5 w-5 translate-x-14 -translate-y-2 drop-shadow-sm"
              fill="none"
            >
              <path
                d="M3 2L8 17L10.5 11.5L16 9L3 2Z"
                fill="#F472B6"
                stroke="#1E132B"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Menu Konteks Pilihan Sorotan */}
          <div className="mx-auto w-full max-w-sm rounded-xl border border-purple-200/80 bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_rgba(126,34,206,0.08)]">
            <div className="divide-y divide-purple-50">
              {CONTEXT_HIGHLIGHTS.map((item) => {
                const isActive = activeHighlight === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveHighlight(item.id);
                      onOpenProjectById(item.id);
                    }}
                    className={`flex w-full min-h-[44px] items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE] ${
                      isActive
                        ? 'bg-[#FCE7F3] text-[#1E132B]'
                        : 'text-slate-700 hover:bg-purple-50/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#1E132B]">
                        {item.label}
                      </div>
                      <div className="truncate text-xs text-slate-600">
                        {item.sub}
                      </div>
                    </div>
                    <ArrowDownRight
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-[#BE185D]' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Folder Merah Muda & Ungu di Bagian Bawah dengan Kartu Pratinjau Menyembul */}
          <div className="relative mt-6 pt-6">
            <div className="relative z-10 mx-auto -mb-7 flex max-w-[300px] items-end justify-center gap-2 px-3">
              <button
                type="button"
                onClick={() => onOpenProjectById('skkni-digital-telco')}
                className="w-1/3 -rotate-3 rounded-t-lg border border-purple-200 bg-white p-2 text-left shadow-sm transition-transform duration-150 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-[#7E22CE]"
              >
                <span className="block text-[11px] font-bold text-[#1E132B] tabular-nums">
                  7 SKKNI
                </span>
                <span className="block truncate text-[11px] text-slate-500">
                  2025–2026
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenProjectById('skema-sertifikasi-nasional')}
                className="z-10 w-2/5 rounded-t-lg border border-purple-200 bg-white p-2.5 text-left shadow-sm transition-transform duration-150 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#7E22CE]"
              >
                <span className="block text-xs font-bold text-[#7E22CE] tabular-nums">
                  504 Skema
                </span>
                <span className="block truncate text-[11px] text-slate-600">
                  Sertifikasi
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenProjectById('peta-okupasi-nasional')}
                className="w-1/3 rotate-3 rounded-t-lg border border-purple-200 bg-white p-2 text-left shadow-sm transition-transform duration-150 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-[#7E22CE]"
              >
                <span className="block text-[11px] font-bold text-[#1E132B] tabular-nums">
                  7 PON
                </span>
                <span className="block truncate text-[11px] text-slate-500">
                  Okupasi
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleShortcutClick('portofolio', '#portofolio')}
              aria-label="Buka semua folder portofolio di bawah"
              className="group relative z-20 block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7E22CE] rounded-2xl"
            >
              <div className="ml-4 h-3.5 w-24 rounded-t-lg bg-[#DB2777]" />
              <div className="relative rounded-2xl rounded-tl-none bg-[#F9A8D4] px-5 py-4 shadow-sm transition-transform duration-150 group-hover:-translate-y-0.5">
                <div className="mb-3 h-[1px] w-full bg-[#1E132B]/15" />
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[#1E132B]">
                      3 Folder Studi Kasus
                    </p>
                    <p className="text-xs font-medium text-[#1E132B]/80">
                      Standar Kompetensi · Marketing &amp; KOL · Event &amp; MICE
                    </p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#6B21A8]">
                    Buka Semua
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

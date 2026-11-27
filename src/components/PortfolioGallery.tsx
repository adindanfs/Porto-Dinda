// Galeri portofolio 3 folder besar dengan palet merah muda dan ungu serta daftar proyek interaktif.

import { ArrowUpRight, Folder, FolderOpen, X } from 'lucide-react';
import { useMemo } from 'react';
import {
  COMPETENCY_INSTRUMENTS,
  FolderTone,
  PORTFOLIO_FOLDERS,
  PORTFOLIO_PROJECTS,
  PortfolioCategoryId,
  PortfolioProject,
} from '../config';

type FolderCategoryId = Exclude<PortfolioCategoryId, 'semua'>;

interface PortfolioGalleryProps {
  activeFolder: FolderCategoryId | null;
  onFolderSelect: (folderId: FolderCategoryId | null) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

const FOLDER_PALETTE: Record<
  FolderTone,
  { tab: string; back: string; front: string; line: string; ring: string }
> = {
  lilac: {
    tab: 'bg-[#7E22CE]',
    back: 'bg-[#9333EA]',
    front: 'bg-[#D8B4FE]',
    line: 'bg-[#1E132B]/15',
    ring: 'ring-2 ring-[#7E22CE] ring-offset-4',
  },
  pink: {
    tab: 'bg-[#DB2777]',
    back: 'bg-[#EC4899]',
    front: 'bg-[#FBCFE8]',
    line: 'bg-[#1E132B]/15',
    ring: 'ring-2 ring-[#BE185D] ring-offset-4',
  },
  apricot: {
    tab: 'bg-[#BE185D]',
    back: 'bg-[#E11D48]',
    front: 'bg-[#FECDD3]',
    line: 'bg-[#1E132B]/15',
    ring: 'ring-2 ring-[#BE185D] ring-offset-4',
  },
  sky: {
    tab: 'bg-[#9333EA]',
    back: 'bg-[#A855F7]',
    front: 'bg-[#E9D5FF]',
    line: 'bg-[#1E132B]/15',
    ring: 'ring-2 ring-[#7E22CE] ring-offset-4',
  },
  sage: {
    tab: 'bg-[#C026D3]',
    back: 'bg-[#D946EF]',
    front: 'bg-[#F5D0FE]',
    line: 'bg-[#1E132B]/15',
    ring: 'ring-2 ring-[#A21CAF] ring-offset-4',
  },
};

export function PortfolioGallery({
  activeFolder,
  onFolderSelect,
  onSelectProject,
}: PortfolioGalleryProps) {
  const countsByFolder = useMemo(() => {
    return {
      'standar-kompetensi': PORTFOLIO_PROJECTS.filter(
        (p) => p.category === 'standar-kompetensi'
      ).length,
      'digital-marketing': PORTFOLIO_PROJECTS.filter(
        (p) => p.category === 'digital-marketing'
      ).length,
      'event-mice': PORTFOLIO_PROJECTS.filter((p) => p.category === 'event-mice')
        .length,
    };
  }, []);

  const activeFolderMeta = useMemo(() => {
    if (!activeFolder) return null;
    return PORTFOLIO_FOLDERS.find((f) => f.id === activeFolder) ?? null;
  }, [activeFolder]);

  const activeProjects = useMemo(() => {
    if (!activeFolder) return [];
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeFolder);
  }, [activeFolder]);

  const showCompetencyGuide =
    activeFolder === null || activeFolder === 'standar-kompetensi';

  return (
    <section
      id="portofolio"
      aria-labelledby="portofolio-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="portofolio-heading"
            className="text-2xl font-bold tracking-tight text-[#1E132B]"
          >
            Folder Studi Kasus &amp; Proyek
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Pilih salah satu dari 3 folder kategori di bawah untuk melihat daftar proyek, lalu klik proyek untuk rincian lengkap.
          </p>
        </div>

        <p className="text-sm font-medium text-slate-500 tabular-nums">
          3 Folder · {PORTFOLIO_PROJECTS.length} Proyek
        </p>
      </div>

      {/* 3 Folder Besar */}
      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-3">
        {PORTFOLIO_FOLDERS.map((folder) => {
          const colors = FOLDER_PALETTE[folder.folderTone];
          const isOpen = activeFolder === folder.id;
          const count = countsByFolder[folder.id];

          return (
            <button
              key={folder.id}
              type="button"
              onClick={() => onFolderSelect(isOpen ? null : folder.id)}
              aria-expanded={isOpen}
              aria-controls="folder-project-list"
              className={`group flex w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7E22CE] rounded-2xl ${
                isOpen ? colors.ring : ''
              }`}
            >
              <div className="relative w-full pt-8">
                {/* Tab Folder */}
                <div
                  className={`ml-3 h-4 w-28 rounded-t-xl ${colors.tab} transition-transform duration-150 group-hover:-translate-y-0.5`}
                />

                {/* Saku Belakang + Kartu Pratinjau Menyembul */}
                <div
                  className={`relative rounded-t-2xl rounded-tl-none ${colors.back} px-3 pt-2`}
                >
                  <div className="relative z-10 -mt-7 flex items-end gap-2 px-1">
                    {folder.peekCards.map((card, idx) => (
                      <div
                        key={card.label}
                        className={`w-1/2 rounded-t-xl border border-purple-200/80 bg-white px-3 py-2.5 shadow-sm transition-transform duration-150 ${
                          isOpen
                            ? '-translate-y-2'
                            : idx === 0
                            ? '-rotate-2 group-hover:-translate-y-2'
                            : 'rotate-2 group-hover:-translate-y-1.5'
                        }`}
                      >
                        <span className="block truncate text-[11px] font-medium text-slate-500">
                          {card.label}
                        </span>
                        <span className="mt-0.5 block truncate text-xs font-bold text-[#1E132B] tabular-nums">
                          {card.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Badan Depan Folder */}
                <div
                  className={`relative z-20 -mt-3 rounded-2xl ${colors.front} p-5 shadow-sm transition-transform duration-150 group-hover:-translate-y-0.5`}
                >
                  <div className={`mb-3.5 h-[1px] w-full ${colors.line}`} />

                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#1E132B]/80">
                    <span className="tabular-nums">{count} Proyek</span>
                    <span className="tabular-nums">{folder.period}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold leading-snug text-[#1E132B]">
                    {folder.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-[#1E132B]/80">
                    {folder.subtitle}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#1E132B]/10 pt-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E132B]">
                      {isOpen ? (
                        <FolderOpen className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Folder className="h-4 w-4" aria-hidden="true" />
                      )}
                      {isOpen ? 'Daftar Proyek Terbuka' : 'Lihat Daftar Proyek'}
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/85 text-[#1E132B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Daftar Proyek di Dalam Folder yang Dipilih */}
      {activeFolderMeta && (
        <div
          id="folder-project-list"
          className="mt-8 overflow-hidden rounded-2xl border border-purple-200/80 bg-white"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-purple-100 bg-[#F6EFF9] px-5 py-4 sm:px-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#7E22CE]">
                <FolderOpen className="h-4 w-4" aria-hidden="true" />
                <span>Isi Folder</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeProjects.length} Proyek</span>
              </div>
              <h3 className="mt-1 text-lg font-bold text-[#1E132B]">
                {activeFolderMeta.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onFolderSelect(null)}
              aria-label="Tutup daftar proyek folder"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-purple-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-purple-50 hover:text-[#6B21A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Tutup Daftar
            </button>
          </div>

          <ul className="divide-y divide-purple-50">
            {activeProjects.map((project) => (
              <li key={project.id}>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-pink-50/40 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#7E22CE] sm:items-center sm:px-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500">
                      <span className="font-semibold text-[#BE185D] tabular-nums">
                        {project.year}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.partner}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h4 className="mt-1 text-base font-bold text-[#1E132B] group-hover:text-[#7E22CE]">
                      {project.title}
                    </h4>

                    <p className="mt-1 line-clamp-1 text-sm text-slate-600">
                      {project.outcome}
                    </p>
                  </div>

                  <span className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E132B] transition-colors duration-150 group-hover:border-[#7E22CE] group-hover:text-[#7E22CE]">
                    Lihat Detail
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Penjelasan 3 Instrumen Standar Kompetensi Nasional */}
      {showCompetencyGuide && (
        <div className="mt-12 rounded-2xl border border-purple-200/70 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#1E132B]">
                Mengenal Instrumen Standar Kompetensi Nasional (2025–2026)
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Tiga instrumen utama kebijakan kompetensi kerja digital yang dirumuskan bersama tim Komdigi.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#BE185D] tabular-nums">
              7 SKKNI · 7 PON · 504 Skema
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 divide-y divide-purple-100 md:grid-cols-3 md:divide-x md:divide-y-0">
            {COMPETENCY_INSTRUMENTS.map((item, idx) => (
              <div
                key={item.code}
                className={
                  idx === 0
                    ? 'pt-0 md:pr-6'
                    : idx === 1
                    ? 'pt-6 md:px-6 md:pt-0'
                    : 'pt-6 md:pl-6 md:pt-0'
                }
              >
                <p className="text-xs font-semibold text-[#7E22CE] tabular-nums">
                  {item.statLabel}
                </p>
                <h4 className="mt-1 text-base font-bold text-[#1E132B]">
                  {item.code}
                </h4>
                <p className="text-xs font-medium text-slate-500">
                  {item.fullName}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

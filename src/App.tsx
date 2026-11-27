// Komponen root aplikasi portofolio personal Adinda Natasya Firyal Syafiqa yang menyatukan seluruh modul halaman dan state modal.

import { useCallback, useMemo, useState } from 'react';
import { CareerTimeline } from './components/CareerTimeline';
import { ContactSection } from './components/ContactSection';
import { CredentialsAndVolunteer } from './components/CredentialsAndVolunteer';
import { FolderModal } from './components/FolderModal';
import { HeroSection } from './components/HeroSection';
import { ImpactMetrics } from './components/ImpactMetrics';
import { Navbar } from './components/Navbar';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ResumeModal } from './components/ResumeModal';
import {
  PORTFOLIO_PROJECTS,
  PROFILE_DATA,
  PortfolioCategoryId,
  PortfolioProject,
} from './config';

type FolderCategoryId = Exclude<PortfolioCategoryId, 'semua'>;

export default function App() {
  const [activeFolder, setActiveFolder] = useState<FolderCategoryId | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  const visibleProjects = useMemo(() => {
    if (!activeFolder) return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeFolder);
  }, [activeFolder]);

  const selectedProject: PortfolioProject | null = useMemo(() => {
    if (!selectedProjectId) return null;
    return PORTFOLIO_PROJECTS.find((p) => p.id === selectedProjectId) ?? null;
  }, [selectedProjectId]);

  const handleOpenProjectById = useCallback((projectId: string) => {
    const target = PORTFOLIO_PROJECTS.find((p) => p.id === projectId);
    if (target) {
      setActiveFolder(target.category);
    }
    setSelectedProjectId(projectId);
  }, []);

  const handleNavigateModal = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProjectId) return;
      const list =
        visibleProjects.length > 0 ? visibleProjects : PORTFOLIO_PROJECTS;
      const currentIndex = list.findIndex((p) => p.id === selectedProjectId);
      if (currentIndex === -1) return;

      const nextIndex =
        direction === 'next'
          ? (currentIndex + 1) % list.length
          : (currentIndex - 1 + list.length) % list.length;

      setSelectedProjectId(list[nextIndex].id);
    },
    [selectedProjectId, visibleProjects]
  );

  return (
    <div className="min-h-screen bg-[#FDFBFE] text-[#1E132B]">
      <div className="no-print">
        <Navbar />

        <main>
          <HeroSection
            onOpenProjectById={handleOpenProjectById}
            onOpenResume={() => setResumeOpen(true)}
          />

          <ImpactMetrics />

          <CareerTimeline />

          <PortfolioGallery
            activeFolder={activeFolder}
            onFolderSelect={setActiveFolder}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
          />

          <CredentialsAndVolunteer />

          <ContactSection />
        </main>

        <footer className="border-t border-purple-200/70 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p>
              © {new Date().getFullYear()} {PROFILE_DATA.fullName}.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="hover:text-[#7E22CE] hover:underline"
              >
                {PROFILE_DATA.email}
              </a>
              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#BE185D] hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>

      <FolderModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateModal}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

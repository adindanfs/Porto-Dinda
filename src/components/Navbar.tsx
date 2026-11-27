// Bilah navigasi atas tiga zona dengan palet dominan merah muda dan ungu.

import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE_DATA } from '../config';

const NAV_LINKS = [
  { href: '#dampak', label: 'Dampak' },
  { href: '#karier', label: 'Karier' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#kredensial', label: 'Kredensial' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-purple-200/70 bg-[#FDFBFE]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#1E132B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE] rounded-md"
        >
          {PROFILE_DATA.shortName}
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap py-2 transition-colors duration-150 hover:text-[#7E22CE] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#7E22CE] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6B21A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
          >
            Hubungi Adinda
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-white text-[#1E132B] transition-colors duration-150 hover:bg-purple-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-purple-100 bg-white px-4 py-4 md:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-slate-700 transition-colors duration-150 hover:bg-purple-50 hover:text-[#7E22CE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-[#7E22CE] px-4 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#6B21A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
            >
              Hubungi Adinda
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

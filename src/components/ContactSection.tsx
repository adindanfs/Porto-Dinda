// Modul kontak interaktif dengan palet merah muda dan ungu, tautan email, salin alamat, LinkedIn, dan lokasi.

import { Check, Copy, ExternalLink, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { PROFILE_DATA } from '../config';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-purple-200/70 bg-white p-6 sm:p-8 lg:p-10">
        <div className="max-w-2xl">
          <h2
            id="kontak-heading"
            className="text-2xl font-bold tracking-tight text-[#1E132B]"
          >
            Hubungi Adinda
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Terbuka untuk diskusi peran strategis, kolaborasi kampanye digital &amp; KOL, manajemen acara MICE, maupun ekosistem kompetensi nasional.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-purple-100 bg-[#F6EFF9] p-5">
            <p className="text-xs font-medium text-slate-600">
              Email Profesional
            </p>
            <p className="mt-1 break-all text-base font-bold text-[#1E132B]">
              {PROFILE_DATA.email}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#7E22CE] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#6B21A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Kirim Email
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-pink-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E132B] transition-colors duration-150 hover:bg-pink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    Email Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
                    Salin Email
                  </>
                )}
              </button>
            </div>
          </div>

          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[88px] items-center justify-between gap-3 rounded-xl border border-pink-200/80 bg-[#FDF2F8] p-5 transition-colors duration-150 hover:border-pink-300 hover:bg-[#FCE7F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E22CE]"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-600">
                Jaringan Profesional (LinkedIn)
              </p>
              <p className="mt-1 truncate text-base font-bold text-[#1E132B]">
                {PROFILE_DATA.linkedinHandle}
              </p>
            </div>
            <ExternalLink
              className="h-4 w-4 shrink-0 text-[#BE185D]"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-6 flex items-center gap-2.5 border-t border-purple-100 pt-5 text-sm text-slate-600">
          <MapPin
            className="h-4 w-4 shrink-0 text-[#BE185D]"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-[#1E132B]">
              {PROFILE_DATA.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

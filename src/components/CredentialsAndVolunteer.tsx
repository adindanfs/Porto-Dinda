// Bagian kredensial akademik, sertifikasi, kemampuan bahasa, keahlian teknis, dan relawan dengan palet merah muda dan ungu.

import { Award, GraduationCap, Languages, Users } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_DATA,
  LANGUAGE_PROFICIENCY,
  SKILL_CLUSTERS,
  VOLUNTEER_DATA,
} from '../config';

export function CredentialsAndVolunteer() {
  return (
    <section
      id="kredensial"
      aria-labelledby="kredensial-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div>
        <h2
          id="kredensial-heading"
          className="text-2xl font-bold tracking-tight text-[#1E132B]"
        >
          Sertifikasi, Kredensial &amp; Keahlian
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Latar belakang akademis Cum Laude, sertifikasi profesional resmi, kecakapan bahasa, dan kepemimpinan lapangan.
        </p>
      </div>

      {/* Pendidikan & Bahasa */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-purple-200/70 bg-white p-6 lg:col-span-7">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1E132B]">
            <GraduationCap className="h-4 w-4 text-[#7E22CE]" aria-hidden="true" />
            <h3>Pendidikan Akademis</h3>
          </div>

          <div className="mt-4 divide-y divide-purple-50">
            <div className="pb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-base font-bold text-[#1E132B]">
                  {EDUCATION_DATA.university.institution}
                </h4>
                <span className="text-xs font-semibold text-[#7E22CE] tabular-nums">
                  {EDUCATION_DATA.university.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {EDUCATION_DATA.university.degree} · {EDUCATION_DATA.university.major}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#BE185D] tabular-nums">
                IPK {EDUCATION_DATA.university.gpa} — {EDUCATION_DATA.university.honors}
              </p>
            </div>

            <div className="pt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-base font-semibold text-[#1E132B]">
                  {EDUCATION_DATA.highSchool.institution}
                </h4>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {EDUCATION_DATA.highSchool.period}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {EDUCATION_DATA.highSchool.major}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-purple-200/70 bg-white p-6 lg:col-span-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1E132B]">
            <Languages className="h-4 w-4 text-[#7E22CE]" aria-hidden="true" />
            <h3>Kemahiran Bahasa Inggris</h3>
          </div>

          <div className="mt-4 space-y-4">
            {LANGUAGE_PROFICIENCY.map((lang) => (
              <div
                key={lang.test}
                className="flex items-center justify-between gap-4 border-b border-purple-50 pb-4 last:border-b-0 last:pb-0"
              >
                <div>
                  <h4 className="text-sm font-bold text-[#1E132B]">
                    {lang.test}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-600">{lang.level}</p>
                </div>
                <span className="text-xl font-bold text-[#BE185D] tabular-nums">
                  {lang.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6 Sertifikasi Resmi */}
      <div className="mt-4 rounded-2xl border border-purple-200/70 bg-white p-6">
        <div className="flex items-center gap-2 text-sm font-bold text-[#1E132B]">
          <Award className="h-4 w-4 text-[#BE185D]" aria-hidden="true" />
          <h3>Matriks Sertifikasi Lisensi Resmi</h3>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={`${cert.title}-${cert.year}`}
              className="border-b border-purple-50 pb-3 sm:pb-4"
            >
              <p className="text-xs font-semibold text-[#7E22CE] tabular-nums">
                {cert.year} · {cert.issuer}
              </p>
              <h4 className="mt-1 text-sm font-bold text-[#1E132B]">
                {cert.title}
              </h4>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Gugus Keahlian Profesional */}
      <div className="mt-4 rounded-2xl border border-purple-200/70 bg-white p-6">
        <h3 className="text-sm font-bold text-[#1E132B]">
          Kerangka Keahlian Teknis
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CLUSTERS.map((cluster, idx) => (
            <div key={cluster.title}>
              <h4
                className={`text-sm font-bold ${
                  idx % 2 === 0 ? 'text-[#7E22CE]' : 'text-[#BE185D]'
                }`}
              >
                {cluster.title}
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600">
                {cluster.items.map((skill) => (
                  <li key={skill} className="leading-snug">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Kepemimpinan Relawan & Pengalaman Organisasi */}
      <div className="mt-8 rounded-2xl border border-purple-200/70 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-sm font-bold text-[#1E132B]">
          <Users className="h-4 w-4 text-[#BE185D]" aria-hidden="true" />
          <h3>Kepemimpinan Relawan &amp; Pengalaman Lapangan</h3>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#7E22CE] tabular-nums">
              {VOLUNTEER_DATA.asianGames.period}
            </p>
            <h4 className="mt-1 text-lg font-bold text-[#1E132B]">
              {VOLUNTEER_DATA.asianGames.title}
            </h4>
            <p className="text-sm font-medium text-slate-700">
              {VOLUNTEER_DATA.asianGames.role}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {VOLUNTEER_DATA.asianGames.summary}
            </p>
          </div>

          <div className="border-t border-purple-100 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h4 className="text-sm font-bold text-[#1E132B]">
              Liaison Officer &amp; Staff Registrasi Pameran Internasional
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {VOLUNTEER_DATA.exhibitions.map((ex) => (
                <div
                  key={ex.event}
                  className="border-b border-purple-50 pb-2.5"
                >
                  <p className="text-sm font-semibold text-[#1E132B]">
                    {ex.event}
                  </p>
                  <p className="text-xs text-slate-500">{ex.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

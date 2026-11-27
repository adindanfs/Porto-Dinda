// Pusat data terstruktur seluruh pengalaman kerja, portofolio folder, standar kompetensi, sertifikasi, dan kontak Adinda Natasya Firyal Syafiqa.

export type PortfolioCategoryId =
  | 'semua'
  | 'standar-kompetensi'
  | 'digital-marketing'
  | 'event-mice';

export type FolderTone = 'sky' | 'pink' | 'sage' | 'apricot' | 'lilac';

export interface ImpactMetric {
  id: string;
  targetNumber: number;
  suffix: string;
  displayValue: string;
  label: string;
  detail: string;
}

export interface CareerEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  isCurrent: boolean;
  highlightTag: string;
  responsibilities: string[];
}

export interface CompetencyBreakdownRow {
  year: string;
  items: {
    name: string;
    detail?: string;
    status: 'Selesai' | 'Berjalan';
  }[];
  role: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<PortfolioCategoryId, 'semua'>;
  categoryLabel: string;
  year: string;
  partner: string;
  platform: string;
  role: string;
  summary: string;
  outcome: string;
  folderTone: FolderTone;
  peekCards: {
    label: string;
    value: string;
  }[];
  breakdown?: {
    subtitle: string;
    rows: CompetencyBreakdownRow[];
  };
}

export interface CompetencyInstrument {
  code: string;
  fullName: string;
  description: string;
  statLabel: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface SkillCluster {
  title: string;
  items: string[];
}

export interface ExhibitionExperience {
  event: string;
  role: string;
  year?: string;
}

export const PROFILE_DATA = {
  fullName: 'Adinda Natasya Firyal Syafiqa',
  shortName: 'Adinda Natasya',
  roleTitle: 'Digital Marketing Specialist & Digital Competency Operations Professional',
  tagline: 'Turning Ideas into Impactful Digital Experiences.',
  aboutParagraphs: [
    'Halo! Saya Adinda Natasya — Digital Marketing Specialist dan lulusan MICE yang senang menghubungkan ide, audiens, dan teknologi. Perjalanan karir saya membentang dari produksi acara berskala besar hingga memimpin kampanye pemasaran media sosial resmi di Kemkomdigi.',
    'Berbekal latar belakang MICE dan pemasaran digital, saya terbiasa merancang strategi konten, negosiasi KOL, hingga efisiensi alur kerja digital di lingkungan yang serba cepat.',
  ],
  aboutClosingItalic:
    "When I'm not crafting social media campaigns, I'm exploring AI-driven workflows to transform digital ecosystems.",
  email: 'adinda.natas@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/adinda-natasya-firyal/',
  linkedinHandle: 'linkedin.com/in/adinda-natasya-firyal',
  location: 'Jakarta & Depok, Indonesia',
  workModes: 'Hybrid, On-site, maupun Remote',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'impressions',
    targetNumber: 38,
    suffix: 'M+',
    displayValue: '38M+',
    label: 'Impresi Media Sosial',
    detail:
      'Saluran resmi program Digital Talent Scholarship (Komdigi) mencakup Instagram, TikTok, X, LinkedIn, dan Facebook.',
  },
  {
    id: 'engagement',
    targetNumber: 860,
    suffix: 'k+',
    displayValue: '860k+',
    label: 'Total Engagement',
    detail:
      'Interaksi audiens lintas platform selama 2 tahun pengelolaan konten digital nasional.',
  },
  {
    id: 'acquisition',
    targetNumber: 330,
    suffix: 'k+',
    displayValue: '330k+',
    label: 'Total Akuisisi Peserta',
    detail:
      '100k+ peserta pelatihan digital pada 2023 dan 230k+ peserta pada tahun 2024.',
  },
  {
    id: 'schemes',
    targetNumber: 504,
    suffix: '',
    displayValue: '504',
    label: 'Skema & Okupasi Sertifikasi',
    detail:
      'Penyelarasan skema sertifikasi nasional bersama 7 dokumen SKKNI dan 7 dokumen PON sektor digital.',
  },
  {
    id: 'kol',
    targetNumber: 316,
    suffix: '+',
    displayValue: '316+',
    label: 'KOL & 10+ Kampanye',
    detail:
      'Penyelarasan influencer, negosiasi, hingga eksekusi kampanye merek nasional dan program pemerintah.',
  },
  {
    id: 'followers',
    targetNumber: 200,
    suffix: 'k+',
    displayValue: '200k+',
    label: 'Pertumbuhan Pengikut Baru',
    detail:
      'Pertumbuhan organik pengikut lintas 5 kanal media sosial program beasiswa digital nasional.',
  },
];

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    id: 'komdigi-competency',
    role: 'Penata Layanan Operasional — Tim Standar Kompetensi',
    organization: 'Kementerian Komunikasi dan Digital (Komdigi) Indonesia',
    period: '2025 – Sekarang',
    isCurrent: true,
    highlightTag: 'Standar Kompetensi & AI (OCCUPAI)',
    responsibilities: [
      'Mengoordinasikan pengembangan dan penyelarasan 504 skema sertifikasi kompetensi, 7 dokumen Peta Okupasi Nasional (PON), dan 7 dokumen Standar Kompetensi Kerja Nasional Indonesia (SKKNI) di sektor digital, komunikasi, dan telekomunikasi.',
      'Melakukan analisis okupasi dan kompetensi untuk mendukung penyusunan serta penyempurnaan standar kompetensi nasional dan skema sertifikasi.',
      'Memfasilitasi koordinasi pemangku kepentingan, penyusunan dokumentasi teknis, dan perumusan kebijakan terkait ekosistem kompetensi digital Indonesia.',
      'Mengeksplorasi otomatisasi alur kerja berbasis kecerdasan buatan (AI-driven workflow automation) untuk meningkatkan efisiensi operasional dalam proses standarisasi kompetensi.',
      'Berkontribusi aktif dalam perancangan konsep OCCUPAI, sebuah platform berbasis AI untuk pemetaan okupasi nasional dan pengembangan KKNI yang memanfaatkan analisis tren pekerjaan berbasis AI, identifikasi kompetensi, dan rekomendasi tingkat kualifikasi.',
    ],
  },
  {
    id: 'komdigi-marketing',
    role: 'Digital Marketing Specialist',
    organization: 'Kementerian Komunikasi dan Digital (Komdigi) Indonesia',
    period: 'April 2022 - Desember 2024',
    isCurrent: false,
    highlightTag: 'Digital Talent Scholarship · 38M+ Impresi',
    responsibilities: [
      'Mengelola pemasaran media sosial end-to-end untuk program Digital Talent Scholarship, mencakup penyusunan strategi konten, penetapan content pillar, penulisan copywriter, penjagaan brand voice & tone, hingga laporan bulanan dan wawasan analitis.',
      'Memimpin operasional 5 saluran media sosial resmi: Instagram, TikTok, Twitter/X, LinkedIn, dan Facebook.',
      'Merencanakan, mengelola, dan mengeksekusi acara komunitas digital untuk memperkuat hubungan dengan para peserta pelatihan.',
    ],
  },
  {
    id: 'kol-freelance',
    role: 'KOL Specialist (Freelance)',
    organization: 'Independen / Freelance',
    period: 'November 2021 – Maret 2022',
    isCurrent: false,
    highlightTag: '100+ KOL/bulan · Kanzler, Alpha Investasi, ChompChomp',
    responsibilities: [
      'Memimpin proses KOL listing & selection, penyusunan pitch deck, negosiasi, pembuatan brief, penetapan garis waktu kampanye, hingga penyajian laporan performa ke klien.',
      'Mengelola hingga 5 kampanye dengan lebih dari 100 KOL dalam satu bulan untuk berbagai merek ternama seperti Kanzler, Alpha Investasi, ChompChomp, HOCL+, dan Macbear.',
    ],
  },
  {
    id: 'kemenparekraf-mice',
    role: 'Promosi dan Pendukungan MICE Intern',
    organization: 'Kementerian Pariwisata dan Ekonomi Kreatif (Kemenparekraf)',
    period: 'November 2020 – Januari 2021',
    isCurrent: false,
    highlightTag: 'Pameran ICTM · 100 Pemangku Kepentingan',
    responsibilities: [
      'Terlibat langsung dalam pelaksanaan pameran Indonesia Corporate Travel and MICE (ICTM) yang mempertemukan 100 pemangku kepentingan industri pariwisata dan MICE untuk mendorong penetrasi penjualan.',
      'Mengelola operasional lapangan, dokumentasi teknis, penyusunan Minutes of Meeting (MoM), serta koordinasi komunikasi dengan penyelenggara acara.',
    ],
  },
  {
    id: 'keren-ent-intern',
    role: 'Digital Marketing Intern',
    organization: 'PT Keren Entertainment Indonesia',
    period: 'Agustus 2020 – Oktober 2020',
    isCurrent: false,
    highlightTag: 'TechMINAR · >1.500 Peserta dalam 3 Bulan',
    responsibilities: [
      'Merancang strategi promosi untuk serial webinar TechMINAR yang diadakan dua kali seminggu, berhasil mengakuisisi lebih dari 1.500 peserta dalam kurun waktu 3 bulan.',
      'Mengelola pemasaran konten Facebook dan membangun basis data komunitas guna meningkatkan partisipasi peserta acara.',
    ],
  },
];

export const COMPETENCY_INSTRUMENTS: CompetencyInstrument[] = [
  {
    code: 'SKKNI',
    fullName: 'Standar Kompetensi Kerja Nasional Indonesia',
    description:
      'Rumusan kemampuan kerja yang mencakup aspek pengetahuan, keterampilan, dan sikap kerja yang relevan dengan pelaksanaan tugas dan syarat jabatan di industri.',
    statLabel: '7 Dokumen (2025–2026)',
  },
  {
    code: 'PON',
    fullName: 'Peta Okupasi Nasional',
    description:
      'Pemetaan struktur jabatan dan jenjang kualifikasi kerja dalam suatu sektor industri sebagai acuan pengembangan karier, pendidikan, dan pelatihan.',
    statLabel: '7 Dokumen (2025–2026)',
  },
  {
    code: 'Skema Sertifikasi',
    fullName: 'Skema Sertifikasi Nasional',
    description:
      'Paket kompetensi spesifik yang diturunkan dari SKKNI dan PON sebagai acuan resmi uji kompetensi untuk menyatakan seorang tenaga kerja kompeten di bidangnya.',
    statLabel: '504 Skema & Okupasi',
  },
];

export interface BigFolderCategory {
  id: Exclude<PortfolioCategoryId, 'semua'>;
  title: string;
  subtitle: string;
  folderTone: FolderTone;
  period: string;
  peekCards: { label: string; value: string }[];
}

export const PORTFOLIO_FOLDERS: BigFolderCategory[] = [
  {
    id: 'standar-kompetensi',
    title: 'Standar Kompetensi & AI',
    subtitle:
      'SKKNI, Peta Okupasi Nasional (PON), Skema Sertifikasi Nasional, dan Konsep Platform OCCUPAI.',
    folderTone: 'lilac',
    period: '2025–2026',
    peekCards: [
      { label: 'Skema Nasional', value: '504 Skema/Okupasi' },
      { label: 'Dokumen Resmi', value: '7 SKKNI · 7 PON' },
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & KOL',
    subtitle:
      'Kampanye media sosial nasional Komdigi dan pengelolaan KOL untuk berbagai merek.',
    folderTone: 'pink',
    period: '2021–2024',
    peekCards: [
      { label: 'Media Sosial DTS', value: '38M+ Impresi' },
      { label: 'Kolaborasi', value: '316+ KOL' },
    ],
  },
  {
    id: 'event-mice',
    title: 'Event & MICE Management',
    subtitle:
      'Festival SDM Digital, roadshow multi-kota, pameran industri ICTM, webinar, hingga virtual event.',
    folderTone: 'apricot',
    period: '2020–2024',
    peekCards: [
      { label: 'Proyek Event', value: '11 Acara & MICE' },
      { label: 'Skala', value: 'Multi-Kota & Nasional' },
    ],
  },
];

export const PORTFOLIO_FILTERS: {
  id: PortfolioCategoryId;
  label: string;
}[] = [
  { id: 'semua', label: 'Semua Proyek' },
  { id: 'standar-kompetensi', label: 'Standar Kompetensi & AI' },
  { id: 'digital-marketing', label: 'Digital Marketing & KOL' },
  { id: 'event-mice', label: 'Event & MICE Management' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'skema-sertifikasi-nasional',
    title: 'Pengembangan Skema Sertifikasi Nasional Sektor Digital',
    shortTitle: 'Skema Sertifikasi Nasional',
    category: 'standar-kompetensi',
    categoryLabel: 'Standar Kompetensi & AI',
    year: '2026',
    partner: 'Kementerian Komunikasi dan Digital (Komdigi)',
    platform: 'Sertifikasi Nasional',
    role: 'Lead PIC & Anggota Komite Penyusun',
    summary:
      'Mengoordinasikan penyusunan dan penyelarasan skema sertifikasi nasional sektor digital yang mencakup TIK (159 Skema), Komunikasi (263 Okupasi), Telekomunikasi (55 Okupasi), Perlindungan Data Pribadi (15 Okupasi), dan ASN Digital (12 Okupasi).',
    outcome:
      'Berhasil menyusun dan menyelaraskan total 504 skema & okupasi sebagai acuan resmi uji kompetensi kerja nasional.',
    folderTone: 'sky',
    peekCards: [
      { label: 'Total Cakupan', value: '504 Skema/Okupasi' },
      { label: 'TIK (Selesai)', value: '159 Skema' },
      { label: 'Komunikasi', value: '263 Okupasi' },
    ],
    breakdown: {
      subtitle: 'Rincian 5 Bidang Skema Sertifikasi Nasional Tahun 2026 (Total 504 Skema & Okupasi)',
      rows: [
        {
          year: '2026',
          role: 'Lead PIC & Anggota Komite Penyusun',
          items: [
            { name: 'TIK', detail: '159 Skema', status: 'Selesai' },
            { name: 'Komunikasi', detail: '263 Okupasi', status: 'Berjalan' },
            { name: 'Telekomunikasi', detail: '55 Okupasi', status: 'Berjalan' },
            { name: 'Perlindungan Data Pribadi', detail: '15 Okupasi', status: 'Berjalan' },
            { name: 'ASN Digital', detail: '12 Okupasi', status: 'Berjalan' },
          ],
        },
      ],
    },
  },
  {
    id: 'peta-okupasi-nasional',
    title: 'Perumusan Peta Okupasi Nasional (PON) Sektor Digital & Kominfo',
    shortTitle: 'Peta Okupasi Nasional (PON)',
    category: 'standar-kompetensi',
    categoryLabel: 'Standar Kompetensi & AI',
    year: '2025–2026',
    partner: 'Kementerian Komunikasi dan Digital (Komdigi)',
    platform: 'Peta Okupasi Nasional',
    role: 'Anggota Komite Penyusun',
    summary:
      'Memetakan struktur jabatan dan jenjang kualifikasi kerja untuk bidang ASN Digital, Komunikasi, Teknik Informatika/Informasi dan Komunikasi, Perlindungan Data Pribadi, dan Telekomunikasi.',
    outcome:
      'Penyelesaian 7 dokumen Peta Okupasi Nasional sebagai acuan resmi pengembangan karier dan pelatihan digital nasional.',
    folderTone: 'sage',
    peekCards: [
      { label: 'Total Dokumen', value: '7 Dokumen PON' },
      { label: 'PON 2026', value: '3 Bidang Selesai' },
      { label: 'PON 2025', value: '4 Bidang Selesai' },
    ],
    breakdown: {
      subtitle: 'Rincian 7 Dokumen Peta Okupasi Nasional (2025–2026)',
      rows: [
        {
          year: '2026',
          role: 'Anggota Komite Penyusun',
          items: [
            { name: 'Aparatur Sipil Negara (ASN) Digital', status: 'Selesai' },
            { name: 'Komunikasi', status: 'Selesai' },
            { name: 'Teknik Informatika dan Komunikasi', status: 'Selesai' },
          ],
        },
        {
          year: '2025',
          role: 'Anggota Komite Penyusun',
          items: [
            { name: 'Komunikasi', status: 'Selesai' },
            { name: 'Perlindungan Data Pribadi', status: 'Selesai' },
            { name: 'Telekomunikasi', status: 'Selesai' },
            { name: 'Teknik Informasi dan Komunikasi', status: 'Selesai' },
          ],
        },
      ],
    },
  },
  {
    id: 'skkni-digital-telco',
    title: 'Penyusunan SKKNI Bidang Digital & Telekomunikasi',
    shortTitle: 'Dokumen SKKNI Nasional',
    category: 'standar-kompetensi',
    categoryLabel: 'Standar Kompetensi & AI',
    year: '2025–2026',
    partner: 'Kementerian Komunikasi dan Digital (Komdigi)',
    platform: 'Standar Nasional (SKKNI)',
    role: 'Anggota Komite Penyusun',
    summary:
      'Merumuskan standar kemampuan kerja (pengetahuan, keterampilan, sikap kerja) untuk bidang ICT Project Manager, Data Center, Pos & Kurir (2026) serta Desain Komunikasi Visual, IoT, IT Service Management, dan Pengujian Perangkat & Kalibrasi Telekomunikasi (2025).',
    outcome:
      'Penetapan 7 dokumen SKKNI resmi sebagai standar kualifikasi tenaga kerja dan kurikulum pelatihan industri digital.',
    folderTone: 'apricot',
    peekCards: [
      { label: 'Total Dokumen', value: '7 Dokumen SKKNI' },
      { label: 'SKKNI 2026', value: '3 Bidang Selesai' },
      { label: 'SKKNI 2025', value: '4 Bidang Selesai' },
    ],
    breakdown: {
      subtitle: 'Rincian 7 Dokumen SKKNI (2025–2026)',
      rows: [
        {
          year: '2026',
          role: 'Anggota Komite Penyusun',
          items: [
            { name: 'ICT Project Manager', status: 'Selesai' },
            { name: 'Data Center', status: 'Selesai' },
            { name: 'Pos dan Kurir', status: 'Selesai' },
          ],
        },
        {
          year: '2025',
          role: 'Anggota Komite Penyusun',
          items: [
            { name: 'Desain Komunikasi Visual', status: 'Selesai' },
            { name: 'Internet of Things (IoT)', status: 'Selesai' },
            { name: 'Manajemen Layanan Teknologi Informasi', status: 'Selesai' },
            { name: 'Pengujian Perangkat & Kalibrasi Alat Ukur Telekomunikasi', status: 'Selesai' },
          ],
        },
      ],
    },
  },
  {
    id: 'occupai-platform',
    title: 'Pengembangan Konsep Platform OCCUPAI',
    shortTitle: 'Konsep Platform OCCUPAI',
    category: 'standar-kompetensi',
    categoryLabel: 'Standar Kompetensi & AI',
    year: '2025–2026',
    partner: 'Kementerian Komunikasi dan Digital (Komdigi)',
    platform: 'System Architecture Concept (AI & Competency)',
    role: 'Konseptor & Tim Standar Kompetensi',
    summary:
      'Perancangan konsep platform berbasis kecerdasan buatan (AI) untuk otomatisasi pemetaan okupasi nasional, analisis tren pekerjaan dan kualifikasi digital, identifikasi unit kompetensi, serta rekomendasi level KKNI.',
    outcome:
      'Meningkatkan efisiensi alur kerja pengolahan standar kompetensi dan integrasi peta kerja digital Indonesia.',
    folderTone: 'lilac',
    peekCards: [
      { label: 'Fokus Teknologi', value: 'AI Trend & KKNI' },
      { label: 'Fungsi Utama', value: 'Pemetaan Okupasi' },
    ],
  },
  {
    id: 'jadi-jagoan-digital',
    title: '#JadiJagoanDigital Campaign',
    shortTitle: '#JadiJagoanDigital',
    category: 'digital-marketing',
    categoryLabel: 'Digital Marketing & KOL',
    year: '2022–2024',
    partner: 'Program Digital Talent Scholarship (Komdigi)',
    platform: 'Instagram & TikTok',
    role: 'Digital Marketing Specialist',
    summary:
      'Kampanye edukasi beasiswa digital nasional menggunakan narasi konten kreatif yang relevan dengan audiens muda. Melibatkan 10–17+ KOL papan atas termasuk Kuy Entertainment, Shania Junianatha, dan Baldtwins.',
    outcome:
      'Peningkatan brand recall, jangkauan impresi puluhan juta (bagian dari 38M+ impresi), serta lonjakan akuisisi peserta pelatihan digital nasional.',
    folderTone: 'pink',
    peekCards: [
      { label: 'KOL Terlibat', value: '10–17+ Top KOL' },
      { label: 'Kanal Utama', value: 'IG & TikTok' },
    ],
  },
  {
    id: 'kanzler-campaign',
    title: 'Kanzler Crispy Chicken Nugget Campaign',
    shortTitle: 'Kanzler Crispy Nugget',
    category: 'digital-marketing',
    categoryLabel: 'Digital Marketing & KOL',
    year: '2021–2022',
    partner: 'Kanzler (Freelance)',
    platform: 'Instagram Reels & Stories',
    role: 'KOL Specialist',
    summary:
      'Kampanye parenting & lifestyle untuk mengedukasi variasi menu keluarga praktis dengan menggerakkan 30–47 KOL pilihan, termasuk Yunita Triyana dan Anaz Siantar, mulai dari seleksi hingga laporan performa.',
    outcome:
      'Mendorong lonjakan penjualan e-commerce dan keterlibatan komunitas keluarga secara masif.',
    folderTone: 'apricot',
    peekCards: [
      { label: 'Skala KOL', value: '30–47 KOL' },
      { label: 'Format', value: 'IG Reels & Stories' },
    ],
  },
  {
    id: 'chompchomp-hocl',
    title: 'ChompChomp & HOCL+ Campaigns',
    shortTitle: 'ChompChomp & HOCL+',
    category: 'digital-marketing',
    categoryLabel: 'Digital Marketing & KOL',
    year: '2021–2022',
    partner: 'ChompChomp & HOCL+ (Freelance)',
    platform: 'TikTok & Instagram',
    role: 'KOL Specialist',
    summary:
      'Mengeksekusi kampanye kuliner Roti Bakar Challenge bersama 23 KOL TikTok untuk ChompChomp serta kampanye edukasi kebersihan keluarga bersama 14 KOL untuk HOCL+.',
    outcome:
      'Membangun kesadaran merek (brand awareness) dan mendorong konversi penjualan produk ritel.',
    folderTone: 'sky',
    peekCards: [
      { label: 'ChompChomp', value: '23 KOL TikTok' },
      { label: 'HOCL+', value: '14 KOL Keluarga' },
    ],
  },
  {
    id: 'festival-sdm-digital-2024',
    title: 'Festival SDM Digital 2024',
    shortTitle: 'Festival SDM Digital 2024',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2024',
    partner: 'Kementerian Komunikasi dan Digital (Komdigi)',
    platform: 'Acara Publik & Komunitas Digital',
    role: 'Tim Digital Talent Scholarship (Komdigi)',
    summary:
      'Terlibat dalam perencanaan, koordinasi, serta dukungan promosi dan eksekusi acara Festival SDM Digital 2024 guna mempertemukan talenta digital nasional dengan ekosistem industri dan pelatihan.',
    outcome:
      'Memperkuat keterlibatan komunitas talenta digital dan eksposur program pengembangan SDM digital nasional.',
    folderTone: 'sage',
    peekCards: [
      { label: 'Penyelenggara', value: 'Komdigi' },
      { label: 'Tahun', value: '2024' },
    ],
  },
  {
    id: 'digitalent-after-class-2023',
    title: 'Digitalent After Class 2023 di 5 Kota',
    shortTitle: 'Digitalent After Class 2023',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2023',
    partner: 'Program Digital Talent Scholarship (Komdigi)',
    platform: 'Roadshow Komunitas · 5 Kota',
    role: 'Digital Marketing & Community Event',
    summary:
      'Merencanakan, mengelola, dan mengeksekusi rangkaian acara komunitas luring Digitalent After Class 2023 di 5 kota untuk memperkuat hubungan antara peserta pelatihan dan alumni Digital Talent Scholarship.',
    outcome:
      'Terbangunnya interaksi langsung antara peserta pelatihan dan ekosistem komunitas digital di 5 kota pelaksana.',
    folderTone: 'sky',
    peekCards: [
      { label: 'Cakupan', value: '5 Kota' },
      { label: 'Program', value: 'Komunitas DTS' },
    ],
  },
  {
    id: 'digiers-day-2023',
    title: 'Digiers Day 2023',
    shortTitle: 'Digiers Day 2023',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2023',
    partner: 'Program Digital Talent Scholarship (Komdigi)',
    platform: 'Acara Komunitas Digital',
    role: 'Digital Marketing & Community Event',
    summary:
      'Mengelola perencanaan acara komunitas, komunikasi peserta, dan aktivasi Digiers Day 2023 guna mempererat keterlibatan antarpeserta dan alumni program Digital Talent Scholarship.',
    outcome:
      'Mendukung retensi komunitas aktif dan partisipasi berkelanjutan peserta program DTS sepanjang tahun 2023.',
    folderTone: 'apricot',
    peekCards: [
      { label: 'Format', value: 'Community Event' },
      { label: 'Tahun', value: '2023' },
    ],
  },
  {
    id: 'digiers-day-2022',
    title: 'Digiers Day 2022',
    shortTitle: 'Digiers Day 2022',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2022',
    partner: 'Program Digital Talent Scholarship (Komdigi)',
    platform: 'Acara Komunitas Digital',
    role: 'Digital Marketing & Community Event',
    summary:
      'Menyiapkan strategi publikasi, alur komunikasi audiens, dan eksekusi acara komunitas Digiers Day 2022 bersama tim Digital Talent Scholarship Komdigi.',
    outcome:
      'Menjadi wadah temu komunitas resmi untuk memperluas keterlibatan alumni dan peserta pelatihan DTS.',
    folderTone: 'pink',
    peekCards: [
      { label: 'Format', value: 'Community Event' },
      { label: 'Tahun', value: '2022' },
    ],
  },
  {
    id: 'sosialisasi-dts-3-kota',
    title: 'Sosialisasi DTS di 3 Kota',
    shortTitle: 'Sosialisasi DTS di 3 Kota',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2022–2024',
    partner: 'Program Digital Talent Scholarship (Komdigi)',
    platform: 'Sosialisasi Luring · 3 Kota',
    role: 'Digital Marketing & Event Operations',
    summary:
      'Mengoordinasikan kegiatan sosialisasi program beasiswa pelatihan Digital Talent Scholarship secara langsung di 3 kota guna memperluas jangkauan informasi ke calon peserta di daerah.',
    outcome:
      'Mendorong pemahaman program dan partisipasi pendaftar pelatihan digital dari tiga wilayah pelaksana.',
    folderTone: 'lilac',
    peekCards: [
      { label: 'Cakupan', value: '3 Kota' },
      { label: 'Program', value: 'Sosialisasi DTS' },
    ],
  },
  {
    id: 'ictm-kemenparekraf',
    title: 'ICTM (Indonesia Corporate Travel and MICE)',
    shortTitle: 'ICTM · Kemenparekraf',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2020–2021',
    partner: 'Kementerian Pariwisata dan Ekonomi Kreatif (Kemenparekraf)',
    platform: 'Pameran Industri Pariwisata & MICE',
    role: 'Promosi dan Pendukungan MICE Intern',
    summary:
      'Terlibat langsung dalam pelaksanaan pameran Indonesia Corporate Travel and MICE (ICTM) yang mempertemukan 100 pemangku kepentingan industri pariwisata dan MICE, meliputi operasional lapangan, dokumentasi teknis, penyusunan Minutes of Meeting (MoM), dan koordinasi penyelenggara.',
    outcome:
      'Mendukung kelancaran operasional pameran dan pertemuan bisnis 100 pemangku kepentingan industri pariwisata dan MICE.',
    folderTone: 'sky',
    peekCards: [
      { label: 'Skala', value: '100 Pemangku Kepentingan' },
      { label: 'Institusi', value: 'Kemenparekraf' },
    ],
  },
  {
    id: 'techminar-webinars',
    title: 'TechMINAR - Webinars',
    shortTitle: 'TechMINAR - Webinars',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2020',
    partner: 'PT Keren Entertainment Indonesia',
    platform: 'Serial Webinar Daring (2x Seminggu)',
    role: 'Digital Marketing Intern',
    summary:
      'Merancang strategi promosi untuk serial webinar TechMINAR yang diadakan dua kali seminggu, mengelola pemasaran konten Facebook, dan membangun basis data komunitas guna meningkatkan partisipasi acara.',
    outcome:
      'Berhasil mengakuisisi lebih dari 1.500 peserta dalam kurun waktu 3 bulan.',
    folderTone: 'apricot',
    peekCards: [
      { label: 'Akuisisi', value: '>1.500 Peserta' },
      { label: 'Frekuensi', value: '2x Seminggu · 3 Bulan' },
    ],
  },
  {
    id: 'san-finance-38',
    title: 'Virtual Stage SAN Finance 38th Anniversary',
    shortTitle: 'SAN Finance 38th Virtual',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2021',
    partner: 'PT Surya Artha Nusantara Finance',
    platform: 'Live Streaming & Virtual Stage',
    role: 'Asisten Project Officer',
    summary:
      'Mendampingi perencanaan dan operasional perayaan ulang tahun perusahaan ke-38 secara virtual, meliputi pengawasan desain virtual stage, koordinasi teknis gladi resik, dan penyetelan sistem live stream.',
    outcome:
      'Pelaksanaan acara virtual berjalan lancar tanpa hambatan teknis bagi seluruh karyawan di tingkat nasional.',
    folderTone: 'sage',
    peekCards: [
      { label: 'Peran', value: 'Asisten Project Officer' },
      { label: 'Cakupan', value: 'Virtual Stage & Stream' },
    ],
  },
  {
    id: 'rups-delta-djakarta',
    title: 'RUPS PT Delta Djakarta Tbk',
    shortTitle: 'RUPS PT Delta Djakarta',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2021',
    partner: 'PT Delta Djakarta Tbk',
    platform: 'Live Streaming Site Operations',
    role: 'Staff Operasional Live Streaming',
    summary:
      'Menangani operasional teknis live streaming di lokasi acara untuk Rapat Umum Pemegang Saham (RUPS) tahunan dan luar biasa dengan standar protokol korporat tinggi.',
    outcome:
      'Transmisi video real-time berkualitas tinggi bagi para pemegang saham dan jajaran direksi.',
    folderTone: 'sky',
    peekCards: [
      { label: 'Jenis Acara', value: 'RUPS Tahunan & LB' },
      { label: 'Fokus', value: 'Site Live Operations' },
    ],
  },
  {
    id: 'semnas-riset-pnj',
    title: 'Seminar Nasional Riset Terapan ke-9',
    shortTitle: 'Semnas Riset Terapan ke-9',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2020',
    partner: 'Politeknik Negeri Jakarta',
    platform: 'Zoom Webinar Platform',
    role: 'Production Division Lead',
    summary:
      'Memimpin divisi produksi untuk webinar nasional dengan mengoordinasikan 9 anggota tim lintas 3 subdivisi serta mengamankan dukungan sponsor lisensi Zoom berkapasitas 500 peserta.',
    outcome:
      'Kelancaran penyelenggaraan acara dengan 120 peserta terdaftar dan tingkat kepuasan pemateri akademis yang tinggi.',
    folderTone: 'lilac',
    peekCards: [
      { label: 'Tim Produksi', value: '9 Anggota · 3 Subdivisi' },
      { label: 'Peserta', value: '120 Terdaftar' },
    ],
  },
  {
    id: 'pajamice-incentive',
    title: 'PajaMICE Party Incentive Travel',
    shortTitle: 'PajaMICE Incentive Travel',
    category: 'event-mice',
    categoryLabel: 'Event & MICE Management',
    year: '2020',
    partner: 'PNJ MICE Program',
    platform: 'Offline Event & Branding',
    role: 'Project Officer',
    summary:
      'Memimpin perencanaan perjalanan insentif menyeluruh untuk 60 peserta, mulai dari perancangan konsep tema, dekorasi, rundown, manajemen akomodasi, hingga penganggaran keuangan acara.',
    outcome:
      'Eksekusi perjalanan insentif yang memenuhi seluruh standar kualifikasi manajemen MICE.',
    folderTone: 'pink',
    peekCards: [
      { label: 'Skala', value: '60 Peserta' },
      { label: 'Peran', value: 'Project Officer' },
    ],
  },
];

export const EDUCATION_DATA = {
  university: {
    institution: 'Politeknik Negeri Jakarta (PNJ)',
    degree: 'Sarjana Terapan Pariwisata (S.Tr.Par.)',
    major: 'Konsentrasi Meeting, Incentive, Conference, and Exhibition (MICE) / Event Management',
    period: '2017 – 2021',
    gpa: '3.58 / 4.00',
    honors: 'Yudisium Cum Laude dengan Kehormatan',
  },
  highSchool: {
    institution: 'SMAN 6 Depok',
    major: 'Jurusan Ilmu Pengetahuan Alam (IPA)',
    period: '2014 – 2017',
  },
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Google Digital Marketing & E-Commerce',
    issuer: 'Google',
    year: '2024',
  },
  {
    title: 'Digital Copywriting',
    issuer: 'Digital Talent Scholarship Komdigi',
    year: '2024',
  },
  {
    title: 'Content Creation Guidelines',
    issuer: 'Digital Talent Scholarship Komdigi',
    year: '2023',
  },
  {
    title: 'Digital Marketing Mastery',
    issuer: 'Hacktiv8',
    year: '2023',
  },
  {
    title: 'Intro to Digital Marketing',
    issuer: 'RevoU',
    year: '2022',
  },
  {
    title: 'Certified Liaison Officer',
    issuer: 'Lembaga Sertifikasi Profesi (LSP MICE)',
    year: '2019',
  },
];

export const LANGUAGE_PROFICIENCY = [
  {
    test: 'EF SET English Certificate',
    score: '72 / 100',
    level: 'Setara C2 Proficient',
  },
  {
    test: 'TOEFL ITP',
    score: '577/677',
    level: 'Setara C1 Advanced',
  },
];

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    title: 'Digital Strategy & Social Media',
    items: [
      'Social Media End-to-End Management',
      'Short Video Content Marketing',
      'Performance Marketing',
      'Copywriting',
      'Brand Voice Maintenance',
    ],
  },
  {
    title: 'KOL & Influencer Operations',
    items: [
      'KOL Scouting & Listing',
      'Campaign Pitch Deck Creation',
      'Rate Negotiation',
      'Brief Distribution',
      'Content Quality Control',
    ],
  },
  {
    title: 'AI & Digital Ecosystem',
    items: [
      'AI-Powered Platform Conceptualization (OCCUPAI)',
      'AI Workflow Automation',
      'Occupational Mapping',
      'Digital Competency Standardization (SKKNI / KKNI)',
    ],
  },
  {
    title: 'Event & MICE Management',
    items: [
      'Hybrid & Virtual Event Setup',
      'Live Streaming Production',
      'Budgeting & Rundown Development',
      'Liaison Officer Management',
    ],
  },
];

export const VOLUNTEER_DATA = {
  asianGames: {
    title: 'FiveCurrents for ASIAN GAMES 2018',
    role: 'Audio & Communication Staff Volunteer',
    period: 'Juni 2018 – September 2018',
    summary:
      'Mengelola dan mendistribusikan perangkat audio komunikasi untuk 4.500 pengisi acara Upacara Pembukaan dan 1.500 pengisi acara Upacara Penutupan Asian Games 2018, termasuk gladi resik intensif selama 2 minggu.',
  },
  exhibitions: [
    { event: 'Trade Expo Indonesia (TEI) 2019', role: 'Liaison Officer' },
    { event: 'Indonesia International Auto Parts Accessories (IIAPA) 2019', role: 'Registration Staff' },
    { event: 'Festival Jajanan Bango', role: 'Liaison Officer' },
    { event: 'Indonesia International Furniture Expo (IFEX) 2018', role: 'Liaison Officer' },
    { event: 'Kongres Kebudayaan Indonesia 2018', role: 'Liaison Officer' },
    { event: 'Concrete Show South East Asia 2018', role: 'Registration Staff' },
  ] as ExhibitionExperience[],
};

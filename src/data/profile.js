// Semua isi portofolio diambil dari sini. Edit di satu tempat saja.

export const profile = {
  name: 'M Farhan Arta Wibowo',
  firstLine: 'M Farhan',
  lastLine: 'Arta Wibowo',
  shortName: 'Farhan Arta Wibowo',
  location: 'Palembang, Sumatera Selatan',
  email: 'mfarhanaw71@gmail.com',
  github: 'https://github.com/mfarhanaw71',
  githubHandle: 'mfarhanaw71',
  photo: '/farhanboy.jpeg',
  // Teks yang berganti-ganti di Hero (efek ketik)
  roles: ['Development', 'React & Laravel', 'Mahasiswa Manajemen Informatika'],
  heroText:
    'Mahasiswa D3 Manajemen Informatika Universitas Sriwijaya yang antusias di dunia development. Aku membangun website untuk organisasi dan acara kampus dengan React JS dan Laravel, dan terbiasa memecahkan masalah dengan teliti serta cepat beradaptasi.',
  aboutParagraphs: [
    'Saya mahasiswa **Manajemen Informatika** di Fakultas Ilmu Komputer, Universitas Sriwijaya, yang antusias di bidang web development dan teknologi. Saya aktif mengikuti berbagai kegiatan pengembangan diri, terbiasa menganalisis masalah, dan cepat beradaptasi dengan lingkungan baru.',
    'Di BEM Fasilkom UNSRI saya membangun website organisasi dengan **React JS dan Laravel**, lalu berlanjut ke website PKKMB dan Technology Euphoria. Selain menulis kode, saya terbiasa bekerja dalam tim dan memastikan sisi teknis acara berjalan lancar.',
  ],
};

export const education = {
  faculty: 'Fakultas Ilmu Komputer',
  school: 'Universitas Sriwijaya',
  program: 'D3 Manajemen Informatika',
  gpa: '3,87',
};

export const experience = [
  {
    role: 'Staf Pengembangan Teknologi Informasi (PTI)',
    org: 'BEM Fasilkom UNSRI',
    period: '2025 – 2026',
    kind: 'work',
    points: [
      'Membangun website BEM Fasilkom UNSRI 2026 dengan front end React JS dan back end Laravel.',
      'Mengembangkan website IlkomNews dan Saran dan Aspirasi (SAPA).',
      'Memelihara dan memperbarui website sesuai kebutuhan organisasi.',
    ],
  },
  {
    role: 'Anggota Tim Developer',
    org: 'PKKMB Fasilkom UNSRI',
    period: '2026',
    kind: 'work',
    points: [
      'Berkontribusi membuat website PKKMB Fasilkom UNSRI 2026.',
      'Mengembangkan tampilan antarmuka yang responsif dan mudah diakses oleh peserta.',
      'Berkoordinasi dengan tim panitia untuk menyesuaikan fitur dan konten website dengan kebutuhan acara.',
    ],
  },
  {
    role: 'Anggota IT',
    org: 'Technology Euphoria',
    period: '2026',
    kind: 'work',
    points: [
      'Berkontribusi membuat website Technology Euphoria 2026.',
      'Mengembangkan fitur dan tampilan website sesuai kebutuhan kegiatan.',
      'Bekerja sama dengan tim untuk memastikan website berjalan lancar selama acara.',
    ],
  },
  {
    role: 'PJ IT',
    org: 'Semesta JIID XI',
    period: '2026',
    kind: 'work',
    points: [
      'Menyiapkan dan mengoperasikan perangkat serta media teknis yang dibutuhkan selama kegiatan.',
      'Menyiapkan presentasi, video, musik, dan media pendukung lainnya sesuai kebutuhan acara.',
      'Memastikan perangkat teknis berfungsi dengan baik serta berkoordinasi dengan divisi acara dan perlengkapan.',
      'Mengantisipasi dan membantu menangani kendala teknis selama kegiatan.',
    ],
  },
  {
    role: 'Pasukan 8 (Penggerek 3 Tiang Utama)',
    org: 'Paskibra UNSRI',
    period: '2026',
    kind: 'org',
    points: [
      'Bertugas sebagai penggerek bendera pada 3 tiang utama dalam upacara pengibaran bendera.',
      'Menjaga kedisiplinan, ketepatan waktu, dan kekompakan bersama seluruh anggota pasukan.',
      'Mengikuti latihan rutin untuk membangun ketahanan fisik, tanggung jawab, dan kerja sama tim.',
    ],
  },
];

// icon: ikon cadangan kalau gambar belum ada (lihat PROJECT_ICONS di Projects.jsx)
// image: file di folder public/projects/ (misal public/projects/sapa.jpg)
export const projects = [
  {
    title: 'Website BEM Fasilkom UNSRI',
    summary: 'Website resmi BEM Fasilkom UNSRI 2026.',
    tags: ['React JS', 'Laravel'],
    icon: 'globe',
    image: '/projects/bem.png',
    points: [
      'Membangun website resmi BEM Fasilkom UNSRI 2026 dengan front end React JS dan back end Laravel.',
      'Memelihara dan memperbarui website sesuai kebutuhan organisasi.',
    ],
  },
  {
    title: 'SAPA (Saran dan Aspirasi)',
    summary: 'Layanan Saran dan Aspirasi untuk mahasiswa Fasilkom UNSRI.',
    tags: ['React JS', 'Laravel'],
    icon: 'message',
    image: '/projects/sapa.png',
    points: [
      'Mengembangkan layanan Saran dan Aspirasi (SAPA) sebagai bagian dari ekosistem website BEM.',
      'Menggunakan React JS (front end) dan Laravel (back end).',
    ],
  },
  {
    title: 'IlkomNews',
    summary: 'Portal berita Fasilkom UNSRI.',
    tags: ['React JS', 'Laravel'],
    icon: 'newspaper',
    image: '/projects/ilkomnews.png',
    points: [
      'Mengembangkan website portal berita IlkomNews.',
      'Menggunakan React JS (front end) dan Laravel (back end).',
    ],
  },
  {
    title: 'Website PKKMB UNSRI',
    summary: 'Informasi kegiatan, jadwal, dan pengumuman untuk mahasiswa baru.',
    tags: ['Website', 'Responsive UI'],
    icon: 'users',
    image: '/projects/pk2.png',
    points: [
      'Menyajikan informasi kegiatan, jadwal, dan pengumuman bagi mahasiswa baru.',
      'Mengembangkan tampilan responsif agar mudah diakses dari berbagai perangkat.',
    ],
  },
  {
    title: 'Website Technology Euphoria',
    summary: 'Informasi acara, rangkaian kegiatan, dan pendaftaran peserta.',
    tags: ['Website', 'Responsive UI'],
    icon: 'calendar',
    image: '/projects/tekpo.png',
    points: [
      'Menyajikan informasi acara, rangkaian kegiatan, dan pendaftaran peserta.',
      'Mengembangkan tampilan modern dan responsif.',
    ],
  },
  {
    title: 'Sistem Manajemen Rumah Sakit',
    summary: 'Sistem pengelolaan data pasien, dokter, jadwal pemeriksaan, dan administrasi.',
    tags: ['Laravel', 'MySQL'],
    icon: 'hospital',
    image: '/projects/rs.png',
    points: [
      'Membangun sistem dengan Laravel untuk mengelola data pasien, dokter, jadwal pemeriksaan, dan administrasi.',
      'Menggunakan MySQL untuk penyimpanan data yang terstruktur.',
    ],
  },
  {
    title: 'Community Sims',
    summary: 'Website komunitas dengan struktur MVC dan pengelolaan data pengguna.',
    tags: ['Laravel', 'Tailwind CSS', 'MVC'],
    icon: 'community',
    image: '/projects/sims.png',
    points: [
      'Membangun website komunitas dengan Laravel dan Tailwind CSS.',
      'Menerapkan struktur MVC, pengelolaan data pengguna, dan desain antarmuka responsif.',
    ],
  },
  {
    title: 'Candi-Candi di Indonesia',
    summary: 'Website informasi sejarah, lokasi, dan galeri candi di Indonesia.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    icon: 'landmark',
    image: '/projects/candi.png',
    points: [
      'Membangun website informasi candi-candi di Indonesia dengan HTML, CSS, dan JavaScript.',
      'Menampilkan informasi sejarah, lokasi, dan galeri candi.',
    ],
  },
];

// Tambahkan field image: '/sertifikat-uiux.jpg' (file di folder public) kalau mau menampilkan gambarnya.
export const certificates = [
  {
    title: 'Webinar UI/UX "Syncing Design & Experience for Better UI/UX"',
    role: 'Peserta',
    issuer: 'BEM Fasilkom UNSRI',
    date: 'April 2026',
    image: '/projects/sertif.png',
  },
];

// key dipetakan ke icon di Projects.jsx
export const skills = {
  web: [
    { key: 'html', label: 'HTML' },
    { key: 'css', label: 'CSS' },
    { key: 'javascript', label: 'JavaScript' },
    { key: 'react', label: 'React JS' },
    { key: 'node', label: 'Node JS' },
    { key: 'tailwind', label: 'Tailwind CSS' },
    { key: 'mysql', label: 'MySQL' },
    { key: 'php', label: 'PHP' },
    { key: 'laravel', label: 'Laravel' },
    { key: 'github', label: 'GitHub' },
  ],
  design: [{ key: 'figma', label: 'Figma' }],
  soft: [
    'Analytical & Critical Thinking',
    'Problem Solving & Attention to Detail',
    'Communication & Technical Writing',
    'Team Collaboration & Project Coordination',
    'Time Management & Continuous Learning',
  ],
};
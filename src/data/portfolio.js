export const PROFILE = {
  name: 'Rory Putra Frionke',
  initials: 'RPF',
  role: 'QA Automation Engineer & Full-Stack Web Developer',
  location: 'Indonesia',
  availability: 'Terbuka untuk Kolaborasi & Peluang Profesional',
  email: 'roryputrafrionke@gmail.com',
  phone: '0821-2229-1240',
  phoneHref: 'tel:+6282122291240',
  whatsappHref: 'https://wa.me/6282122291240',
  linkedin: 'https://www.linkedin.com/in/roryputrafrionke',
  instagram: 'https://www.instagram.com/roryputraff',
  instagramHandle: '@roryputraff',
  photo: '/profile.jpg',
  heroGreeting: 'Halo, saya Rory Putra Frionke.',
  heroParagraphs: [
    'Saya seorang QA Automation Engineer dan Full-Stack Web Developer yang berfokus pada pengembangan aplikasi web terstruktur serta rekayasa otomasi pengujian perangkat lunak untuk sektor layanan publik dan perbankan digital.',
    'Dalam setiap proyek, saya mengutamakan kejelasan arsitektur, keandalan pengujian otomatis, keamanan data, serta kenyamanan tampilan di berbagai ukuran perangkat.',
  ],
  highlights: [
    { value: '3+', label: 'Proyek Produksi & Enterprise' },
    { value: 'E2E', label: 'Android & iOS KMP Automation' },
    { value: '100%', label: 'Responsif Lintas Perangkat' },
  ],
};

export const COMPETENCIES = [
  {
    id: 'qa-automation',
    area: 'Quality Assurance Automation',
    title: 'Pengujian Otomatis Mobile & Web',
    description:
      'Merancang kerangka pengujian otomatis berbasis Katalon Studio, Appium, dan Groovy untuk alur transaksi perbankan digital yang kritis, termasuk arsitektur modular Screen Flow dan verifikasi lintas platform.',
    tools: ['Katalon Studio', 'Appium', 'Groovy', 'Kotlin Multiplatform QA', 'Regression Testing'],
    span: 'wide',
  },
  {
    id: 'web-dev',
    area: 'Full-Stack Web Engineering',
    title: 'Aplikasi Web Modern & Sistem Informasi',
    description:
      'Membangun antarmuka responsif dan backend terstruktur menggunakan Laravel, React, serta basis data relasional MySQL dengan tata kelola keamanan tingkat produksi.',
    tools: ['Laravel 11', 'React', 'JavaScript (ES6+)', 'MySQL', 'REST API'],
    span: 'normal',
  },
  {
    id: 'security-data',
    area: 'Data & Keamanan Aplikasi',
    title: 'Normalisasi Database & Hardening',
    description:
      'Menyusun skema basis data relasional yang bersih, penerapan middleware otorisasi berbasis peran, proteksi header HTTP, serta pelaporan otomatis berformat PDF dan Excel.',
    tools: ['Database Normalization', 'RBAC Middleware', 'DomPDF', 'PhpSpreadsheet', 'SEO & Metadata'],
    span: 'normal',
  },
  {
    id: 'ui-craft',
    area: 'Antarmuka & Aksesibilitas',
    title: 'Desain Responsif & Pengalaman Pengguna',
    description:
      'Memastikan konsistensi visual di berbagai ukuran layar (ponsel, tablet, dan desktop) dengan kontras tipografi yang terukur, navigasi intuitif, serta integrasi asisten virtual berbasis Q&A.',
    tools: ['Responsive CSS', 'UI/UX Engineering', 'Chart.js', 'Hybrid AI Chatbot'],
    span: 'wide',
  },
];

export const PROJECTS = [
  {
    id: 'kalani-brpbatpp',
    category: 'Web Development',
    categoryKey: 'web',
    year: '2025 – 2026',
    organization: 'BRPBATPP · Kementerian Kelautan dan Perikanan (KKP)',
    title: "KA'LANI BRPBATPP — Portal Layanan Informasi Publik (PPID)",
    gallery: [
      {
        src: '/projects/kalani-preview.png',
        caption: "Dashboard Admin KA'LANI BRPBATPP dengan kartu KPI real-time, filter multi-kriteria, dan rekap data pengunjung.",
      },
      {
        src: '/projects/kalani-1-login.png',
        caption: "Halaman utama Login KA'LANI dengan kanvas animasi dinamis sesuai waktu dan widget Asisten Virtual Q&A aktif.",
      },
      {
        src: '/projects/kalani-3-statistik.png',
        caption: 'Halaman Statistik Total interaktif dengan visualisasi grafik dinamis (Chart.js) dan dukungan mode cetak laporan.',
      },
      {
        src: '/projects/kalani-4-chatbot.png',
        caption: 'Portal Admin Chatbot Q&A untuk import kamus Excel (.xlsx/.csv), manajemen Q&A, serta pemantauan log pertanyaan warga.',
      },
    ],
    shortDescription:
      'Sistem layanan informasi publik berbasis web untuk permohonan informasi, survei kepuasan layanan, dan evaluasi petugas di 4 lokasi kerja BRPBATPP.',
    liveUrl: 'https://kalani-brpbatpp.com',
    role: 'Full-Stack Web Developer & System Architect',
    stack: ['Laravel 11', 'MySQL', 'JavaScript', 'Chart.js', 'DomPDF', 'PhpSpreadsheet', 'Hybrid AI (Groq/Gemini)'],
    overview:
      "KA'LANI merupakan portal digital resmi Pejabat Pengelola Informasi dan Dokumentasi (PPID) pada Balai Riset Perikanan Budidaya Air Tawar dan Penyuluhan Perikanan (BRPBATPP). Sistem ini memfasilitasi masyarakat dalam mengajukan permohonan informasi publik secara daring, dilengkapi tanda tangan digital, dokumentasi identitas, hingga survei evaluasi layanan dan kinerja petugas.",
    contributions: [
      'Merancang ulang dan menormalisasi struktur basis data menjadi 4 tabel relasional (surat permohonan, nilai pelayanan, nilai petugas, serta master petugas pelayanan) dengan preservasi penuh data historis.',
      'Menerapkan penguatan keamanan standar situs pemerintah: middleware otorisasi admin, security headers, rate-limiting autentikasi, serta verifikasi sisi server pada modul evaluasi sensitif.',
      'Membangun ulang Portal Admin bergaya modern dengan visualisasi grafik dinamis (Doughnut & Bar), pencarian multi-kriteria, pengaturan jumlah baris (25/50/75/100/Semua), mode cetak laporan, serta ekspor PDF & Excel.',
      'Mengintegrasikan Asisten Virtual KA\'LANI berbasis arsitektur Hybrid 3-lapis (Smart Cache, AI gratis Groq/Gemini, dan Local Q&A Engine) yang dapat dikelola serta di-import langsung dari berkas Excel oleh admin.',
    ],
    impact:
      'Mempercepat proses administrasi layanan PPID di 4 unit lokasi (Sempur, Cijeruk, Cibalagung, dan Depok) sekaligus meningkatkan keterbacaan laporan evaluasi bagi pimpinan.',
  },
  {
    id: 'revamp-msmile-katalon',
    category: 'QA Automation',
    categoryKey: 'qa',
    year: '2025 – 2026',
    organization: 'Mobile Banking · Enterprise Financial App',
    title: 'Revamp M-Smile — Mobile Banking QA Automation (Katalon Studio)',
    gallery: [
      {
        src: '/projects/revamp-msmile-preview.png',
        caption: 'Matriks eksekusi Katalon Studio Test Suite dan log verifikasi Groovy pada pengujian E2E Revamp M-Smile.',
      },
      {
        src: '/projects/revamp-2-object-repo.png',
        caption: 'Struktur Object Repository terkelola serta strategi locator anti-flaky untuk menjaga stabilitas pengujian UI.',
      },
      {
        src: '/projects/revamp-3-report.png',
        caption: 'Ringkasan cakupan modul kritis, dokumentasi bukti screenshot otomatis, dan hasil pengujian regresi pra-rilis.',
      },
    ],
    shortDescription:
      'Pengembangan dan pemeliharaan skrip pengujian otomatis end-to-end untuk memverifikasi keandalan alur transaksi pada proyek pembaruan aplikasi mobile banking M-Smile.',
    liveUrl: null,
    role: 'QA Automation Engineer',
    stack: ['Katalon Studio', 'Appium', 'Groovy', 'Android UIAutomator2', 'Mobile Test Suite'],
    overview:
      'Proyek Revamp M-Smile mencakup pembaruan menyeluruh antarmuka dan alur transaksi perbankan digital. Untuk menjaga stabilitas setiap siklus rilis, dikembangkan rangkaian pengujian otomatis menggunakan Katalon Studio yang mencakup verifikasi fungsional, validasi saldo/mutasi, hingga skenario negatif.',
    contributions: [
      'Menyusun skrip pengujian otomatis end-to-end menggunakan Groovy pada Katalon Studio untuk berbagai modul inti perbankan seperti autentikasi, transfer, pembayaran, dan informasi rekening.',
      'Menerapkan strategi pengelolaan locator dan Object Repository yang terstruktur agar pengujian tetap stabil meskipun terjadi pembaruan tampilan antarmuka.',
      'Membangun mekanisme pencatatan bukti eksekusi (screenshot otomatis, log assertion, dan laporan hasil uji) untuk mempercepat proses triase bug bersama tim pengembang.',
      'Menjalankan pengujian regresi terencana sebelum rilis guna meminimalkan risiko cacat kritis pada lingkungan produksi.',
    ],
    impact:
      'Mengurangi waktu verifikasi regresi manual secara signifikan serta meningkatkan konsistensi cakupan pengujian sebelum setiap tahap rilis aplikasi.',
  },
  {
    id: 'kmp-revamp-msmile',
    category: 'QA Automation',
    categoryKey: 'qa',
    year: '2026',
    organization: 'Cross-Platform Mobile Banking · Kotlin Multiplatform',
    title: 'KMP Revamp M-Smile — Arsitektur Automasi Pengujian Lintas Platform',
    gallery: [
      {
        src: '/projects/kmp-msmile-preview.png',
        caption: 'Diagram arsitektur pengujian otomatis KMP Revamp M-Smile: Atomic Test Case, Reusable Screen Flow, hingga verifikasi rilis.',
      },
      {
        src: '/projects/kmp-2-screenflow.png',
        caption: 'Struktur folder Screen Flow modular (Mobile.callTestCase) dan protokol Atomic Test Case tanpa duplikasi kode.',
      },
      {
        src: '/projects/kmp-3-parity.png',
        caption: 'Matriks verifikasi paritas lintas platform Android (UIAutomator2) dan iOS (XCUITest) pada arsitektur Kotlin Multiplatform.',
      },
    ],
    shortDescription:
      'Standardisasi kerangka pengujian otomatis berbasis Screen Flow modular dan Atomic Test Case untuk aplikasi M-Smile Revamp yang dibangun di atas Kotlin Multiplatform (KMP).',
    liveUrl: null,
    role: 'QA Automation Engineer (KMP Architecture)',
    stack: ['Katalon Studio', 'Kotlin Multiplatform (KMP)', 'Groovy', 'Appium', 'Modular Screen Flow', 'Atomic Test Protocol'],
    overview:
      'Pada fase pengembangan KMP Revamp M-Smile, basis kode aplikasi diadopsi ke arsitektur Kotlin Multiplatform untuk menyatukan logika bisnis Android dan iOS. Hal ini menuntut penyesuaian menyeluruh pada arsitektur otomasi pengujian agar skrip tetap terukur, bebas duplikasi, dan mudah dipelihara.',
    contributions: [
      'Menerapkan arsitektur Screen Flow modular yang dapat dipanggil ulang (reusable) lintas skenario pengujian melalui Mobile.callTestCase guna menghindari duplikasi kode.',
      'Menegakkan protokol Atomic Test Case sehingga setiap berkas uji (.tc), skrip Groovy, dan metadata tersinkronisasi rapi serta mudah dilacak dalam sistem kontrol versi.',
      'Merancang strategi locator presisi untuk elemen antarmuka KMP (Jetpack Compose / cross-platform semantics) agar deteksi objek tetap andal pada berbagai resolusi layar perangkat.',
      'Menyusun panduan teknis dan konvensi penamaan standar untuk mempermudah kolaborasi tim QA dalam memperluas cakupan pengujian modul baru.',
    ],
    impact:
      'Menghasilkan basis kode pengujian yang modular, mudah dipelihara jangka panjang, dan siap mendukung rilis paralel lintas platform pada aplikasi perbankan modern.',
  },
];

export const PRINCIPLES = [
  {
    code: '01',
    title: 'Presisi Berbasis Bukti',
    description:
      'Setiap temuan bug, pengujian, maupun optimasi performa divalidasi melalui log aktual, hasil assertion, dan pemeriksaan langsung pada perangkat nyata.',
  },
  {
    code: '02',
    title: 'Arsitektur Modular & Terukur',
    description:
      'Menghindari duplikasi kode melalui pemisahan komponen yang jelas, baik pada pengembangan web React/Laravel maupun Screen Flow pengujian Katalon.',
  },
  {
    code: '03',
    title: 'Keamanan & Keterbacaan Utama',
    description:
      'Menerapkan praktik keamanan standar produksi sejak tahap perancangan serta memastikan antarmuka nyaman digunakan di seluruh ukuran layar.',
  },
];

'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'id' | 'en';

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  id: {
    // Navbar
    'nav.tools': 'Semua Tools',
    'nav.blog': 'Blog',
    'nav.faq': 'FAQ',
    'nav.privacy': 'Privasi',
    'nav.contact': 'Kontak',
    'nav.search_placeholder': 'Cari tool (PDF, QRIS, JSON, URL)...',
    'nav.shortcuts': 'Kategori Pilihan',

    // Hero
    'hero.badge': 'HakaTools v2.0 • 34+ Micro-Tools Cepat & Konverter PDF',
    'hero.title_pre': 'Koleksi Micro-Tools Online',
    'hero.title_accent': 'Terlengkap & Cepat',
    'hero.subtitle':
      'Semua manipulasi teks, konversi JPG/Word ke PDF, QRIS generator, perpendek URL, dan kalkulator diproses instan langsung di memori browser Anda tanpa dikirim ke server mana pun.',
    'hero.cta_catalog': 'Buka Katalog Semua Tools',
    'hero.cta_faq': 'Tanya Jawab & Privasi',

    // Stats
    'stat.tools_count': '34+',
    'stat.tools_label': 'Tools Siap Pakai',
    'stat.latency_val': '0 ms',
    'stat.latency_label': 'Latensi Server',
    'stat.privacy_val': '100%',
    'stat.privacy_label': 'Client-Side Storage',
    'stat.free_val': 'Gratis',
    'stat.free_label': 'Tanpa Batasan Kuota',

    // Home Sections
    'home.categories_title': 'Kategori Peralatan',
    'home.categories_subtitle': 'Pilih kelompok alat sesuai alur kerja produktivitas Anda',
    'home.see_all': 'Lihat Semua',
    'home.popular_title': 'Paling Sering Digunakan',
    'home.popular_subtitle': 'Alat favorit harian developer, staf administrasi kantor, desainer, dan penulis',
    'home.open_category': 'Buka Kategori',

    // Why Choose Us
    'home.why_tag': 'MENGAPA HAKATOOLS.NET BERBEDA?',
    'home.why_title': 'Arsitektur Zero-Upload: File Anda Tidak Pernah Dikirim ke Cloud',
    'home.why_subtitle':
      'Banyak situs konverter online mengunggah file PDF, foto ijazah, dokumen Word, atau rahasia token Anda ke server mereka. HakaTools.net mengeksekusi semua logika langsung di memori browser Anda via Web APIs modern.',
    'home.zero_tx_title': 'Zero Server Transmission',
    'home.zero_tx_desc':
      'Teks, QRIS, token JWT, file gambar, dan dokumen diproses murni menggunakan CPU perangkat Anda melalui JavaScript lokal.',
    'home.instant_title': 'Eksekusi Instan (0 ms Latensi)',
    'home.instant_desc':
      'Tanpa antrean server atau waktu upload lambat. Hasil konversi dan kalkulasi muncul seketika saat Anda memilih file atau mengetik.',
    'home.compliance_title': 'Kepatuhan PDP & GDPR',
    'home.compliance_desc':
      'Karena tidak ada database pengguna atau file server, kami secara inheren mematuhi UU Perlindungan Data Pribadi No. 27/2022.',

    // FAQ Preview Home
    'home.faq_preview_title': 'Pertanyaan yang Sering Diajukan',
    'home.faq_preview_subtitle': 'Ketahui lebih lanjut tentang teknologi dan keamanan HakaTools.net',
    'home.faq_q1': 'Apakah seluruh tool di HakaTools.net gratis?',
    'home.faq_a1': 'Ya, 100% gratis selamanya tanpa batasan kuota penggunaan dan tanpa perlu membuat akun atau mendaftar.',
    'home.faq_q2': 'Bagaimana cara kerja QRIS Generator di website ini?',
    'home.faq_a2':
      'QRIS Generator menyusun payload data EMVCo standar Bank Indonesia dan menghitung checksum CRC-16 secara lokal di browser Anda, sehingga menghasilkan kode QRIS yang valid untuk discan aplikasi perbankan apa pun.',
    'home.faq_q3': 'Apakah tautan yang diperpendek aman dan bebas pelacakan?',
    'home.faq_a3':
      'Ya, tautan langsung diteruskan ke halaman tujuan tanpa iklan pop-up atau halaman perantara yang mengganggu privasi pengunjung.',
    'home.faq_see_all': 'Buka Halaman FAQ & Bantuan Selengkapnya',

    // Catalog Page (/tools)
    'tools.title': 'Katalog Lengkap Micro-Tools',
    'tools.subtitle':
      'Telusuri seluruh koleksi alat produktivitas cepat untuk manipulasi teks, konversi PDF, pengembangan web, media gambar, matematika, dan keamanan.',
    'tools.search_placeholder': 'Cari alat (misal: JPG to PDF, Word to PDF, QRIS, JSON, URL)...',
    'tools.favorites_only': 'Hanya Favorit',
    'tools.showing_favorites': 'Menampilkan Favorit',
    'tools.all': 'Semua',
    'tools.empty_title': 'Tidak ada tool yang cocok',
    'tools.empty_desc': 'Coba ubah kata kunci pencarian atau reset filter kategori Anda.',
    'tools.reset_filter': 'Reset Semua Filter',

    // Detail Page (/tools/[slug])
    'detail.home': 'Beranda',
    'detail.all_tools': 'Semua Tools',
    'detail.privacy_banner':
      'Privasi 100% Client-Side: Data dan dokumen diproses di memori browser Anda, tanpa upload ke server.',
    'detail.features': 'Fitur Utama',
    'detail.how_to_use': 'Panduan Cara Pakai',
    'detail.faq_title': 'FAQ Seputar',

    // Blog
    'blog.title': 'Blog & Panduan',
    'blog.title_accent': 'Produktivitas Digital',
    'blog.subtitle':
      'Panduan mendalam yang ditulis oleh tim kami seputar pengolahan dokumen aman, integrasi QRIS, keamanan siber, dan optimasi alur kerja digital sehari-hari.',
    'blog.badge': 'Artikel Edukatif & Riset Praktis',
    'blog.read_more': 'Baca Selengkapnya',
    'blog.all_articles': 'Semua Artikel',
    'blog.related_tool': 'Tool Terkait',
    'blog.open_tool': 'Buka Tool Ini Sekarang',
    'blog.client_safe': '100% diproses di browser tanpa upload data.',
    'blog.other_articles': 'Artikel Menarik Lainnya',
    'blog.related_topics': 'Topik Terkait:',
    'blog.home': 'Beranda',
    'blog.cta_title': 'Coba 42+ Micro-Tools Gratis di Browser Anda',
    'blog.cta_desc': 'Semua perkakas berjalan 100% di memori browser Anda tanpa perantara server luar.',
    'blog.cta_btn': 'Jelajahi Semua Tools',

    // Footer
    'footer.privacy_guarantee': 'Privasi 100% Terjamin (Zero Server Upload)',
    'footer.privacy_desc':
      'Semua manipulasi teks, gambar, konversi PDF, QRIS, dan kalkulasi diproses lokal di dalam peramban Anda.',
    'footer.active_tools': '34+ Micro-Tools Siap Pakai',
    'footer.desc':
      'Platform micro-tools online tercepat dan terlengkap untuk kebutuhan developer, penulis, dan perkantoran. Gratis, dan zero server data retention.',
    'footer.category_title': 'Kategori Tools',
    'footer.see_all_tools': 'Lihat Semua Tools →',
    'footer.legal_title': 'Halaman Legal',
    'footer.privacy_link': 'Kebijakan Privasi',
    'footer.terms_link': 'Syarat & Ketentuan',
    'footer.cookies_link': 'Kebijakan Cookie',
    'footer.disclaimer_link': 'Penafian (Disclaimer)',
    'footer.blog_link': 'Blog & Panduan',
    'footer.contact_link': 'Pusat Kontak',
    'footer.rights': 'Hak Cipta Dilindungi.',

    // Categories
    'cat.media': 'PDF & Media Gambar',
    'cat.media_desc': 'Konversi JPG/Word ke PDF, kompresi gambar, QR code, SVG, dan QRIS dinamis.',
    'cat.text': 'Teks & Konten',
    'cat.text_desc': 'Penghitung kata, case converter, slug, diff, line sorter, dan find replace.',
    'cat.dev': 'Pengembang Web',
    'cat.dev_desc': 'JSON formatter, Base64, URL shortener, JWT decoder, UUID, dan hash generator.',
    'cat.calc': 'Kalkulator & Satuan',
    'cat.calc_desc': 'Kalkulator persentase, aspect ratio, timestamp, unit converter, dan date diff.',
    'cat.security': 'Keamanan & Sistem',
    'cat.security_desc': 'Password generator, device inspector, subnet IP, dan meta tag generator.',

    // Nav About
    'nav.about': 'Tentang',
    'nav.about_href': '/about',
    'nav.cookies_href': '/cookies',

    // Navbar UI strings
    'nav.search_results': 'Hasil Rekomendasi',
    'nav.categories_label': 'Kategori Pilihan',
    'nav.lang_label': 'Bahasa / Language',
    'nav.all_tools': 'Semua Tools',
    'nav.privacy_link': 'Privasi',
    'nav.contact_link': 'Kontak',

    // About page
    'about.title': 'Tentang HakaTools.net',
    'about.subtitle': 'Kisah di balik platform micro-tools gratis & privat tercepat.',
    'about.mission_title': 'Misi Kami',
    'about.mission_desc': 'Kami membangun HakaTools.net karena percaya tools produktivitas harus cepat, gratis, dan menjaga privasi. Tanpa daftar akun, tanpa upload file, tanpa pelacak — hanya tools yang langsung bekerja di browser Anda.',
    'about.vision_title': 'Visi Kami',
    'about.vision_desc': 'Menjadi rangkaian micro-tools client-side yang paling dipercaya oleh profesional, pelajar, dan developer di seluruh dunia.',
    'about.why_title': 'Mengapa Kami Membangun Ini',
    'about.why_desc': 'Setiap kali kami perlu mengonversi file atau memformat JSON, tools yang ada memaksa kami mengunggah data pribadi ke server tak dikenal. Kami memutuskan membangun cara yang lebih baik — 100% lokal, 100% privat.',
    'about.team_title': 'Tim Kami',
    'about.team_desc': 'HakaTools dibangun dan dipelihara oleh tim rekayasa perangkat lunak independen kecil yang bersemangat tentang performa web terbuka dan privasi pengguna.',
    'about.values_title': 'Nilai-Nilai Inti Kami',
    'about.val_privacy': 'Privasi Utama',
    'about.val_privacy_desc': 'File dan data Anda tidak pernah dikirim ke server mana pun.',
    'about.val_speed': 'Kecepatan',
    'about.val_speed_desc': 'Nol latensi jaringan — semua pemrosesan instan di perangkat Anda.',
    'about.val_free': 'Selamanya Gratis',
    'about.val_free_desc': 'Semua 34+ tools gratis tanpa batas, tanpa langganan.',
    'about.val_open': 'Web Terbuka',
    'about.val_open_desc': 'Dibangun di atas Web API standar — tanpa runtime proprietary.',
    'about.tools_count': '34+',
    'about.tools_label': 'Tools Gratis',
    'about.users_count': '100%',
    'about.users_label': 'Client-Side',
    'about.since_label': 'Zero Upload',

    // Cookie page
    'cookie.title': 'Kebijakan Cookie & Penyimpanan',
    'cookie.subtitle': 'Cara HakaTools.net menggunakan penyimpanan browser — tanpa cookie pelacak.',
    'cookie.section1_title': 'Tidak Ada Cookie Pelacak',
    'cookie.section1_desc': 'HakaTools.net tidak menyetel cookie pelacak pihak ketiga. Kami tidak menggunakan pelacakan iklan, cookie analitik dari Google Analytics, atau pembuatan profil perilaku.',
    'cookie.section2_title': 'Local Storage yang Kami Gunakan',
    'cookie.section2_desc': 'Kami menggunakan localStorage browser semata-mata untuk meningkatkan pengalaman pribadi Anda:',
    'cookie.storage_theme': 'Preferensi tema (mode terang/gelap)',
    'cookie.storage_lang': 'Preferensi bahasa (ID/EN)',
    'cookie.storage_favorites': 'Tool favorit yang Anda tandai',
    'cookie.section3_title': 'Layanan Pihak Ketiga',
    'cookie.section3_desc': 'Penyedia CDN kami (Cloudflare / Vercel) dapat mencatat metadata HTTP standar (IP, jenis browser, status HTTP) untuk routing dan perlindungan DDoS. Ini tidak dikaitkan dengan identitas Anda.',
    'cookie.section4_title': 'Cara Menghapus Penyimpanan',
    'cookie.section4_desc': 'Anda dapat menghapus semua data localStorage HakaTools kapan saja melalui pengaturan browser → Aplikasi → Local Storage → hakatools.net → Hapus.',
    'cookie.section5_title': 'AdSense & Iklan',
    'cookie.section5_desc': 'HakaTools.net mungkin menampilkan iklan Google AdSense. Google dapat menggunakan cookie untuk menayangkan iklan berdasarkan kunjungan Anda sebelumnya ke situs ini dan situs lainnya. Anda dapat menolak di: https://www.google.com/settings/ads.',
    'cookie.contact_title': 'Ada Pertanyaan?',
    'cookie.contact_desc': 'Hubungi kami di:',

    // Common
    'common.copy': 'Salin',
    'common.copied': 'Tersalin!',
    'common.download': 'Unduh',
    'common.reset': 'Reset',
    'common.process': 'Proses',
    'common.back_to_top': 'Kembali ke atas',
  },
  en: {
    // Navbar
    'nav.tools': 'All Tools',
    'nav.blog': 'Blog',
    'nav.faq': 'FAQ',
    'nav.privacy': 'Privacy',
    'nav.contact': 'Contact',
    'nav.search_placeholder': 'Search tools (PDF, QRIS, JSON, URL)...',
    'nav.shortcuts': 'Browse Categories',

    // Hero
    'hero.badge': 'HakaTools v2.0 • 34+ Fast Micro-Tools & PDF Converter',
    'hero.title_pre': 'All-in-One Online Micro-Tools',
    'hero.title_accent': 'Fast & Complete',
    'hero.subtitle':
      'Manipulate text, convert JPG/Word to PDF, generate QRIS, shorten links, and calculate values instantly in your browser memory with zero server uploads.',
    'hero.cta_catalog': 'Explore All Tools',
    'hero.cta_faq': 'FAQ & Privacy',

    // Stats
    'stat.tools_count': '34+',
    'stat.tools_label': 'Ready-to-Use Tools',
    'stat.latency_val': '0 ms',
    'stat.latency_label': 'Server Latency',
    'stat.privacy_val': '100%',
    'stat.privacy_label': 'Client-Side Storage',
    'stat.free_val': 'Free',
    'stat.free_label': 'No Usage Limits',

    // Home Sections
    'home.categories_title': 'Tool Categories',
    'home.categories_subtitle': 'Choose specialized utilities tailored to your daily workflow',
    'home.see_all': 'View All',
    'home.popular_title': 'Most Popular Utilities',
    'home.popular_subtitle': 'Daily essentials for software developers, office workers, designers, and creators',
    'home.open_category': 'Open Category',

    // Why Choose Us
    'home.why_tag': 'WHY CHOOSE HAKATOOLS.NET?',
    'home.why_title': 'Zero-Upload Architecture: Your Data Never Leaves Your Device',
    'home.why_subtitle':
      'Most online file converters upload your confidential PDFs, photos, Word documents, or API tokens to their servers. HakaTools.net executes all processing directly inside your browser memory using modern Web APIs.',
    'home.zero_tx_title': 'Zero Server Transmission',
    'home.zero_tx_desc':
      'Text, QRIS codes, JWT tokens, image files, and documents are processed purely in your browser memory using local JavaScript.',
    'home.instant_title': 'Instant Execution (0 ms Latency)',
    'home.instant_desc':
      'No server queues or upload delays. Conversions and calculations appear instantaneously as you type or pick a file.',
    'home.compliance_title': 'PDP & GDPR Compliant',
    'home.compliance_desc':
      'Because no user database or remote file storage exists, we inherently comply with international personal data protection standards.',

    // FAQ Preview Home
    'home.faq_preview_title': 'Frequently Asked Questions',
    'home.faq_preview_subtitle': 'Learn more about HakaTools.net technology and security standards',
    'home.faq_q1': 'Are all tools on HakaTools.net completely free?',
    'home.faq_a1': 'Yes, 100% free forever with no usage limits, hidden fees, or account registration required.',
    'home.faq_q2': 'How does the QRIS Generator work here?',
    'home.faq_a2':
      'The QRIS Generator formats EMVCo-standard payloads and calculates the CRC-16 checksum locally in your browser, generating valid codes scannable by any mobile banking app.',
    'home.faq_q3': 'Are shortened URLs safe and tracker-free?',
    'home.faq_a3':
      'Yes, shortened links redirect directly to your destination URL without pop-up ads or tracking intermediary pages.',
    'home.faq_see_all': 'Browse Full FAQ & Help Center',

    // Catalog Page (/tools)
    'tools.title': 'Complete Micro-Tools Catalog',
    'tools.subtitle':
      'Browse our full suite of fast productivity tools for text formatting, PDF conversion, web development, image media, math, and security.',
    'tools.search_placeholder': 'Search tools (e.g. JPG to PDF, QRIS, JSON, URL shortener)...',
    'tools.favorites_only': 'Favorites Only',
    'tools.showing_favorites': 'Showing Favorites',
    'tools.all': 'All',
    'tools.empty_title': 'No matching tools found',
    'tools.empty_desc': 'Try adjusting your search query or reset your category filter.',
    'tools.reset_filter': 'Reset All Filters',

    // Detail Page (/tools/[slug])
    'detail.home': 'Home',
    'detail.all_tools': 'All Tools',
    'detail.privacy_banner':
      '100% Client-Side Privacy: Your data is processed directly inside your browser memory without server uploads.',
    'detail.features': 'Key Features',
    'detail.how_to_use': 'How to Use Guide',
    'detail.faq_title': 'FAQ about',

    // Blog
    'blog.title': 'Blog & Practical Guides',
    'blog.title_accent': 'Digital Productivity',
    'blog.subtitle':
      'In-depth guides crafted by our team covering secure document handling, QRIS merchant integration, cybersecurity, and practical daily digital workflows.',
    'blog.badge': 'Educational Guides & Technical Research',
    'blog.read_more': 'Read Full Article',
    'blog.all_articles': 'All Articles',
    'blog.related_tool': 'Featured Tool',
    'blog.open_tool': 'Open This Tool Now',
    'blog.client_safe': '100% processed locally in your browser memory.',
    'blog.other_articles': 'Other Recommended Guides',
    'blog.related_topics': 'Related Topics:',
    'blog.home': 'Home',
    'blog.cta_title': 'Try 42+ Free Micro-Tools Directly in Your Browser',
    'blog.cta_desc': 'All utilities run 100% client-side inside browser memory without uploading any files to remote servers.',
    'blog.cta_btn': 'Explore All Tools',

    // Footer
    'footer.privacy_guarantee': '100% Privacy Guaranteed (Zero Server Upload)',
    'footer.privacy_desc':
      'All text formatting, image processing, PDF conversions, QRIS codes, and calculations run strictly inside your browser.',
    'footer.active_tools': '34+ Tools Available',
    'footer.desc':
      'The fastest client-side micro-tools suite for developers, writers, and businesses. Free forever with zero server retention.',
    'footer.category_title': 'Tool Categories',
    'footer.see_all_tools': 'View All Tools →',
    'footer.legal_title': 'Legal Information',
    'footer.privacy_link': 'Privacy Policy',
    'footer.terms_link': 'Terms of Service',
    'footer.cookies_link': 'Cookie Policy',
    'footer.disclaimer_link': 'Disclaimer',
    'footer.blog_link': 'Blog & Guides',
    'footer.contact_link': 'Contact Us',
    'footer.rights': 'All rights reserved.',

    // Categories
    'cat.media': 'PDF & Image Media',
    'cat.media_desc': 'JPG/Word to PDF converters, image compressor, QR code, SVG, and dynamic QRIS.',
    'cat.text': 'Text & Content',
    'cat.text_desc': 'Word counter, case converter, slug, diff checker, line sorter, and find replace.',
    'cat.dev': 'Web Developer',
    'cat.dev_desc': 'JSON formatter, Base64, URL shortener, JWT decoder, UUID, and hash generator.',
    'cat.calc': 'Calculators & Units',
    'cat.calc_desc': 'Percentage calculator, aspect ratio, timestamp, unit converter, and date difference.',
    'cat.security': 'Security & System',
    'cat.security_desc': 'Password generator, device inspector, subnet calculator, and SEO meta tag generator.',

    // Nav About
    'nav.about': 'About',
    'nav.about_href': '/about',
    'nav.cookies_href': '/cookies',

    // Common
    'common.copy': 'Copy',
    'common.copied': 'Copied!',
    'common.download': 'Download',
    'common.reset': 'Reset',
    'common.process': 'Process',
    'common.back_to_top': 'Back to top',

    // Navbar UI strings
    'nav.search_results': 'Recommended Results',
    'nav.categories_label': 'Browse Categories',
    'nav.lang_label': 'Language',
    'nav.all_tools': 'All Tools',
    'nav.privacy_link': 'Privacy',
    'nav.contact_link': 'Contact',

    // About page
    'about.title': 'About HakaTools.net',
    'about.subtitle': 'The story behind the fastest free privacy-first micro-tools platform.',
    'about.mission_title': 'Our Mission',
    'about.mission_desc': 'We built HakaTools.net because we believe productivity tools should be fast, free, and private. No sign-ups, no file uploads, no trackers — just tools that work instantly in your browser.',
    'about.vision_title': 'Our Vision',
    'about.vision_desc': 'To be the most trusted suite of client-side micro-tools for professionals, students, and developers worldwide.',
    'about.why_title': 'Why We Built This',
    'about.why_desc': 'Every time we needed to convert a file or format JSON, existing tools forced us to upload private data to unknown servers. We decided to build a better way — 100% local, 100% private.',
    'about.team_title': 'The Team',
    'about.team_desc': 'HakaTools is built and maintained by a small independent engineering team passionate about open-web performance and user privacy.',
    'about.values_title': 'Our Core Values',
    'about.val_privacy': 'Privacy First',
    'about.val_privacy_desc': 'Your files and data are never transmitted to any server.',
    'about.val_speed': 'Speed',
    'about.val_speed_desc': 'Zero network latency — all processing is instant on your device.',
    'about.val_free': 'Forever Free',
    'about.val_free_desc': 'All 34+ tools are free with no limits, no subscriptions.',
    'about.val_open': 'Open Web',
    'about.val_open_desc': 'Built on standard Web APIs — no proprietary runtimes.',
    'about.tools_count': '34+',
    'about.tools_label': 'Free Tools',
    'about.users_count': '100%',
    'about.users_label': 'Client-Side',
    'about.since_label': 'Zero Uploads',

    // Cookie page
    'cookie.title': 'Cookie & Storage Policy',
    'cookie.subtitle': 'How HakaTools.net uses browser storage — no tracking cookies.',
    'cookie.section1_title': 'No Tracking Cookies',
    'cookie.section1_desc': 'HakaTools.net does not set any third-party tracking cookies. We do not use advertising tracking, analytics cookies from Google Analytics, or behavioral profiling.',
    'cookie.section2_title': 'Local Storage We Use',
    'cookie.section2_desc': 'We use browser localStorage strictly to improve your personal experience:',
    'cookie.storage_theme': 'Theme preference (light/dark mode)',
    'cookie.storage_lang': 'Language preference (ID/EN)',
    'cookie.storage_favorites': 'Your bookmarked favorite tools',
    'cookie.section3_title': 'Third-Party Services',
    'cookie.section3_desc': 'Our CDN providers (Cloudflare / Vercel) may log standard HTTP metadata (IP, browser type, HTTP status) for routing and DDoS protection. This is not linked to your identity.',
    'cookie.section4_title': 'How to Clear Storage',
    'cookie.section4_desc': 'You can clear all HakaTools localStorage data at any time via your browser settings → Application → Local Storage → hakatools.net → Clear.',
    'cookie.section5_title': 'AdSense & Ads',
    'cookie.section5_desc': 'HakaTools.net may display Google AdSense advertisements. Google may use cookies to serve ads based on your prior visits to this and other websites. You can opt out at: https://www.google.com/settings/ads.',
    'cookie.contact_title': 'Questions?',
    'cookie.contact_desc': 'Contact us at:',
  },
};

const I18nContext = createContext<I18nContextType>({
  lang: 'id',
  setLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('id');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem('hakatools_lang') as Language;
      if (saved === 'id' || saved === 'en') {
        setLangState(saved);
      } else {
        // Detect browser language for foreign users
        const browserLang = typeof navigator !== 'undefined' ? navigator.language : '';
        if (browserLang && !browserLang.toLowerCase().startsWith('id')) {
          setLangState('en');
        } else {
          setLangState('id');
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('hakatools_lang', newLang);
      document.documentElement.lang = newLang;
    } catch {
      // ignore
    }
  };

  const t = (key: string): string => {
    return translations[lang]?.[key] || translations['id']?.[key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useLanguage() {
  return useContext(I18nContext);
}

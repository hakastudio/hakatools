'use client';

import React, { createContext, useContext } from 'react';

export type Language = 'en';

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const enTranslations: Record<string, string> = {
  // Navbar
  'nav.tools': 'All Tools',
  'nav.blog': 'Blog',
  'nav.faq': 'FAQ',
  'nav.privacy': 'Privacy',
  'nav.contact': 'Contact',
  'nav.search_placeholder': 'Search tools (PDF, QRIS, JSON, URL)...',
  'nav.shortcuts': 'Browse Categories',

  // Hero
  'hero.badge': 'HakaTools v2.0 • 42+ Fast Micro-Tools & PDF Converter',
  'hero.title_pre': 'All-in-One Online Micro-Tools',
  'hero.title_accent': 'Fast & Complete',
  'hero.subtitle':
    'Manipulate text, convert JPG/Word to PDF, generate QRIS, shorten links, and calculate values instantly in your browser memory with zero server uploads.',
  'hero.cta_catalog': 'Explore All Tools',
  'hero.cta_faq': 'FAQ & Privacy',

  // Stats
  'stat.tools_count': '42+',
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
  'home.compliance_title': 'Privacy & GDPR Compliant',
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
  'footer.active_tools': '42+ Tools Available',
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
  'about.val_free_desc': 'All 42+ tools are free with no limits, no subscriptions.',
  'about.val_open': 'Open Web',
  'about.val_open_desc': 'Built on standard Web APIs — no proprietary runtimes.',
  'about.tools_count': '42+',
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
  'cookie.storage_lang': 'Display settings & preferences',
  'cookie.storage_favorites': 'Your bookmarked favorite tools',
  'cookie.section3_title': 'Third-Party Services',
  'cookie.section3_desc': 'Our CDN providers (Cloudflare / Vercel) may log standard HTTP metadata (IP, browser type, HTTP status) for routing and DDoS protection. This is not linked to your identity.',
  'cookie.section4_title': 'How to Clear Storage',
  'cookie.section4_desc': 'You can clear all HakaTools localStorage data at any time via your browser settings → Application → Local Storage → hakatools.net → Clear.',
  'cookie.section5_title': 'AdSense & Ads',
  'cookie.section5_desc': 'HakaTools.net may display Google AdSense advertisements. Google may use cookies to serve ads based on your prior visits to this and other websites. You can opt out at: https://www.google.com/settings/ads.',
  'cookie.contact_title': 'Questions?',
  'cookie.contact_desc': 'Contact us at:',
};

const I18nContext = createContext<I18nContextType>({
  lang: 'en',
  setLang: () => {},
  t: (key: string) => enTranslations[key] || key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const t = (key: string): string => {
    return enTranslations[key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang: 'en', setLang: () => {}, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useLanguage() {
  return useContext(I18nContext);
}

export interface BlogSection {
  heading: string;
  headingEn?: string;
  paragraphs: string[];
  paragraphsEn?: string[];
  list?: string[];
  listEn?: string[];
  callout?: {
    title: string;
    titleEn?: string;
    text: string;
    textEn?: string;
    type?: 'info' | 'tip' | 'warning';
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  category: string;
  categoryEn: string;
  categorySlug: string;
  author: {
    name: string;
    role: string;
    roleEn: string;
  };
  date: string;
  dateEn: string;
  readTime: string;
  readTimeEn: string;
  tags: string[];
  tagsEn: string[];
  relatedTool: {
    name: string;
    nameEn: string;
    slug: string;
    description: string;
    descriptionEn: string;
  };
  content: {
    lead: string;
    leadEn: string;
    sections: BlogSection[];
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'panduan-menggabungkan-mengecilkan-pdf-aman',
    title: 'Panduan Menggabungkan dan Mengecilkan Ukuran PDF Tanpa Takut Data Bocor',
    titleEn: 'Comprehensive Guide to Merging and Compressing PDFs Securely Without Data Leaks',
    excerpt: 'Langkah praktis menyatukan lampiran dokumen dan memperkecil file PDF agar lolos portal lamaran kerja maupun administrasi kantor, tanpa khawatir data sensitif terunggah ke server asing.',
    excerptEn: 'Practical steps to merge document attachments and compress PDF file sizes for job applications and administrative paperwork without exposing sensitive personal files to remote third-party servers.',
    category: 'Dokumen & PDF',
    categoryEn: 'Documents & PDF',
    categorySlug: 'dokumen',
    author: {
      name: 'Tim Redaksi HakaTools',
      role: 'Spesialis Privasi Digital',
      roleEn: 'Digital Privacy Specialist',
    },
    date: '28 November 2026',
    dateEn: 'November 28, 2026',
    readTime: '4 min baca',
    readTimeEn: '4 min read',
    tags: ['PDF', 'Kompresi File', 'Privasi Data', 'Lamaran Kerja'],
    tagsEn: ['PDF', 'File Compression', 'Data Privacy', 'Job Applications'],
    relatedTool: {
      name: 'PDF Merger & Splitter',
      nameEn: 'PDF Merger & Splitter',
      slug: 'pdf-merger',
      description: 'Satukan dan pecah file PDF langsung di browser tanpa upload ke server.',
      descriptionEn: 'Combine and split PDF pages directly in browser memory with zero remote server uploads.',
    },
    content: {
      lead: 'Hampir setiap orang yang pernah melamar pekerjaan atau mengurus administrasi perizinan pasti pernah menghadapi syarat: "Upload seluruh berkas (KTP, Ijazah, CV, Portofolio) dalam 1 file PDF maksimal 2 MB". Masalahnya, menyatukan berkas sekaligus menjaga ukurannya tetap kecil sering membuat pusing, apalagi jika menyangkut data sensitif.',
      leadEn: 'Almost everyone who has applied for a job or submitted formal administrative paperwork has encountered the strict requirement: "Upload all documents (ID card, diploma, resume, portfolio) in a single PDF file under 2 MB". The real challenge is combining these files while shrinking the footprint without risking confidential personal records.',
      sections: [
        {
          heading: 'Mengapa Jangan Asal Upload Dokumen Pribadi ke Sembarang Web Online?',
          headingEn: 'Why You Shouldn\'t Upload Sensitive Personal Documents to Random Cloud Converters',
          paragraphs: [
            'Banyak situs pengolah PDF konvensional yang bekerja dengan cara mengunggah dokumen Anda terlebih dahulu ke server cloud mereka, memprosesnya di sana, baru kemudian memberikan tautan unduh. Untuk file publik mungkin tidak berisiko, tetapi jika dokumen tersebut memuat nomor induk kependudukan, ijazah, slip gaji, atau rekening koran, menitipkan file ke server luar negeri membuka risiko privasi yang nyata.',
            'Solusi yang lebih aman adalah memanfaatkan pemrosesan berkas sisi klien (client-side). Dokumen diolah langsung oleh mesin peramban (browser) di laptop atau ponsel Anda sendiri menggunakan WebAssembly dan API JavaScript lokal, sehingga tidak ada data yang keluar dari perangkat.',
          ],
          paragraphsEn: [
            'Many traditional online PDF utilities operate by transferring your confidential files to their remote cloud servers, processing them remotely, and then providing a download link. While acceptable for public files, documents containing national identification numbers, salary slips, or bank statements should never be entrusted to unknown cloud infrastructures.',
            'A significantly safer approach is client-side in-memory processing. Documents are manipulated directly by your local browser engine on your laptop or smartphone using WebAssembly and standard JavaScript APIs, ensuring zero bits of personal data ever leave your hardware.',
          ],
          callout: {
            title: 'Tips Keamanan Dokumen',
            titleEn: 'Document Security Tip',
            text: 'Periksa selalu apakah konverter online yang Anda gunakan dapat bekerja saat koneksi internet Anda matikan sesaat setelah halaman selesai dimuat. Jika tetap bekerja, berarti proses 100% lokal.',
            textEn: 'Always test whether your online tool still functions if you disconnect your internet right after loading the page. If it continues working smoothly, all operations are truly 100% client-side.',
            type: 'tip',
          },
        },
        {
          heading: 'Langkah Menggabungkan Dokumen Menjadi Satu File Rapi',
          headingEn: 'Best Practices for Merging Paperwork into an Orderly Single PDF',
          paragraphs: [
            'Sebelum menggabungkan berkas, pastikan urutan dokumen sudah terencana dengan baik. Format standar yang paling umum diterima HRD dan instansi adalah:',
          ],
          paragraphsEn: [
            'Before merging your files, ensure the sequence follows professional hiring and administrative expectations:',
          ],
          list: [
            'Halaman 1: Surat Lamaran (Cover Letter)',
            'Halaman 2-3: Curriculum Vitae (CV / Resume)',
            'Halaman 4: Salinan Ijazah dan Transkrip Nilai Terakhir',
            'Halaman 5: Sertifikat Kompetensi atau Pelatihan Terkait',
            'Halaman 6: Salinan Identitas Pendukung (jika diminta)',
          ],
          listEn: [
            'Page 1: Formal Cover Letter',
            'Page 2-3: Comprehensive Curriculum Vitae (CV / Resume)',
            'Page 4: Certified Degree & Academic Transcripts',
            'Page 5: Professional Certifications or Portfolio Highlights',
            'Page 6: Identification Credentials (if explicitly requested)',
          ],
        },
        {
          heading: 'Strategi Mengecilkan Ukuran Tanpa Mengorbankan Keterbacaan Teks',
          headingEn: 'Techniques to Shrink File Size Without Compromising Legibility',
          paragraphs: [
            'Kerap kali ukuran file PDF membengkak karena scan gambar resolusi tinggi (misalnya foto dokumen 300 DPI dengan ukuran 5-8 MB per lembar). Cara paling efektif merampingkannya adalah menurunkan skala gambar ke 150 DPI sebelum dikonversi ke PDF.',
            'Pada resolusi 150 DPI, teks pada scan KTP atau ijazah masih sangat tajam saat dicetak maupun diperbesar di layar, namun bobot filenya turun hingga 70-80%. Anda bisa memanfaatkan kompresor gambar terlebih dahulu sebelum menggabungkannya ke dalam PDF.',
          ],
          paragraphsEn: [
            'PDF files usually inflate because of raw uncompressed scanner outputs (such as 300 DPI scans weighing 5-8 MB per page). The most effective way to optimize them is downscaling images to 150 DPI before embedding them into the PDF.',
            'At 150 DPI, textual details on ID cards or diplomas remain crisp and fully legible on both screens and prints, yet total file weight drops by 70% to 80%. Running a quick image compression pass prior to merging saves valuable megabytes.',
          ],
        },
        {
          heading: 'Ringkasan',
          headingEn: 'Summary',
          paragraphs: [
            'Menyiapkan berkas PDF yang rapi, berukuran proporsional, dan terhindar dari kebocoran data pribadi sebenarnya sangat sederhana jika Anda menggunakan alat yang tepat. Hindari menitipkan berkas KTP atau ijazah ke cloud yang tidak jelas regulasinya, dan selalu periksa ulang file akhir sebelum dikirim ke penerima.',
          ],
          paragraphsEn: [
            'Preparing clean, compliant, and lightweight PDF files without risking sensitive records is simple with the right workflow. Avoid sending confidential files to opaque cloud platforms, and always inspect the final merged document before submitting.',
          ],
        },
      ],
    },
  },
  {
    slug: 'cara-membuat-qris-dinamis-nominal-otomatis',
    title: 'Mengenal QRIS Dinamis: Cara Praktis Pasang Nominal Otomatis untuk Transaksi Bisnis',
    titleEn: 'Understanding Dynamic QRIS: How to Lock Automatic Amounts for Business Payments',
    excerpt: 'Ketahui perbedaan mendasar QRIS statis vs dinamis, serta bagaimana pedagang, freelancer, dan UMKM dapat membuat QRIS dengan nominal yang sudah terkunci demi mencegah salah bayar.',
    excerptEn: 'Learn the difference between static and dynamic QRIS, and how merchants, freelancers, and small businesses can generate amount-locked QR codes to prevent customer payment errors.',
    category: 'Keuangan Digital',
    categoryEn: 'Digital Finance',
    categorySlug: 'keuangan',
    author: {
      name: 'Tim Redaksi HakaTools',
      role: 'Riset Pembayaran Digital',
      roleEn: 'Digital Payments Research',
    },
    date: '26 November 2026',
    dateEn: 'November 26, 2026',
    readTime: '5 min baca',
    readTimeEn: '5 min read',
    tags: ['QRIS', 'UMKM', 'Pembayaran Digital', 'Fintech'],
    tagsEn: ['QRIS', 'SMBs', 'Digital Payments', 'Fintech'],
    relatedTool: {
      name: 'QRIS Generator Dinamis',
      nameEn: 'Dynamic QRIS Generator',
      slug: 'qris-generator',
      description: 'Ubah kode QRIS statis jadi QRIS nominal dinamis instan dan valid.',
      descriptionEn: 'Transform static merchant QRIS into validated dynamic amount-locked QR codes instantly.',
    },
    content: {
      lead: 'Bagi pelaku usaha mikro, kecil, maupun penjual online di Indonesia, QRIS (Quick Response Code Indonesian Standard) sudah menjadi metode pembayaran wajib. Namun, masih banyak yang mengeluhkan pelanggan salah ketik nominal saat membayar: ada yang kurang nol, salah hitung kembalian, atau bahkan keliru memasukkan angka.',
      leadEn: 'For merchants, freelancers, and online sellers in Indonesia, QRIS (Quick Response Code Indonesian Standard) is the backbone of daily retail. Yet a persistent pain point remains: buyers manually typing incorrect figures, missing zeros, or entering inaccurate transfer totals.',
      sections: [
        {
          heading: 'Perbedaan Utama QRIS Statis dan QRIS Dinamis',
          headingEn: 'Core Differences Between Static and Dynamic QRIS',
          paragraphs: [
            'QRIS Statis adalah kode QR yang dicetak di atas stiker akrilik di kasir. Pelanggan harus memindai kode, lalu mengetik sendiri jumlah uang yang harus dibayarkan. Cara ini praktis untuk kasir fisik, tetapi rawan human-error pada pembeli yang terburu-buru.',
            'Sebaliknya, QRIS Dinamis sudah menyematkan nominal pembayaran dan biaya layanan langsung di dalam struktur data payload EMVCo. Begitu konsumen memindai kode QR, aplikasi perbankan (BCA, Mandiri, BRI, dll.) atau e-wallet (GoPay, OVO, Dana) langsung menampilkan total tagihan pasti tanpa perlu input manual.',
          ],
          paragraphsEn: [
            'Static QRIS refers to standard merchant placards printed on store counters. Customers must scan the code and manually type the transaction amount on their phones. While convenient to deploy, it remains prone to typos, especially during rush hours.',
            'Dynamic QRIS embeds the exact transaction amount and optional service fees directly into the standardized EMVCo payload. When scanned via any banking app or e-wallet, the exact total pops up immediately with no manual input required.',
          ],
        },
        {
          heading: 'Struktur Standar EMVCo pada Tag 54',
          headingEn: 'EMVCo Standard Architecture on Tag 54',
          paragraphs: [
            'Secara teknis, kode QRIS di Indonesia mengikuti spesifikasi EMVCo QR Code Specification for Payment Systems. Di balik gambar titik-titik hitam putih tersebut tersimpan string teks terstandarisasi dengan penanda tag tertentu.',
            'Untuk menentukan nominal transaksi, data QRIS menggunakan Tag "54" yang berisi panjang karakter dan angka tagihan. Setelah nilai nominal ditambahkan, checksum di Tag "63" (CRC-16 CCITT) dihitung ulang agar valid saat dibaca oleh aplikasi perbankan mana pun.',
          ],
          paragraphsEn: [
            'Technically, Indonesian QRIS conforms to the international EMVCo QR Code Specification for Payment Systems. Behind the matrix barcode lies a standardized structured string formatted as TLV (Tag-Length-Value) blocks.',
            'Transaction amounts are represented in Tag "54" containing the string length and the exact numerical amount. Whenever this value is appended or updated, the final checksum in Tag "63" (CRC-16 CCITT) must be recalculated so that banking apps accept the payload without errors.',
          ],
          callout: {
            title: 'Catatan Penting Legalitas',
            titleEn: 'Regulatory & Compliance Note',
            text: 'Memodifikasi payload QRIS statis menjadi dinamis untuk nominal transaksi diperbolehkan dalam spesifikasi EMVCo, asalkan data merchant (NMID, Merchant Name, dan Merchant ID) tetap asli milik rekening usaha Anda.',
            textEn: 'Appending dynamic transaction amounts to an existing merchant payload is fully compliant with EMVCo specifications, provided merchant identity fields (NMID, merchant name, and acquirer IDs) remain authentic.',
            type: 'info',
          },
        },
        {
          heading: 'Keuntungan QRIS Dinamis untuk Jual Beli Online & Invoice',
          headingEn: 'Advantages for E-Commerce Invoicing & Point of Sale',
          paragraphs: [
            'Penerapan QRIS ber-nominal sangat cocok dipadukan dengan invoice elektronik, tagihan WhatsApp, atau nota digital:',
          ],
          paragraphsEn: [
            'Integrating amount-locked QRIS into electronic receipts and messaging invoices provides tangible operational advantages:',
          ],
          list: [
            'Meniadakan salah transfer atau selisih bayar dari pembeli.',
            'Mempercepat proses rekonsiliasi keuangan di mutasi rekening.',
            'Tampak lebih profesional saat dilampirkan langsung pada struk PDF atau bukti pesanan online.',
            'Pembeli merasa lebih nyaman karena cukup scan dan masukkan PIN satu kali.',
          ],
          listEn: [
            'Eliminates billing discrepancies and customer payment typos completely.',
            'Accelerates daily financial reconciliation across bank statements.',
            'Delivers a polished, professional checkout experience on PDF invoices.',
            'Improves buyer satisfaction: scan once, confirm PIN, and done.',
          ],
        },
        {
          heading: 'Kesimpulan',
          headingEn: 'Conclusion',
          paragraphs: [
            'Jika Anda sering menerima pembayaran non-tunai, beralih ke pembuatan QRIS ber-nominal untuk tagihan tertentu adalah langkah kecil yang menghemat banyak waktu verifikasi manual setiap harinya.',
          ],
          paragraphsEn: [
            'For anyone managing recurring digital receivables, generating dynamic QRIS codes with predetermined billing figures eliminates friction and saves valuable daily reconciliation effort.',
          ],
        },
      ],
    },
  },
  {
    slug: 'kenapa-gambar-webp-lebih-cepat-dibanding-jpg-png',
    title: 'Kenapa Format Gambar WebP Lebih Unggul Dibanding JPG dan PNG untuk Website?',
    titleEn: 'Why WebP Outperforms Traditional JPG and PNG Formats for Web Performance',
    excerpt: 'Penjelasan mengapa format gambar WebP mampu menghemat kuota pengunjung hingga 30%, meningkatkan skor Core Web Vitals, dan kapan Anda tetap butuh PNG.',
    excerptEn: 'Learn how Google\'s WebP image format cuts bandwidth consumption by up to 30%, enhances Core Web Vitals scores, and when you still need transparent PNGs.',
    category: 'Optimalisasi Web',
    categoryEn: 'Web Optimization',
    categorySlug: 'web-dev',
    author: {
      name: 'Tim Redaksi HakaTools',
      role: 'Web Performance & SEO',
      roleEn: 'Web Performance & SEO',
    },
    date: '24 November 2026',
    dateEn: 'November 24, 2026',
    readTime: '4 min baca',
    readTimeEn: '4 min read',
    tags: ['WebP', 'SEO', 'Kecepatan Web', 'Desain Grafis'],
    tagsEn: ['WebP', 'SEO', 'Web Speed', 'Graphic Design'],
    relatedTool: {
      name: 'WebP Converter',
      nameEn: 'WebP Converter',
      slug: 'webp-converter',
      description: 'Konversi massal JPG dan PNG ke WebP hemat kuota secara instan.',
      descriptionEn: 'Batch convert bulky JPG and PNG files into lightweight WebP images instantly.',
    },
    content: {
      lead: 'Gambar adalah penyumbang ukuran unduhan terbesar pada sebuah halaman website modern. Mengabaikan optimasi gambar berarti membiarkan loading website melambat, yang berujung pada penurunan peringkat Google Search dan hilangnya calon pelanggan.',
      leadEn: 'Images account for the largest share of page weight on the modern web. Neglecting image optimization directly slows page loads, frustrating visitors and dragging down rankings on Google Search.',
      sections: [
        {
          heading: 'Apa Sebenarnya Format WebP Itu?',
          headingEn: 'What Exactly is the WebP Format?',
          paragraphs: [
            'WebP adalah format citra modern yang dikembangkan oleh Google dengan tujuan menggantikan format lawas seperti JPEG dan PNG di internet. WebP mendukung kompresi lossy (seperti JPEG) maupun lossless (seperti PNG), bahkan mendukung kanal transparansi (alpha channel) dan animasi sederhana layaknya GIF.',
            'Berdasarkan riset resmi tim Chromium, file WebP lossless rata-rata 26% lebih kecil dibandingkan PNG sejenis, sementara WebP lossy 25-34% lebih ramping dibandingkan JPEG dengan kualitas visual setara (SSIM index identik).',
          ],
          paragraphsEn: [
            'WebP is a modern raster graphic container created by Google designed to replace legacy JPEG, PNG, and GIF formats on the web. It supports both lossy compression (like JPEG) and lossless compression (like PNG), complete with full alpha channel transparency and animation.',
            'According to official Chromium empirical studies, lossless WebP files are on average 26% lighter than equivalent PNGs, while lossy WebP files are 25% to 34% smaller than comparable JPEGs at identical perceived visual quality (SSIM index).',
          ],
        },
        {
          heading: 'Dampak Langsung pada Skor Google Core Web Vitals',
          headingEn: 'Direct Impact on Google Core Web Vitals',
          paragraphs: [
            'Google menggunakan indikator Core Web Vitals sebagai salah satu sinyal penentu peringkat SEO, khususnya metrik LCP (Largest Contentful Paint). LCP mengukur seberapa cepat elemen visual terbesar pada layar selesai dirender.',
            'Jika banner utama berukuran 1.8 MB (format JPG resolusi tinggi), browser pengguna ponsel dengan sinyal 4G standar bisa membutuhkan 2-4 detik hanya untuk mengunduh gambar tersebut. Dengan mengonversinya ke WebP kualitas 82%, ukuran file sering kali terpangkas menjadi hanya 240 KB tanpa perbedaan mata manusia yang kentara.',
          ],
          paragraphsEn: [
            'Google incorporates Core Web Vitals into its search ranking algorithm, with Largest Contentful Paint (LCP) measuring how quickly the hero element on screen completes rendering.',
            'A 1.8 MB hero banner in uncompressed JPEG format can take 2 to 4 seconds to download over typical mobile connections. Converting that image to WebP at quality level 82 usually slashes the weight down to 240 KB with zero discernible degradation to the human eye.',
          ],
          callout: {
            title: 'Kapan Masih Perlu Mempertahankan PNG?',
            titleEn: 'When Should You Still Keep PNG?',
            text: 'Gunakan PNG jika Anda butuh mengedit kembali grafis berlapis (source design) atau grafis dengan garis vektor presisi piksel yang sangat halus (misalnya screenshot panduan software bernomor). Untuk tampilan web umum, WebP adalah pilihan mutlak.',
            textEn: 'Keep raw PNGs for layered master source files or software screenshots with ultra-sharp hairline annotations. For public production websites, WebP is the superior default.',
            type: 'info',
          },
        },
        {
          heading: 'Dukungan Browser di Tahun 2026',
          headingEn: 'Browser Compatibility Standards in 2026',
          paragraphs: [
            'Beberapa tahun lalu banyak webmaster ragu memakai WebP karena takut Safari di iPhone atau peramban lama tidak menampilkannya. Di era sekarang, dukungan global WebP sudah mencapai lebih dari 97% di seluruh dunia, mencakup Chrome, Firefox, Safari iOS/macOS, Edge, dan Opera.',
          ],
          paragraphsEn: [
            'Years ago developers hesitated to adopt WebP out of concern for older Safari releases. Today, global browser support for WebP stands comfortably above 97%, seamlessly supported across Chrome, Firefox, Safari iOS/macOS, Edge, and mobile browsers worldwide.',
          ],
        },
        {
          heading: 'Kesimpulan',
          headingEn: 'Conclusion',
          paragraphs: [
            'Mengonversi aset gambar banner, thumbnail artikel, dan katalog produk ke format WebP adalah langkah optimasi performa paling mudah dengan hasil instan bagi siapa pun yang mengelola website.',
          ],
          paragraphsEn: [
            'Batch converting banners, article thumbnails, and e-commerce catalogs to WebP is one of the highest-ROI, lowest-effort optimizations available to webmasters today.',
          ],
        },
      ],
    },
  },
  {
    slug: 'memahami-format-dan-sintaks-cron-job',
    title: 'Panduan Praktis Membaca dan Menyusun Sintaks Cron Job untuk Pemula',
    titleEn: 'A Practical Guide to Reading and Writing Cron Job Expressions for Beginners',
    excerpt: 'Jangan bingung lagi melihat deretan angka bintang di crontab. Berikut cara mudah memahami 5 kolom ekspresi cron Linux untuk jadwal backup database dan otomasi tugas.',
    excerptEn: 'Demystify crontab asterisks and numbers. Here is a straightforward breakdown of the 5-field Linux cron syntax for automated backups and recurring server tasks.',
    category: 'Dev & Server',
    categoryEn: 'Dev & Server',
    categorySlug: 'dev',
    author: {
      name: 'Tim Redaksi HakaTools',
      role: 'DevOps & Backend',
      roleEn: 'DevOps & Backend',
    },
    date: '21 November 2026',
    dateEn: 'November 21, 2026',
    readTime: '4 min baca',
    readTimeEn: '4 min read',
    tags: ['Cron Job', 'Linux', 'DevOps', 'Otomasi'],
    tagsEn: ['Cron Job', 'Linux', 'DevOps', 'Automation'],
    relatedTool: {
      name: 'Cron Expression Builder',
      nameEn: 'Cron Expression Builder',
      slug: 'cron-builder',
      description: 'Rancang dan terjemahkan jadwal cron Linux ke bahasa manusia secara visual.',
      descriptionEn: 'Design and translate complex Linux cron schedules into human-readable text visually.',
    },
    content: {
      lead: 'Bagi administrator server, developer web, atau siapa pun yang mengelola VPS, cron job adalah pekerja sunyi yang menjalankan tugas penting di latar belakang: mengirim email buletin, membersihkan cache kadaluarsa, hingga backup database tengah malam.',
      leadEn: 'For system administrators, web developers, and server managers, cron jobs are silent workhorses running vital recurring tasks in the background: dispatching newsletters, purging expired cache, and backing up databases at midnight.',
      sections: [
        {
          heading: 'Struktur Dasar 5 Kolom Crontab',
          headingEn: 'The Standard 5-Field Crontab Anatomy',
          paragraphs: [
            'Ekspresi standar cron terdiri dari lima bagian yang dipisahkan oleh spasi. Setiap posisi mewakili satuan waktu tertentu dari kiri ke kanan:',
          ],
          paragraphsEn: [
            'Standard cron expressions consist of five space-separated fields representing specific time increments from left to right:',
          ],
          list: [
            'Kolom 1: Menit (0 - 59)',
            'Kolom 2: Jam (0 - 23, format 24 jam)',
            'Kolom 3: Hari dalam Bulan (1 - 31)',
            'Kolom 4: Bulan (1 - 12 atau JAN - DEC)',
            'Kolom 5: Hari dalam Minggu (0 - 6, di mana 0 adalah Minggu)',
          ],
          listEn: [
            'Field 1: Minute (0 - 59)',
            'Field 2: Hour (0 - 23 in 24-hour format)',
            'Field 3: Day of the Month (1 - 31)',
            'Field 4: Month of the Year (1 - 12 or JAN - DEC)',
            'Field 5: Day of the Week (0 - 6, where 0 represents Sunday)',
          ],
        },
        {
          heading: 'Memahami Karakter Khusus yang Sering Digunakan',
          headingEn: 'Mastering Essential Special Operators',
          paragraphs: [
            'Selain angka pasti, cron mengizinkan operator khusus untuk membuat jadwal fleksibel:',
          ],
          paragraphsEn: [
            'Beyond exact integers, cron supports wildcard operators to express complex recurrence intervals:',
          ],
          list: [
            '* (Asterisk): Berarti "setiap nilai". Bintang di kolom menit berarti setiap menit.',
            '/ (Slash): Menandakan interval kelipatan. Contoh: */15 di kolom menit berarti setiap 15 menit.',
            ', (Koma): Menentukan beberapa nilai spesifik. Contoh: 1,15 di kolom tanggal berarti tanggal 1 dan 15.',
            '- (Hyphen): Menentukan rentang berturut-turut. Contoh: 1-5 di kolom hari berarti Senin sampai Jumat.',
          ],
          listEn: [
            '* (Asterisk): Denotes "every value". An asterisk in the minute field means every single minute.',
            '/ (Step): Designates step intervals. For instance, */15 in minutes means every 15 minutes.',
            ', (Comma): Specifies discrete values. For example, 1,15 in the date field fires on the 1st and 15th.',
            '- (Range): Specifies an inclusive consecutive range. For example, 1-5 in weekday denotes Monday to Friday.',
          ],
          callout: {
            title: 'Waspadai Perbedaan Timezone Server',
            titleEn: 'Beware of Server Timezone Mismatches',
            text: 'Banyak jadwal cron yang meleset bukan karena sintaks salah, melainkan karena server VPS menggunakan zona waktu UTC, sementara Anda menjadwalkannya dengan patokan WIB (UTC+7). Periksa selalu "date" di terminal Anda.',
            textEn: 'Many scheduled jobs fail to run on intended hours not due to syntax bugs, but because the hosting server defaults to UTC while the schedule was planned against local time. Always check "date" in your terminal.',
            type: 'warning',
          },
        },
        {
          heading: 'Contoh Pola Jadwal yang Paling Sering Digunakan',
          headingEn: 'Common Real-World Schedule Recipes',
          paragraphs: [
            'Berikut beberapa kombinasi yang lazim dipakai dalam operasional produksi sehari-hari:',
          ],
          paragraphsEn: [
            'Here are standard expressions widely deployed in real-world infrastructure:',
          ],
          list: [
            '0 0 * * * = Eksekusi tepat tengah malam setiap hari (cocok untuk rekap harian).',
            '0 2 * * 0 = Setiap hari Minggu jam 02.00 dini hari (cocok untuk backup mingguan).',
            '*/30 * * * * = Berjalan setiap 30 menit sekali sepanjang hari.',
            '0 9 * * 1-5 = Jam 09.00 pagi setiap hari kerja (Senin s/d Jumat).',
          ],
          listEn: [
            '0 0 * * * = Fires exactly at midnight every day (ideal for daily batch reconciliation).',
            '0 2 * * 0 = Fires every Sunday at 02:00 AM (standard for weekly backup rotations).',
            '*/30 * * * * = Runs every 30 minutes throughout the day.',
            '0 9 * * 1-5 = Runs at 09:00 AM on weekdays (Monday through Friday).',
          ],
        },
        {
          heading: 'Kesimpulan',
          headingEn: 'Conclusion',
          paragraphs: [
            'Meskipun awalnya terlihat rumit, membaca sintaks cron sebenarnya hanya soal mengingat urutan kelima kolomnya. Menggunakan generator visual bisa meminimalisir kesalahan konyol yang membuat server Anda bekerja di waktu yang keliru.',
          ],
          paragraphsEn: [
            'While crontab syntax may initially appear cryptic, remembering the five-position progression makes it second nature. Using a visual builder eliminates human miscalculations.',
          ],
        },
      ],
    },
  },
  {
    slug: 'alasan-jangan-pakai-satu-password-sama',
    title: 'Mengapa Menggunakan Satu Password untuk Semua Akun Sangat Berisiko?',
    titleEn: 'Why Reusing the Same Password Across Multiple Accounts Puts You at Extreme Risk',
    excerpt: 'Pelajari mekanisme serangan Credential Stuffing dan mengapa satu kebocoran data di situs kecil bisa membuka kunci akun email, marketplace, hingga mobile banking Anda.',
    excerptEn: 'Learn how Credential Stuffing attacks operate and why a minor security breach on an obscure website can unlock your primary email, shopping, and financial accounts.',
    category: 'Keamanan Digital',
    categoryEn: 'Digital Security',
    categorySlug: 'keamanan',
    author: {
      name: 'Tim Redaksi HakaTools',
      role: 'Edukasi Keamanan Siber',
      roleEn: 'Cybersecurity Education',
    },
    date: '19 November 2026',
    dateEn: 'November 19, 2026',
    readTime: '5 min baca',
    readTimeEn: '5 min read',
    tags: ['Keamanan Akun', 'Password', 'Cyber Security', 'Privasi'],
    tagsEn: ['Account Security', 'Passwords', 'Cybersecurity', 'Privacy'],
    relatedTool: {
      name: 'Password Generator Acak',
      nameEn: 'Random Password Generator',
      slug: 'password-generator',
      description: 'Hasilkan kata sandi kuat dengan kombinasi simbol, angka, dan karakter unik.',
      descriptionEn: 'Generate strong cryptographically random passwords with customizable symbols and digits.',
    },
    content: {
      lead: 'Kita semua tahu betapa melelahkannya mengingat puluhan kombinasi sandi yang berbeda. Godaan untuk membuat satu kata sandi favorit dan menerapkannya di email, media sosial, toko online, hingga akun game memang sangat besar. Sayangnya, ini adalah celah nomor satu yang paling disukai peretas.',
      leadEn: 'Remembering dozens of distinct login credentials is undeniably exhausting. The temptation to pick a single reliable password and reuse it across email, social media, shopping sites, and streaming services is widespread—yet it remains the single greatest vulnerability exploited by attackers.',
      sections: [
        {
          heading: 'Bagaimana Kebocoran Data Bekerja: Serangan Credential Stuffing',
          headingEn: 'How Data Breaches Work: The Credential Stuffing Threat',
          paragraphs: [
            'Banyak orang mengira akun mereka baru akan terancam jika platform besar seperti Google atau Apple diretas. Kenyataannya berbeda: peretas sering kali mengincar forum komunitas kecil, website toko online lokal, atau aplikasi uji coba yang sistem keamanannya lemah.',
            'Ketika website kecil tersebut bocor, peretas mendapatkan pasangan email dan kata sandi Anda. Menggunakan bot otomatis, peretas kemudian mencoba pasangan kredensial tersebut ke ratusan platform populer lainnya dalam hitungan detik. Teknik ini dikenal sebagai Credential Stuffing.',
          ],
          paragraphsEn: [
            'Users frequently assume their accounts are only endangered if tech giants like Google or Apple suffer a compromise. In reality, malicious actors routinely target small community forums, regional e-commerce stores, or hobbyist platforms with outdated databases.',
            'When such a secondary site is breached, attackers harvest your email and password combination. Using automated botnets, they immediately attempt those credentials across hundreds of high-value services within seconds—a method known as Credential Stuffing.',
          ],
        },
        {
          heading: 'Kriteria Kata Sandi yang Tahan dari Brute-Force',
          headingEn: 'Attributes of a Brute-Force Resistant Password',
          paragraphs: [
            'Kemampuan komputasi kartu grafis modern (GPU) memungkinkan pelaku memecahkan kata sandi pendek dalam hitungan detik melalui kamus data (dictionary attack).',
          ],
          paragraphsEn: [
            'Modern cloud GPUs can hash hundreds of billions of password candidates per second, cracking short alphanumeric strings almost instantly via automated dictionary attacks.',
          ],
          list: [
            'Panjang minimal 14 hingga 16 karakter: Panjang karakter jauh lebih menentukan ketahanan dibanding kombinasi rumit yang hanya 8 karakter.',
            'Kombinasi 4 elemen: Huruf besar (A-Z), huruf kecil (a-z), angka (0-9), dan simbol khusus (@, #, $, %, !).',
            'Bebas dari informasi pribadi: Jangan gunakan tanggal lahir, nama anak/hewan peliharaan, atau plat nomor kendaraan.',
          ],
          listEn: [
            'Length of at least 14 to 16 characters: Length exponentially boosts mathematical entropy far more than complex 8-character passwords.',
            'Diverse 4-element set: Uppercase (A-Z), lowercase (a-z), numerals (0-9), and punctuation symbols.',
            'Zero personal information: Avoid birthdates, pet names, street addresses, or sequential numerals.',
          ],
          callout: {
            title: 'Gunakan Password Manager',
            titleEn: 'Adopt a Dedicated Password Manager',
            text: 'Jangan coba menghafal 30 kata sandi acak di kepala Anda. Manfaatkan pengelola kata sandi bawaan browser modern (Google Password Manager, Apple Keychain) atau aplikasi terpercaya seperti Bitwarden.',
            textEn: 'Do not attempt to memorize dozens of random hashes. Rely on your browser\'s built-in keychain or reputable encrypted managers like Bitwarden or 1Password.',
            type: 'tip',
          },
        },
        {
          heading: 'Langkah Preventif Tambahan: Aktifkan 2FA',
          headingEn: 'Secondary Defense: Always Turn on 2FA',
          paragraphs: [
            'Bahkan jika kata sandi Anda suatu saat bocor tanpa Anda ketahui, Two-Factor Authentication (2FA) bertindak sebagai dinding kedua. Pilih metode verifikasi aplikasi autentikator (Google Authenticator atau Microsoft Authenticator) daripada SMS jika memungkinkan, untuk menghindari pembajakan nomor ponsel (SIM swapping).',
          ],
          paragraphsEn: [
            'Even if your master credential surfaces in a third-party breach, Two-Factor Authentication (2FA) stops unauthorized takeovers. Whenever possible, choose time-based authenticator apps (Google or Microsoft Authenticator) over SMS to prevent SIM-swapping vulnerabilities.',
          ],
        },
        {
          heading: 'Kesimpulan',
          headingEn: 'Conclusion',
          paragraphs: [
            'Keamanan digital bukan soal menjadi paranoid, melainkan membangun kebiasaan higienis dalam mengelola akun online. Mulailah mengganti sandi akun email utama Anda dengan kombinasi unik berkekuatan tinggi hari ini.',
          ],
          paragraphsEn: [
            'Practical digital hygiene is not about paranoia; it is about eliminating single points of failure. Start by securing your primary email inbox with a unique high-entropy password today.',
          ],
        },
      ],
    },
  },
];

/**
 * Returns localized version of a blog post according to current language
 */
export function getLocalizedBlogPost(post: BlogPost, lang: 'id' | 'en') {
  if (lang === 'en') {
    return {
      slug: post.slug,
      title: post.titleEn,
      excerpt: post.excerptEn,
      category: post.categoryEn,
      categorySlug: post.categorySlug,
      author: {
        name: post.author.name,
        role: post.author.roleEn,
      },
      date: post.dateEn,
      readTime: post.readTimeEn,
      tags: post.tagsEn,
      relatedTool: {
        name: post.relatedTool.nameEn,
        slug: post.relatedTool.slug,
        description: post.relatedTool.descriptionEn,
      },
      content: {
        lead: post.content.leadEn,
        sections: post.content.sections.map((s) => ({
          heading: s.headingEn || s.heading,
          paragraphs: s.paragraphsEn || s.paragraphs,
          list: s.listEn || s.list,
          callout: s.callout
            ? {
                title: s.callout.titleEn || s.callout.title,
                text: s.callout.textEn || s.callout.text,
                type: s.callout.type,
              }
            : undefined,
        })),
      },
    };
  }

  // Indonesian default
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    categorySlug: post.categorySlug,
    author: post.author,
    date: post.date,
    readTime: post.readTime,
    tags: post.tags,
    relatedTool: post.relatedTool,
    content: post.content,
  };
}

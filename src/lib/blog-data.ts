export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  author: {
    name: string;
    role: string;
  };
  date: string;
  readTime: string;
  tags: string[];
  relatedTool: {
    name: string;
    slug: string;
    description: string;
  };
  content: {
    lead: string;
    sections: {
      heading: string;
      paragraphs: string[];
      list?: string[];
      callout?: {
        title: string;
        text: string;
        type?: 'info' | 'tip' | 'warning';
      };
    }[];
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'panduan-menggabungkan-mengecilkan-pdf-aman',
    title: 'Panduan Menggabungkan dan Mengecilkan Ukuran PDF Tanpa Takut Data Bocor',
    excerpt: 'Langkah praktis menyatukan lampiran dokumen dan memperkecil file PDF agar lolos portal lamaran kerja maupun administrasi kantor, tanpa khawatir data sensitif terunggah ke server asing.',
    category: 'Dokumen & PDF',
    categorySlug: 'dokumen',
    author: {
      name: 'Tim Redaksi HakaTools',
      role: 'Spesialis Privasi Digital',
    },
    date: '28 November 2026',
    readTime: '4 min baca',
    tags: ['PDF', 'Kompresi File', 'Privasi Data', 'Lamaran Kerja'],
    relatedTool: {
      name: 'PDF Merger & Splitter',
      slug: 'pdf-merger',
      description: 'Satukan dan pecah file PDF langsung di browser tanpa upload ke server.',
    },
    content: {
      lead: 'Hampir setiap orang yang pernah melamar pekerjaan atau mengurus administrasi perizinan pasti pernah menghadapi syarat: "Upload seluruh berkas (KTP, Ijazah, CV, Portofolio) dalam 1 file PDF maksimal 2 MB". Masalahnya, menyatukan berkas sekaligus menjaga ukurannya tetap kecil sering membuat pusing, apalagi jika menyangkut data sensitif.',
      sections: [
        {
          heading: 'Mengapa Jangan Asal Upload Dokumen Pribadi ke Sembarang Web Online?',
          paragraphs: [
            'Banyak situs pengolah PDF konvensional yang bekerja dengan cara mengunggah dokumen Anda terlebih dahulu ke server cloud mereka, memprosesnya di sana, baru kemudian memberikan tautan unduh. Untuk file publik mungkin tidak berisiko, tetapi jika dokumen tersebut memuat nomor induk kependudukan, ijazah, slip gaji, atau rekening koran, menitipkan file ke server luar negeri membuka risiko privasi yang nyata.',
            'Solusi yang lebih aman adalah memanfaatkan pemrosesan berkas sisi klien (client-side). Dokumen diolah langsung oleh mesin peramban (browser) di laptop atau ponsel Anda sendiri menggunakan WebAssembly dan API JavaScript lokal, sehingga tidak ada data yang keluar dari perangkat.',
          ],
          callout: {
            title: 'Tips Keamanan Dokumen',
            text: 'Periksa selalu apakah konverter online yang Anda gunakan dapat bekerja saat koneksi internet Anda matikan sesaat setelah halaman selesai dimuat. Jika tetap bekerja, berarti proses 100% lokal.',
            type: 'tip',
          },
        },
        {
          heading: 'Langkah Menggabungkan Dokumen Menjadi Satu File Rapi',
          paragraphs: [
            'Sebelum menggabungkan berkas, pastikan urutan dokumen sudah terencana dengan baik. Format standar yang paling umum diterima HRD dan instansi adalah:',
          ],
          list: [
            'Halaman 1: Surat Lamaran (Cover Letter)',
            'Halaman 2-3: Curriculum Vitae (CV / Resume)',
            'Halaman 4: Salinan Ijazah dan Transkrip Nilai Terakhir',
            'Halaman 5: Sertifikat Kompetensi atau Pelatihan Terkait',
            'Halaman 6: Salinan Identitas Pendukung (jika diminta)',
          ],
        },
        {
          heading: 'Strategi Mengecilkan Ukuran Tanpa Mengorbankan Keterbacaan Teks',
          paragraphs: [
            'Kerap kali ukuran file PDF membengkak karena scan gambar resolusi tinggi (misalnya foto dokumen 300 DPI dengan ukuran 5-8 MB per lembar). Cara paling efektif merampingkannya adalah menurunkan skala gambar ke 150 DPI sebelum dikonversi ke PDF.',
            'Pada resolusi 150 DPI, teks pada scan KTP atau ijazah masih sangat tajam saat dicetak maupun diperbesar di layar, namun bobot filenya turun hingga 70-80%. Anda bisa memanfaatkan kompresor gambar terlebih dahulu sebelum menggabungkannya ke dalam PDF.',
          ],
        },
        {
          heading: 'Ringkasan',
          paragraphs: [
            'Menyiapkan berkas PDF yang rapi, berukuran proporsional, dan terhindar dari kebocoran data pribadi sebenarnya sangat sederhana jika Anda menggunakan alat yang tepat. Hindari menitipkan berkas KTP atau ijazah ke cloud yang tidak jelas regulasinya, dan selalu periksa ulang file akhir sebelum dikirim ke penerima.',
          ],
        },
      ],
    },
  },
  {
    slug: 'cara-membuat-qris-dinamis-nominal-otomatis',
    title: 'Mengenal QRIS Dinamis: Cara Praktis Pasang Nominal Otomatis untuk Transaksi Bisnis',
    excerpt: 'Ketahui perbedaan mendasar QRIS statis vs dinamis, serta bagaimana pedagang, freelancer, dan UMKM dapat membuat QRIS dengan nominal yang sudah terkunci demi mencegah salah bayar.',
    category: 'Keuangan Digital',
    categorySlug: 'keuangan',
    author: {
      name: 'Tim Redaksi HakaTools',
      role: 'Riset Pembayaran Digital',
    },
    date: '26 November 2026',
    readTime: '5 min baca',
    tags: ['QRIS', 'UMKM', 'Pembayaran Digital', 'Fintech'],
    relatedTool: {
      name: 'QRIS Generator Dinamis',
      slug: 'qris-generator',
      description: 'Ubah kode QRIS statis jadi QRIS nominal dinamis instan dan valid.',
    },
    content: {
      lead: 'Bagi pelaku usaha mikro, kecil, maupun penjual online di Indonesia, QRIS (Quick Response Code Indonesian Standard) sudah menjadi metode pembayaran wajib. Namun, masih banyak yang mengeluhkan pelanggan salah ketik nominal saat membayar: ada yang kurang nol, salah hitung kembalian, atau bahkan keliru memasukkan angka.',
      sections: [
        {
          heading: 'Perbedaan Utama QRIS Statis dan QRIS Dinamis',
          paragraphs: [
            'QRIS Statis adalah kode QR yang dicetak di atas stiker akrilik di kasir. Pelanggan harus memindai kode, lalu mengetik sendiri jumlah uang yang harus dibayarkan. Cara ini praktis untuk kasir fisik, tetapi rawan human-error pada pembeli yang terburu-buru.',
            'Sebaliknya, QRIS Dinamis sudah menyematkan nominal pembayaran dan biaya layanan langsung di dalam struktur data payload EMVCo. Begitu konsumen memindai kode QR, aplikasi perbankan (BCA, Mandiri, BRI, dll.) atau e-wallet (GoPay, OVO, Dana) langsung menampilkan total tagihan pasti tanpa perlu input manual.',
          ],
        },
        {
          heading: 'Struktur Standar EMVCo pada Tag 54',
          paragraphs: [
            'Secara teknis, kode QRIS di Indonesia mengikuti spesifikasi EMVCo QR Code Specification for Payment Systems. Di balik gambar titik-titik hitam putih tersebut tersimpan string teks terstandarisasi dengan penanda tag tertentu.',
            'Untuk menentukan nominal transaksi, data QRIS menggunakan Tag "54" yang berisi panjang karakter dan angka tagihan. Setelah nilai nominal ditambahkan, checksum di Tag "63" (CRC-16 CCITT) dihitung ulang agar valid saat dibaca oleh aplikasi perbankan mana pun.',
          ],
          callout: {
            title: 'Catatan Penting Legalitas',
            text: 'Memodifikasi payload QRIS statis menjadi dinamis untuk nominal transaksi diperbolehkan dalam spesifikasi EMVCo, asalkan data merchant (NMID, Merchant Name, dan Merchant ID) tetap asli milik rekening usaha Anda.',
            type: 'info',
          },
        },
        {
          heading: 'Keuntungan QRIS Dinamis untuk Jual Beli Online & Invoice',
          paragraphs: [
            'Penerapan QRIS ber-nominal sangat cocok dipadukan dengan invoice elektronik, tagihan WhatsApp, atau nota digital:',
          ],
          list: [
            'Meniadakan salah transfer atau selisih bayar dari pembeli.',
            'Mempercepat proses rekonsiliasi keuangan di mutasi rekening.',
            'Tampak lebih profesional saat dilampirkan langsung pada struk PDF atau bukti pesanan online.',
            'Pembeli merasa lebih nyaman karena cukup scan dan masukkan PIN satu kali.',
          ],
        },
        {
          heading: 'Kesimpulan',
          paragraphs: [
            'Jika Anda sering menerima pembayaran non-tunai, beralih ke pembuatan QRIS ber-nominal untuk tagihan tertentu adalah langkah kecil yang menghemat banyak waktu verifikasi manual setiap harinya.',
          ],
        },
      ],
    },
  },
  {
    slug: 'kenapa-gambar-webp-lebih-cepat-dibanding-jpg-png',
    title: 'Kenapa Format Gambar WebP Lebih Unggul Dibanding JPG dan PNG untuk Website?',
    excerpt: 'Penjelasan mengapa format gambar WebP mampu menghemat kuota pengunjung hingga 30%, meningkatkan skor Core Web Vitals, dan kapan Anda tetap butuh PNG.',
    category: 'Optimalisasi Web',
    categorySlug: 'web-dev',
    author: {
      name: 'Tim Redaksi HakaTools',
      role: 'Web Performance & SEO',
    },
    date: '24 November 2026',
    readTime: '4 min baca',
    tags: ['WebP', 'SEO', 'Kecepatan Web', 'Desain Grafis'],
    relatedTool: {
      name: 'WebP Converter',
      slug: 'webp-converter',
      description: 'Konversi massal JPG dan PNG ke WebP hemat kuota secara instan.',
    },
    content: {
      lead: 'Gambar adalah penyumbang ukuran unduhan terbesar pada sebuah halaman website modern. Mengabaikan optimasi gambar berarti membiarkan loading website melambat, yang berujung pada penurunan peringkat Google Search dan hilangnya calon pelanggan.',
      sections: [
        {
          heading: 'Apa Sebenarnya Format WebP Itu?',
          paragraphs: [
            'WebP adalah format citra modern yang dikembangkan oleh Google dengan tujuan menggantikan format lawas seperti JPEG dan PNG di internet. WebP mendukung kompresi lossy (seperti JPEG) maupun lossless (seperti PNG), bahkan mendukung kanal transparansi (alpha channel) dan animasi sederhana layaknya GIF.',
            'Berdasarkan riset resmi tim Chromium, file WebP lossless rata-rata 26% lebih kecil dibandingkan PNG sejenis, sementara WebP lossy 25-34% lebih ramping dibandingkan JPEG dengan kualitas visual setara (SSIM index identik).',
          ],
        },
        {
          heading: 'Dampak Langsung pada Skor Google Core Web Vitals',
          paragraphs: [
            'Google menggunakan indikator Core Web Vitals sebagai salah satu sinyal penentu peringkat SEO, khususnya metrik LCP (Largest Contentful Paint). LCP mengukur seberapa cepat elemen visual terbesar pada layar selesai dirender.',
            'Jika banner utama berukuran 1.8 MB (format JPG resolusi tinggi), browser pengguna ponsel dengan sinyal 4G standar bisa membutuhkan 2-4 detik hanya untuk mengunduh gambar tersebut. Dengan mengonversinya ke WebP kualitas 82%, ukuran file sering kali terpangkas menjadi hanya 240 KB tanpa perbedaan mata manusia yang kentara.',
          ],
          callout: {
            title: 'Kapan Masih Perlu Mempertahankan PNG?',
            text: 'Gunakan PNG jika Anda butuh mengedit kembali grafis berlapis (source design) atau grafis dengan garis vektor presisi piksel yang sangat halus (misalnya screenshot panduan software bernomor). Untuk tampilan web umum, WebP adalah pilihan mutlak.',
            type: 'info',
          },
        },
        {
          heading: 'Dukungan Browser di Tahun 2026',
          paragraphs: [
            'Beberapa tahun lalu banyak webmaster ragu memakai WebP karena takut Safari di iPhone atau peramban lama tidak menampilkannya. Di era sekarang, dukungan global WebP sudah mencapai lebih dari 97% di seluruh dunia, mencakup Chrome, Firefox, Safari iOS/macOS, Edge, dan Opera.',
          ],
        },
        {
          heading: 'Kesimpulan',
          paragraphs: [
            'Mengonversi aset gambar banner, thumbnail artikel, dan katalog produk ke format WebP adalah langkah optimasi performa paling mudah dengan hasil instan bagi siapa pun yang mengelola website.',
          ],
        },
      ],
    },
  },
  {
    slug: 'memahami-format-dan-sintaks-cron-job',
    title: 'Panduan Praktis Membaca dan Menyusun Sintaks Cron Job untuk Pemula',
    excerpt: 'Jangan bingung lagi melihat deretan angka bintang di crontab. Berikut cara mudah memahami 5 kolom ekspresi cron Linux untuk jadwal backup database dan otomasi tugas.',
    category: 'Dev & Server',
    categorySlug: 'dev',
    author: {
      name: 'Tim Redaksi HakaTools',
      role: 'DevOps & Backend',
    },
    date: '21 November 2026',
    readTime: '4 min baca',
    tags: ['Cron Job', 'Linux', 'DevOps', 'Otomasi'],
    relatedTool: {
      name: 'Cron Expression Builder',
      slug: 'cron-builder',
      description: 'Rancang dan terjemahkan jadwal cron Linux ke bahasa manusia secara visual.',
    },
    content: {
      lead: 'Bagi administrator server, developer web, atau siapa pun yang mengelola VPS, cron job adalah pekerja sunyi yang menjalankan tugas penting di latar belakang: mengirim email buletin, membersihkan cache kadaluarsa, hingga backup database tengah malam.',
      sections: [
        {
          heading: 'Struktur Dasar 5 Kolom Crontab',
          paragraphs: [
            'Ekspresi standar cron terdiri dari lima bagian yang dipisahkan oleh spasi. Setiap posisi mewakili satuan waktu tertentu dari kiri ke kanan:',
          ],
          list: [
            'Kolom 1: Menit (0 - 59)',
            'Kolom 2: Jam (0 - 23, format 24 jam)',
            'Kolom 3: Hari dalam Bulan (1 - 31)',
            'Kolom 4: Bulan (1 - 12 atau JAN - DEC)',
            'Kolom 5: Hari dalam Minggu (0 - 6, di mana 0 adalah Minggu)',
          ],
        },
        {
          heading: 'Memahami Karakter Khusus yang Sering Digunakan',
          paragraphs: [
            'Selain angka pasti, cron mengizinkan operator khusus untuk membuat jadwal fleksibel:',
          ],
          list: [
            '* (Asterisk): Berarti "setiap nilai". Bintang di kolom menit berarti setiap menit.',
            '/ (Slash): Menandakan interval kelipatan. Contoh: */15 di kolom menit berarti setiap 15 menit.',
            ', (Koma): Menentukan beberapa nilai spesifik. Contoh: 1,15 di kolom tanggal berarti tanggal 1 dan 15.',
            '- (Hyphen): Menentukan rentang berturut-turut. Contoh: 1-5 di kolom hari berarti Senin sampai Jumat.',
          ],
          callout: {
            title: 'Waspadai Perbedaan Timezone Server',
            text: 'Banyak jadwal cron yang meleset bukan karena sintaks salah, melainkan karena server VPS menggunakan zona waktu UTC, sementara Anda menjadwalkannya dengan patokan WIB (UTC+7). Periksa selalu "date" di terminal Anda.',
            type: 'warning',
          },
        },
        {
          heading: 'Contoh Pola Jadwal yang Paling Sering Digunakan',
          paragraphs: [
            'Berikut beberapa kombinasi yang lazim dipakai dalam operasional produksi sehari-hari:',
          ],
          list: [
            '0 0 * * * = Eksekusi tepat tengah malam setiap hari (cocok untuk rekap harian).',
            '0 2 * * 0 = Setiap hari Minggu jam 02.00 dini hari (cocok untuk backup mingguan).',
            '*/30 * * * * = Berjalan setiap 30 menit sekali sepanjang hari.',
            '0 9 * * 1-5 = Jam 09.00 pagi setiap hari kerja (Senin s/d Jumat).',
          ],
        },
        {
          heading: 'Kesimpulan',
          paragraphs: [
            'Meskipun awalnya terlihat rumit, membaca sintaks cron sebenarnya hanya soal mengingat urutan kelima kolomnya. Menggunakan generator visual bisa meminimalisir kesalahan konyol yang membuat server Anda bekerja di waktu yang keliru.',
          ],
        },
      ],
    },
  },
  {
    slug: 'alasan-jangan-pakai-satu-password-sama',
    title: 'Mengapa Menggunakan Satu Password untuk Semua Akun Sangat Berisiko?',
    excerpt: 'Pelajari mekanisme serangan Credential Stuffing dan mengapa satu kebocoran data di situs kecil bisa membuka kunci akun email, marketplace, hingga mobile banking Anda.',
    category: 'Keamanan Digital',
    categorySlug: 'keamanan',
    author: {
      name: 'Tim Redaksi HakaTools',
      role: 'Edukasi Keamanan Siber',
    },
    date: '19 November 2026',
    readTime: '5 min baca',
    tags: ['Keamanan Akun', 'Password', 'Cyber Security', 'Privasi'],
    relatedTool: {
      name: 'Password Generator Acak',
      slug: 'password-generator',
      description: 'Hasilkan kata sandi kuat dengan kombinasi simbol, angka, dan karakter unik.',
    },
    content: {
      lead: 'Kita semua tahu betapa melelahkannya mengingat puluhan kombinasi sandi yang berbeda. Godaan untuk membuat satu kata sandi favorit dan menerapkannya di email, media sosial, toko online, hingga akun game memang sangat besar. Sayangnya, ini adalah celah nomor satu yang paling disukai peretas.',
      sections: [
        {
          heading: 'Bagaimana Kebocoran Data Bekerja: Serangan Credential Stuffing',
          paragraphs: [
            'Banyak orang mengira akun mereka baru akan terancam jika platform besar seperti Google atau Apple diretas. Kenyataannya berbeda: peretas sering kali mengincar forum komunitas kecil, website toko online lokal, atau aplikasi uji coba yang sistem keamanannya lemah.',
            'Ketika website kecil tersebut bocor, peretas mendapatkan pasangan email dan kata sandi Anda. Menggunakan bot otomatis, peretas kemudian mencoba pasangan kredensial tersebut ke ratusan platform populer lainnya dalam hitungan detik. Teknik ini dikenal sebagai Credential Stuffing.',
          ],
        },
        {
          heading: 'Kriteria Kata Sandi yang Tahan dari Brute-Force',
          paragraphs: [
            'Kemampuan komputasi kartu grafis modern (GPU) memungkinkan pelaku memecahkan kata sandi pendek dalam hitungan detik melalui kamus data (dictionary attack).',
          ],
          list: [
            'Panjang minimal 14 hingga 16 karakter: Panjang karakter jauh lebih menentukan ketahanan dibanding kombinasi rumit yang hanya 8 karakter.',
            'Kombinasi 4 elemen: Huruf besar (A-Z), huruf kecil (a-z), angka (0-9), dan simbol khusus (@, #, $, %, !).',
            'Bebas dari informasi pribadi: Jangan gunakan tanggal lahir, nama anak/hewan peliharaan, atau plat nomor kendaraan.',
          ],
          callout: {
            title: 'Gunakan Password Manager',
            text: 'Jangan coba menghafal 30 kata sandi acak di kepala Anda. Manfaatkan pengelola kata sandi bawaan browser modern (Google Password Manager, Apple Keychain) atau aplikasi terpercaya seperti Bitwarden.',
            type: 'tip',
          },
        },
        {
          heading: 'Langkah Preventif Tambahan: Aktifkan 2FA',
          paragraphs: [
            'Bahkan jika kata sandi Anda suatu saat bocor tanpa Anda ketahui, Two-Factor Authentication (2FA) bertindak sebagai dinding kedua. Pilih metode verifikasi aplikasi autentikator (Google Authenticator atau Microsoft Authenticator) daripada SMS jika memungkinkan, untuk menghindari pembajakan nomor ponsel (SIM swapping).',
          ],
        },
        {
          heading: 'Kesimpulan',
          paragraphs: [
            'Keamanan digital bukan soal menjadi paranoid, melainkan membangun kebiasaan higienis dalam mengelola akun online. Mulailah mengganti sandi akun email utama Anda dengan kombinasi unik berkekuatan tinggi hari ini.',
          ],
        },
      ],
    },
  },
];

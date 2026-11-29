import React from 'react';
import type { Metadata } from 'next';
import { ShieldCheck, Lock, EyeOff, ServerOff, Database, Scale, Globe2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi (Privacy Policy) — HakaTools.net',
  description:
    'Kebijakan Privasi resmi HakaTools.net. Kami mematuhi UU Pelindungan Data Pribadi (UU PDP No. 27/2022) dan standar GDPR dengan arsitektur 100% Client-Side zero-retention.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header Banner */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800">
          <ShieldCheck className="w-3.5 h-3.5" />
          Standar Privasi Global & UU PDP RI
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Kebijakan Privasi (Privacy Policy)
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Domain Resmi: <strong>hakatools.net</strong> • Terakhir diperbarui: 28 November 2026 • Berlaku Efektif Segera
        </p>
      </div>

      {/* 3 Keunggulan Privasi Arsitektur */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center">
            <ServerOff className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
            Zero Server Uploads
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Semua file gambar (JPG to PDF), dokumen Word, dan teks rahasia diproses murni di memori browser Anda tanpa pernah diunggah ke internet.
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center">
            <Database className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
            Penyimpanan Lokal Saja
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Data preferensi tampilan (tema gelap atau bookmark alat favorit) hanya tersimpan di HTML5 LocalStorage peramban Anda sendiri.
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
            <EyeOff className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
            Bebas Pelacak Pihak Ketiga
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Kami tidak menggunakan cookie pelacak lintas situs yang melanggar privasi atau menjual kebiasaan penjelajahan Anda ke pihak mana pun.
          </p>
        </div>
      </div>

      {/* Dokumen Hukum Lengkap */}
      <div className="prose dark:prose-invert max-w-none text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-8">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            1. Komitmen Privasi HakaTools.net
          </h2>
          <p>
            Selamat datang di <strong>HakaTools.net</strong> (&quot;kami&quot;, &quot;layanan&quot;, atau &quot;platform&quot;). Kami menyadari sepenuhnya bahwa privasi Anda adalah hak asasi yang paling berharga. Kebijakan Privasi ini disusun sebagai bentuk transparansi penuh dan kepatuhan kami terhadap <strong>Undang-Undang Republik Indonesia Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)</strong> serta prinsip-prinsip <em>General Data Protection Regulation (GDPR)</em>.
          </p>
          <p>
            Prinsip utama HakaTools.net adalah <strong>&quot;Privacy by Design and by Default&quot;</strong>: kami membangun seluruh peralatan utilitas dengan arsitektur <em>Client-Side Computing</em> sehingga data pengguna tidak pernah melewati, diolah, atau disimpan pada server terpusat.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            2. Klasifikasi Data & Mekanisme Pengolahan (Zero-Retention)
          </h2>
          <p>
            Dalam menggunakan layanan di HakaTools.net, Anda berhak mengetahui secara rinci bagaimana setiap jenis data ditangani:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>File Gambar & Dokumen (JPG to PDF, Image Compressor, Word to PDF):</strong> File gambar atau dokumen yang Anda pilih untuk dikonversi diproses sepenuhnya di dalam memori peramban (JavaScript Web APIs & HTML5 Canvas). File tidak pernah ditransmisikan keluar melalui koneksi internet. Saat Anda menutup tab peramban, seluruh data dalam memori tersebut langsung terhapus secara permanen.
            </li>
            <li>
              <strong>Teks, Sandi, & Token JWT:</strong> Input teks pada penghitung kata, pengubah huruf, pembaca JWT, atau generator kata sandi diolah menggunakan fungsi matematika CPU perangkat lokal Anda. Kami tidak memiliki salinan, log, ataupun database penyimpanan teks Anda.
            </li>
            <li>
              <strong>Data Log Teknis Server Standar:</strong> Ketika Anda mengakses URL situs melalui peramban, server CDN kami (misalnya Cloudflare atau Vercel) secara otomatis menerima metadata jaringan standar HTTP (seperti alamat IP publik peramban Anda, jenis browser, dan kode status HTTP) untuk keperluan routing jaringan dan perlindungan terhadap serangan DDoS. Data teknis sementara ini tidak dihubungkan dengan identitas pribadi Anda.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            3. Penggunaan Teknologi Penyimpanan Lokal (HTML5 LocalStorage)
          </h2>
          <p>
            HakaTools.net <strong>TIDAK MENGGUNAKAN</strong> cookies iklan penargetan pihak ketiga (*third-party advertising cookies*). Kami hanya memanfaatkan fitur penyimpanan lokal peramban (*HTML5 LocalStorage*) yang bersifat lokal di gadget Anda untuk fungsi berikut:
          </p>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2 not-prose text-xs">
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span className="font-mono font-bold text-orange-600 dark:text-orange-400">theme</span>
              <span className="text-slate-500">Mengingat pilihan mode tampilan gelap (Dark) atau terang (Light).</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="font-mono font-bold text-orange-600 dark:text-orange-400">microtools_favorites</span>
              <span className="text-slate-500">Menyimpan daftar ID alat yang Anda tandai sebagai favorit.</span>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            4. Hak-Hak Pengguna Berdasarkan Hukum Privasi
          </h2>
          <p>
            Sesuai dengan regulasi pelindungan data pribadi yang berlaku, Anda memiliki hak penuh untuk:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Menolak atau menghapus seluruh data LocalStorage kapan saja melalui menu pengaturan browser Anda.</li>
            <li>Menggunakan seluruh peralatan kami secara anonim tanpa kewajiban menyerahkan alamat email, nomor telepon, atau data identitas lainnya.</li>
            <li>Mengajukan pertanyaan atau laporan terkait praktik privasi kami melalui kontak resmi.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            5. Keamanan Transmisi Data (SSL/TLS Encryption)
          </h2>
          <p>
            Semua komunikasi antara peramban Anda dan situs HakaTools.net dienkripsi secara ketat menggunakan protokol <strong>HTTPS (Transport Layer Security / TLS 1.3)</strong> bersertifikat SSL 256-bit standar industri perbankan untuk mencegah penyadapan *Man-in-the-Middle* (MitM).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            6. Kontak Petugas Privasi Data
          </h2>
          <p>
            Apabila Anda memiliki pertanyaan, klarifikasi, atau masukan terkait Kebijakan Privasi ini, silakan hubungi tim kepatuhan kami melalui:
          </p>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 not-prose text-xs space-y-1">
            <div className="font-bold text-slate-900 dark:text-slate-100">Tim Kepatuhan Privasi HakaTools.net</div>
            <div className="text-slate-600 dark:text-slate-400">Email: <a href="mailto:privacy@hakatools.net" className="text-orange-600 hover:underline">privacy@hakatools.net</a> / <a href="mailto:support@hakatools.net" className="text-orange-600 hover:underline">support@hakatools.net</a></div>
            <div className="text-slate-600 dark:text-slate-400">Situs Resmi: <a href="https://hakatools.net" className="text-orange-600 hover:underline">https://hakatools.net</a></div>
          </div>
        </section>
      </div>
    </div>
  );
}


import React from 'react';
import type { Metadata } from 'next';
import { AlertCircle, ShieldAlert, FileWarning } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Penafian Resmi (Disclaimer) — HakaTools.net',
  description: 'Pemberitahuan hukum, batasan tanggung jawab, dan penafian keakuratan alat di HakaTools.net.',
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Title */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
          <AlertCircle className="w-3.5 h-3.5" />
          Penafian Hukum & Batasan Tanggung Jawab
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Penafian Resmi (Disclaimer)
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Situs Resmi: <strong>hakatools.net</strong> • Terakhir diperbarui: 28 November 2026
        </p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-8">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            1. Tidak Ada Nasihat Profesional (Hukum, Finansial, atau Teknis Mutlak)
          </h2>
          <p>
            Seluruh konten, kalkulator, dan konverter yang disediakan di <strong>HakaTools.net</strong> dihadirkan semata-mata untuk tujuan informasi umum dan alat bantu utilitas praktis sehari-hari. Peralatan di situs ini (seperti kalkulator diskon, kalkulator subnet IP, atau pembuat dokumen) <strong>tidak dapat dianggap sebagai pengganti nasihat profesional</strong> di bidang hukum, akuntansi, keuangan, perpajakan, atau arsitektur jaringan skala kritis.
          </p>
          <p>
            Sebelum menandatangani dokumen hukum resmi atau membuat keputusan finansial yang substansial, Anda disarankan untuk melakukan verifikasi silang dan berkonsultasi dengan profesional yang bersertifikasi.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            2. Keakuratan Konversi & Hasil Keluaran (Output Accuracy)
          </h2>
          <p>
            Meskipun tim rekayasa perangkat lunak HakaTools.net senantiasa berupaya menerapkan algoritma terbaik dan standar industri terpercaya (seperti Web Cryptography API, jsPDF, dan manipulasi piksel HTML5 Canvas):
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Kami tidak menjamin bahwa hasil konversi file (seperti JPG to PDF, Word to PDF, atau SVG to PNG) akan selalu mempertahankan keselarasan visual 100% identik pada setiap versi software pembaca pihak ketiga.</li>
            <li>Hasil perhitungan matematis dan konversi unit satuan disajikan tanpa jaminan mutlak atas ketiadaan galat pembulatan (*floating point rounding errors*).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            3. Penafian Tanggung Jawab atas Kehilangan Data & Kerusakan
          </h2>
          <p>
            Karena seluruh komputasi berjalan di sisi peramban pengguna (*client-side*):
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>HakaTools.net tidak bertanggung jawab atas kegagalan peramban, *crash* memori perangkat akibat pengunggahan file gambar yang melampaui kapasitas RAM komputer pengguna, atau terhapusnya data sesi peramban.</li>
            <li>Pengguna bertanggung jawab penuh untuk senantiasa memiliki salinan cadangan (*backup*) dari setiap file asli sebelum melakukan pengubahan ukuran, kompresi, atau manipulasi data di platform ini.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            4. Tautan Menuju Situs Pihak Ketiga
          </h2>
          <p>
            Situs web HakaTools.net mungkin menyertakan tautan menuju dokumentasi atau platform pihak ketiga (seperti Vercel, Cloudflare, atau spesifikasi IETF RFC). Kami tidak memiliki kendali hukum, kewenangan, ataupun tanggung jawab atas isi konten dan kebijakan privasi situs eksternal tersebut.
          </p>
        </section>
      </div>
    </div>
  );
}


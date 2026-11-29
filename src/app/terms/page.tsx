import React from 'react';
import type { Metadata } from 'next';
import { FileText, Scale, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan Layanan (Terms of Service) — HakaTools.net',
  description: 'Syarat dan ketentuan hukum resmi penggunaan layanan situs web HakaTools.net.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Title */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800">
          <Scale className="w-3.5 h-3.5" />
          Perjanjian Layanan Resmi
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Syarat & Ketentuan Layanan (Terms of Service)
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Platform: <strong>hakatools.net</strong> • Terakhir diperbarui: 28 November 2026
        </p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-8">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            1. Ketentuan Umum & Penerimaan Perjanjian
          </h2>
          <p>
            Selamat datang di <strong>HakaTools.net</strong> (&quot;Layanan&quot; atau &quot;Platform&quot;). Dengan mengakses, menjelajahi, atau memanfaatkan salah satu peralatan yang tersedia di situs web ini, Anda menyatakan telah membaca, memahami, dan menyetujui untuk terikat secara hukum oleh Syarat dan Ketentuan ini, serta seluruh hukum dan peraturan perundang-undangan yang berlaku di Republik Indonesia.
          </p>
          <p>
            Apabila Anda tidak menyetujui salah satu bagian dari ketentuan ini, Anda tidak diperkenankan untuk menggunakan atau mengakses situs web HakaTools.net.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            2. Hak Kepemilikan Intelektual & Lisensi Penggunaan
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Hak Cipta Platform:</strong> Seluruh arsitektur kode sumber, tata letak desain, elemen antarmuka grafis, logo merek dagang, dan dokumentasi yang tercantum di HakaTools.net adalah hak cipta milik pengelola HakaTools.net dan dilindungi oleh Undang-Undang Hak Cipta No. 28 Tahun 2014 serta traktat internasional.
            </li>
            <li>
              <strong>Hak Cipta Konten Pengguna (Milik Anda Penuh):</strong> Segala dokumen teks, kode, data gambar (JPG, PNG, WebP), dan file dokumen Word yang Anda proses atau konversi menggunakan peralatan kami adalah hak milik Anda sepenuhnya. HakaTools.net tidak pernah mengklaim hak kepemilikan, lisensi, ataupun hak cipta atas konten hasil keluaran (*output*) yang Anda peroleh.
            </li>
            <li>
              <strong>Lisensi Terbatas:</strong> Anda diberikan hak bebas royalti, non-eksklusif, dan dapat dicabut untuk memanfaatkan peralatan HakaTools.net baik untuk keperluan pribadi, pendidikan, maupun komersial secara wajar.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            3. Larangan Penggunaan (Prohibited Conduct)
          </h2>
          <p>Dalam menggunakan Layanan HakaTools.net, Anda secara tegas dilarang untuk:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Menggunakan peralatan untuk menghasilkan, memanipulasi, atau mendistribusikan konten yang melanggar hukum, dokumen palsu, penipuan, malware, atau materi pornografi terlarang.</li>
            <li>Melakukan tindakan yang berpotensi merusak integritas server, seperti serangan *Distributed Denial of Service* (DDoS), eksploitasi celah keamanan, atau *reverse-engineering* berbahaya.</li>
            <li>Melakukan *scraping* masal secara otomatis (*bot scraping*) yang dapat mengganggu ketersediaan layanan bagi pengunjung umum tanpa izin tertulis dari kami.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            4. Ketersediaan Layanan & Modifikasi
          </h2>
          <p>
            Layanan disediakan dengan basis &quot;sebagaimana adanya&quot; (*as-is*) dan &quot;sebagaimana tersedia&quot; (*as-available*). Kami berhak melakukan perbaikan sistem, menambah fitur baru, memperbarui algoritma konversi (misal: JPG to PDF, Word to PDF), atau menangguhkan alat tertentu sewaktu-waktu demi peningkatan mutu layanan tanpa kewajiban pemberitahuan individual terlebih dahulu.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            5. Batasan Tanggung Jawab (Limitation of Liability)
          </h2>
          <p>
            Dalam batasan maksimal yang diizinkan oleh hukum yang berlaku, pengelola HakaTools.net beserta mitra pengembangnya tidak bertanggung jawab atas segala kerugian finansial, kehilangan keuntungan bisnis, keterlambatan pekerjaan, atau kerusakan data yang timbul akibat penggunaan atau ketidakmampuan menggunakan peralatan di platform ini.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            6. Hukum yang Mengatur & Penyelesaian Sengketa
          </h2>
          <p>
            Perjanjian ini diatur oleh dan ditafsirkan sesuai dengan hukum Negara Kesatuan Republik Indonesia. Setiap perselisihan yang timbul dari atau sehubungan dengan pelaksanaan Syarat dan Ketentuan ini akan diselesaikan secara musyawarah mufakat, dan apabila tidak tercapai kesepakatan, akan diajukan ke yurisdiksi pengadilan yang berwenang di Republik Indonesia.
          </p>
        </section>
      </div>
    </div>
  );
}


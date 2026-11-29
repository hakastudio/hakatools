# 🛠️ HakaTools.net — Platform Micro-Tools Online Terlengkap & Cepat

Website micro-tools modern berbasis **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS** yang menyediakan **34+ Micro-Tools siap pakai** untuk developer, copywriter, desainer grafis, dan perkantoran. Dilengkapi dengan **halaman legal komprehensif** (Privacy Policy sesuai UU PDP No. 27/2022 & GDPR, Terms of Service, Cookie Policy, Disclaimer, Contact Us, About Us), **FAQ interaktif**, dan arsitektur **100% Client-Side** (zero-server latency, privasi aman tanpa transmisi file ke cloud) yang siap dideploy ke **Vercel** maupun **Cloudflare Pages**.

- **Domain Utama**: `https://hakatools.net`
- **GitHub Repository**: `https://github.com/hakastudio/hakatools.git`
- **Email Dukungan**: `support@hakatools.net`
- **Email Privasi/Legal**: `privacy@hakatools.net`

---

## ✨ Fitur Utama

- ⚡ **100% Client-Side Processing**: Konversi gambar ke PDF, Word ke PDF, manipulasi teks, kompresi foto, format JSON, dan kalkulator diproses langsung di peramban pengguna. Dokumen sensitif tidak pernah meninggalkan komputer/perangkat Anda.
- 📑 **Tools Dokumen PDF Baru**:
  - **JPG / Image to PDF (`/tools/image-to-pdf`)**: Unggah multi-gambar, atur urutan halaman, ukuran kertas (A4, Letter, Auto), orientasi, margin, dan unduh PDF instan.
  - **Word to PDF (`/tools/word-to-pdf`)**: Parsing file `.docx` / teks, editor teks A4, pengaturan font resmi (Times New Roman, Helvetica), spasi, dan unduh PDF berformat rapi.
- ⚖️ **Halaman Legalitas Lengkap & Terverifikasi**:
  - `/privacy` — Kebijakan Privasi (*Privacy Policy*) resmi patuh UU PDP No. 27/2022 & standar GDPR.
  - `/terms` — Syarat & Ketentuan Layanan (*Terms of Service*) dengan klausul lisensi dan kepemilikan hak cipta 100% milik pengguna.
  - `/cookies` — Kebijakan Cookie & HTML5 LocalStorage transparan tanpa tracking pihak ketiga.
  - `/disclaimer` — Penafian Hukum & Batasan Tanggung Jawab operasional.
  - `/contact` — Formulir Kontak Interaktif, request alat baru, dan saluran dukungan resmi.
- ❓ **FAQ Interaktif (`/faq`)**: Tanya jawab lengkap dengan filter pencarian dan kategori (Umum, Privasi, Teknis, Deployment).
- 🚀 **Dual Deployment Ready**:
  - **Vercel**: Deploy standar App Router 1-klik.
  - **Cloudflare Pages**: Static HTML Export (`out/`) super cepat, gratis tanpa batas bandwidth.
- 🔍 **SEO & Metadata**: Semantic HTML, Open Graph, Twitter Cards, `robots.txt`, dan `sitemap.xml` terintegrasi.
- 🌙 **Dark/Light Mode**: Dukungan pergantian tema instan dengan preferensi tersimpan di LocalStorage.

---

## 🧰 Katalog 34 Micro-Tools Lengkap

### 1. 📄 Dokumen & Media (PDF & Media)
1. **Konverter JPG & Gambar ke PDF (`/tools/image-to-pdf`)**: Gabungkan banyak foto JPG, PNG, WebP ke satu dokumen PDF dengan pengaturan ukuran halaman & orientasi.
2. **Konverter Word ke PDF (`/tools/word-to-pdf`)**: Ekstrak & konversi dokumen `.docx` atau teks berformat langsung menjadi PDF standar A4 siap cetak.
3. **Kompresor & Resizer Gambar (`/tools/image-compressor`)**: Kompres ukuran kilobyte foto JPG/PNG/WebP via HTML5 Canvas tanpa penurunan resolusi drastis.
4. **Generator Kode QR (`/tools/qr-code-generator`)**: QR code kustom untuk URL, WiFi, WhatsApp, Email dengan unduhan PNG/SVG.
5. **Generator QRIS Dinamis & Statis (`/tools/qris-generator`)**: Generator kode QRIS standar Bank Indonesia & ASPI (EMVCo) dengan nominal transaksi dan CRC-16 otomatis.
6. **Perpendek URL & Tautan Singkat (`/tools/url-shortener`)**: Perpendek link panjang instan tanpa iklan perantara, dilengkapi unduhan kode QR otomatis dan riwayat lokal.
7. **Konverter SVG ke PNG (`/tools/svg-to-png`)**: Konversi file grafis vektor SVG ke format PNG transparan beresolusi 1x, 2x HD, dan 4x Retina.
8. **Pembuat Placeholder Gambar (`/tools/placeholder-generator`)**: Gambar dummy mock-up dengan ukuran kustom, warna latar, dan teks kustom.

### 2. 🔤 Teks & Penulisan (Text & Content)
7. **Penghitung Kata & Karakter (`/tools/word-counter`)**: Kata, karakter dengan/tanpa spasi, kalimat, paragraf, waktu membaca (*reading time*), dan densitas kata.
8. **Pengubah Format Huruf (`/tools/case-converter`)**: UPPERCASE, lowercase, Title Case, Sentence case, camelCase, kebab-case, snake_case, PascalCase.
9. **Pembuat URL Slug (`/tools/slug-generator`)**: Bersihkan karakter khusus, aksen diakritik, dan format URL ramah SEO.
10. **Generator Lorem Ipsum (`/tools/lorem-ipsum`)**: Teks dummy per paragraf, kalimat, atau kata dengan awalan klasik.
11. **Pembanding Teks / Diff Checker (`/tools/text-diff`)**: Perbandingan visual kata atau baris antara 2 versi teks dengan penanda hijau/merah.
12. **Editor & Previewer Markdown (`/tools/markdown-previewer`)**: Split editor Markdown live render dengan ekspor HTML dan unduh `.md`.
13. **Pembersih & Pengurut Baris (`/tools/line-sorter`)**: Hapus baris duplikat, urutkan A-Z / Z-A, urutkan panjang karakter, dan trim spasi.
14. **Pencari & Pengganti Teks (`/tools/find-replace`)**: Ganti teks masal dengan dukungan Regular Expression (Regex) dan filter case-sensitive.

### 3. 💻 Pengembang & Kode (Developer & Web Tools)
15. **JSON Formatter & Validator (`/tools/json-formatter`)**: Beautify (2/4 spasi), Minify 1 baris, validasi sintaks JSON dengan nomor baris error.
16. **Base64 Encoder & Decoder (`/tools/base64-tool`)**: Konversi teks UTF-8 ke Base64, decode Base64 ke teks, serta konversi file ke Base64 Data URI.
17. **URL Encoder & Decoder (`/tools/url-encoder`)**: encodeURIComponent & encodeURI untuk query parameter yang aman.
18. **JWT Inspector & Decoder (`/tools/jwt-decoder`)**: Decode Header, Payload, Signature token JWT lengkap dengan status masa aktif (*exp*).
19. **Generator UUID / GUID (`/tools/uuid-generator`)**: Buat 1 - 100 UUID v4 acak kriptografi dengan opsi kapitalisasi dan tanpa tanda hubung.
20. **Generator Hash Kriptografi (`/tools/hash-generator`)**: Kalkulasi instan MD5, SHA-1, SHA-256, dan SHA-512.
21. **Generator CSS Box Shadow (`/tools/css-box-shadow`)**: Visual editor bayangan dengan slider X, Y, Blur, Spread, Opacity, Inset, dan copy CSS.
22. **HTML Entity Encoder & Decoder (`/tools/html-entity`)**: Konversi karakter khusus ke entitas HTML (`&lt;`, `&gt;`, `&amp;`) untuk mencegah XSS.
23. **Konverter Warna & Palet (`/tools/color-converter`)**: Konversi instan HEX, RGB, HSL, color picker visual, dan cek kontras rasio WCAG AA/AAA.

### 4. 🔢 Kalkulator & Satuan (Calculators & Math)
24. **Kalkulator Persentase & Diskon (`/tools/percentage-calculator`)**: Hitung X% dari Y, kenaikan/penurunan %, diskon belanja bertingkat + pajak PPN.
25. **Kalkulator Aspek Rasio (`/tools/aspect-ratio`)**: 16:9, 4:3, 1:1, 9:16 (TikTok/Reels), 21:9 dengan perhitungan dimensi otomatis dan pratinjau visual.
26. **Konverter Waktu Unix Timestamp (`/tools/timestamp-converter`)**: Ticker detik live, konversi epoch ke tanggal lokal/UTC/ISO, dan sebaliknya.
27. **Konverter Multi-Satuan (`/tools/unit-converter`)**: Panjang (m, km, ft, inch), Berat (kg, g, lb), Data (Byte, KB, MB, GB, TB), dan Suhu (Celsius, Fahrenheit, Kelvin).
28. **Kalkulator Selisih Tanggal & Umur (`/tools/date-diff`)**: Hitung selisih tahun, bulan, hari, total minggu, dan total jam antara dua tanggal.

### 5. 🛡️ Keamanan & Utilitas Sistem (Security & Utilities)
29. **Generator Kata Sandi Kuat (`/tools/password-generator`)**: Password acak kriptografi Web Crypto API, panjang 6-64 karakter, indikator kekuatan (*strength meter*).
30. **Inspektur Perangkat & Browser (`/tools/device-inspector`)**: Deteksi User-Agent, OS, resolusi layar, DPR, kedalaman warna, dan CPU core.
31. **Kalkulator Subnet IPv4 CIDR (`/tools/subnet-calculator`)**: Hitung Netmask, Alamat Network, Broadcast, dan rentang host usable dari prefix /0 hingga /32.
32. **Generator Meta Tag & Open Graph (`/tools/meta-tag-generator`)**: Buat tag SEO, Facebook Open Graph, Twitter Card lengkap dengan Google SERP live preview.

---

## 💻 Menjalankan Secara Lokal

```bash
# 1. Masuk ke direktori
cd tools

# 2. Instal dependensi
npm install

# 3. Jalankan server development
npm run dev
```
Akses di browser pada: [http://localhost:3000](http://localhost:3000).

---

## 🚀 Panduan Deployment ke Domain hakatools.net

### Opsi A: Deploy ke Vercel (1-Klik)

1. Unggah kode ke repositori GitHub Anda.
2. Buka [Vercel Dashboard](https://vercel.com/new) dan import repositori.
3. Vercel akan otomatis mendeteksi framework **Next.js**.
4. Di bagian **Domains**, tambahkan domain kustom Anda: `hakatools.net` dan `www.hakatools.net`.
5. Ikuti petunjuk DNS dari Vercel (arahkan A record ke `76.76.21.21` atau CNAME).
6. Klik **Deploy**.

---

### Opsi B: Deploy ke Cloudflare Pages (Static Export)

1. Masuk ke [Cloudflare Dashboard](https://dash.cloudflare.com) > **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
2. Pilih repositori GitHub Anda.
3. Pengaturan Build:
   - **Framework preset**: `None`
   - **Build command**: `npm run build:cf`
   - **Build output directory**: `out`
4. Klik **Save and Deploy**.
5. Pada menu **Custom domains** di Cloudflare Pages, tambahkan domain `hakatools.net`. Cloudflare akan secara otomatis mengaktifkan SSL/TLS edge certificate gratis!

Atau deploy langsung via Wrangler CLI dari terminal:
```bash
npm run build:cf
npx wrangler pages deploy out --project-name=hakatools
```

---

## 📄 Lisensi

Dirilis di bawah lisensi **MIT**. Bebas digunakan dan dimodifikasi untuk kebutuhan komersial maupun personal.

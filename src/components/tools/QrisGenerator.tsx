'use client';

import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import {
  QrCode,
  Download,
  Copy,
  Check,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  CreditCard,
  Building2,
  FileText,
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import { useLanguage } from '@/lib/i18n';

// CRC-16 / CCITT-FALSE standard for EMVCo QRIS
function calculateCRC16(str: string): string {
  let crc = 0xffff;
  for (let c = 0; c < str.length; c++) {
    crc ^= str.charCodeAt(c) << 8;
    for (let i = 0; i < 8; i++) {
      if (crc & 0x8000) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  const hex = (crc & 0xffff).toString(16).toUpperCase();
  return hex.padStart(4, '0');
}

function formatTag(tag: string, value: string): string {
  const len = value.length.toString().padStart(2, '0');
  return `${tag}${len}${value}`;
}

export function QrisGenerator() {
  const { lang } = useLanguage();
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [mode, setMode] = useState<'create' | 'convert'>('create');
  // Mode Create
  const [merchantName, setMerchantName] = useState('WARUNG MAJU JAYA');
  const [merchantCity, setMerchantCity] = useState('JAKARTA');
  const [postalCode, setPostalCode] = useState('12340');
  const [merchantNmid, setMerchantNmid] = useState('ID1020030040050');
  const [nominal, setNominal] = useState('25000');
  const [fee, setFee] = useState('0');

  // Mode Convert (Existing Static QRIS -> Dynamic)
  const [existingQris, setExistingQris] = useState('');
  const [dynamicNominal, setDynamicNominal] = useState('50000');

  const [qrisPayload, setQrisPayload] = useState('');
  const [copied, setCopied] = useState(false);

  // Generate QRIS string
  const generatePayload = () => {
    if (mode === 'create') {
      const cleanNominal = parseInt(nominal.replace(/\D/g, '') || '0', 10);
      const isDynamic = cleanNominal > 0;

      // 00: Format (01)
      let payload = formatTag('00', '01');
      // 01: Point of Initiation (11=Static, 12=Dynamic)
      payload += formatTag('01', isDynamic ? '12' : '11');

      // 26: Merchant Account Information (NMID)
      const nmidVal = merchantNmid.trim() || 'ID1020030040050';
      const tag26 = formatTag('00', 'ID.CO.QRIS.WWW') + formatTag('01', nmidVal);
      payload += formatTag('26', tag26);

      // 52: MCC
      payload += formatTag('52', '5812');
      // 53: Currency (360 = IDR)
      payload += formatTag('53', '360');

      // 54: Amount (if dynamic)
      if (isDynamic) {
        payload += formatTag('54', cleanNominal.toString());
      }

      // 55: Tip/Fee indicator (optional)
      const cleanFee = parseInt(fee.replace(/\D/g, '') || '0', 10);
      if (cleanFee > 0) {
        payload += formatTag('55', '02'); // Fixed fee
        payload += formatTag('56', cleanFee.toString());
      }

      // 58: Country Code
      payload += formatTag('58', 'ID');
      // 59: Merchant Name
      const name = (merchantName.trim().toUpperCase() || 'MERCHANT QRIS').slice(0, 25);
      payload += formatTag('59', name);
      // 60: Merchant City
      const city = (merchantCity.trim().toUpperCase() || 'JAKARTA').slice(0, 15);
      payload += formatTag('60', city);
      // 61: Postal Code
      if (postalCode.trim()) {
        payload += formatTag('61', postalCode.trim().slice(0, 10));
      }

      // 63: Checksum header
      const preChecksum = payload + '6304';
      const checksum = calculateCRC16(preChecksum);
      const finalPayload = preChecksum + checksum;

      setQrisPayload(finalPayload);
    } else {
      // Convert existing QRIS to dynamic with nominal
      const raw = existingQris.trim();
      if (!raw) {
        showToast(lang === 'en' ? 'Please paste your QRIS string' : 'Tempelkan string payload QRIS Anda', 'error');
        return;
      }

      try {
        let qris = raw;
        // Strip previous CRC16 (last 4 chars if preceded by 6304)
        const crcIndex = qris.lastIndexOf('6304');
        if (crcIndex !== -1) {
          qris = qris.substring(0, crcIndex);
        }

        // Change tag 01 to 12 (Dynamic)
        qris = qris.replace(/01021[12]/, '010212');

        const cleanNom = parseInt(dynamicNominal.replace(/\D/g, '') || '0', 10);
        if (cleanNom > 0) {
          // Remove existing tag 54 if any: 54{len}{amount}
          qris = qris.replace(/54\d{2}\d+/, '');
          // Inject tag 54 before tag 58
          const tag54 = formatTag('54', cleanNom.toString());
          const tag58Pos = qris.indexOf('5802ID');
          if (tag58Pos !== -1) {
            qris = qris.slice(0, tag58Pos) + tag54 + qris.slice(tag58Pos);
          } else {
            qris += tag54;
          }
        }

        // Recompute CRC
        const preChecksum = qris + '6304';
        const checksum = calculateCRC16(preChecksum);
        const finalPayload = preChecksum + checksum;

        setQrisPayload(finalPayload);
        showToast(lang === 'en' ? 'Dynamic QRIS successfully generated!' : 'QRIS Dinamis berhasil diperbarui!', 'success');
      } catch (err) {
        showToast(lang === 'en' ? 'Invalid QRIS string' : 'Format QRIS tidak valid', 'error');
      }
    }
  };

  useEffect(() => {
    generatePayload();
  }, [mode, merchantName, merchantCity, postalCode, merchantNmid, nominal, fee]);

  // Render QR code to canvas
  useEffect(() => {
    if (!qrisPayload || !canvasRef.current) return;
    QRCode.toCanvas(
      canvasRef.current,
      qrisPayload,
      {
        width: 280,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
        errorCorrectionLevel: 'M',
      },
      (err) => {
        if (err) console.error(err);
      }
    );
  }, [qrisPayload]);

  const handleCopy = () => {
    if (!qrisPayload) return;
    navigator.clipboard.writeText(qrisPayload);
    setCopied(true);
    showToast(lang === 'en' ? 'QRIS payload copied to clipboard!' : 'Payload string QRIS berhasil disalin!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;

    // Create high-res branded canvas for download
    const exportCanvas = document.createElement('canvas');
    const width = 420;
    const height = 560;
    exportCanvas.width = width;
    exportCanvas.height = height;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    // White background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Red Header Banner
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(0, 0, width, 68);

    // Header Text: QRIS
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('QRIS', width / 2, 42);

    ctx.font = '9px sans-serif';
    ctx.fillText('QR Code Standar Pembayaran Nasional', width / 2, 58);

    // Merchant Info
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 18px sans-serif';
    const dispName = mode === 'create' ? merchantName.toUpperCase() : 'PEMBAYARAN QRIS';
    ctx.fillText(dispName, width / 2, 105);

    ctx.fillStyle = '#6B7280';
    ctx.font = '11px monospace';
    const dispNmid = mode === 'create' ? `NMID: ${merchantNmid}` : 'QRIS DINAMIS STANDAR BI';
    ctx.fillText(dispNmid, width / 2, 124);

    // Draw QR in center
    ctx.drawImage(canvasRef.current, (width - 280) / 2, 140, 280, 280);

    // Nominal Badge
    const displayNominal = mode === 'create' ? nominal : dynamicNominal;
    const cleanNom = parseInt(displayNominal.replace(/\D/g, '') || '0', 10);
    if (cleanNom > 0) {
      ctx.fillStyle = '#F3F4F6';
      ctx.beginPath();
      ctx.roundRect((width - 320) / 2, 432, 320, 52, 12);
      ctx.fill();

      ctx.fillStyle = '#4B5563';
      ctx.font = '11px sans-serif';
      ctx.fillText('Total Pembayaran', width / 2, 452);

      ctx.fillStyle = '#EA580C';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(`Rp ${cleanNom.toLocaleString('id-ID')}`, width / 2, 474);
    }

    // Footer note
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '10px sans-serif';
    ctx.fillText('Dicetak via HakaTools.net • 100% Client-Side Generator', width / 2, 532);

    const link = document.createElement('a');
    link.download = `QRIS-${(mode === 'create' ? merchantName : 'Dinamis').replace(/\s+/g, '_')}.png`;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
    showToast(lang === 'en' ? 'QRIS image downloaded!' : 'Gambar QRIS berhasil diunduh!', 'success');
  };

  return (
    <div className="space-y-8">
      {/* Mode Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/80 max-w-md">
        <button
          type="button"
          onClick={() => setMode('create')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
            mode === 'create'
              ? 'bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 shadow-xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900'
          }`}
        >
          {lang === 'en' ? 'Create New QRIS' : 'Buat QRIS Baru'}
        </button>
        <button
          type="button"
          onClick={() => setMode('convert')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
            mode === 'convert'
              ? 'bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 shadow-xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900'
          }`}
        >
          {lang === 'en' ? 'Static to Dynamic QRIS' : 'QRIS Statis ke Dinamis'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Controls */}
        <div className="lg:col-span-7 space-y-4">
          {mode === 'create' ? (
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
              <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-orange-500" />
                {lang === 'en' ? 'Merchant & Payment Details' : 'Informasi Merchant & Pembayaran'}
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    {lang === 'en' ? 'Merchant Name' : 'Nama Merchant / Toko'}
                  </label>
                  <input
                    type="text"
                    value={merchantName}
                    onChange={(e) => setMerchantName(e.target.value)}
                    maxLength={25}
                    placeholder="Contoh: WARUNG MAJU JAYA"
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      {lang === 'en' ? 'Merchant City' : 'Kota Merchant'}
                    </label>
                    <input
                      type="text"
                      value={merchantCity}
                      onChange={(e) => setMerchantCity(e.target.value)}
                      maxLength={15}
                      placeholder="Contoh: JAKARTA"
                      className="w-full px-3.5 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      {lang === 'en' ? 'Postal Code' : 'Kode Pos'}
                    </label>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      maxLength={10}
                      placeholder="12340"
                      className="w-full px-3.5 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    {lang === 'en' ? 'National Merchant ID (NMID / MPAN)' : 'National Merchant ID (NMID)'}
                  </label>
                  <input
                    type="text"
                    value={merchantNmid}
                    onChange={(e) => setMerchantNmid(e.target.value)}
                    placeholder="Contoh: ID1020030040050"
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono"
                  />
                  <p className="text-[11px] text-zinc-400 mt-1">
                    {lang === 'en'
                      ? 'Found below the QR code on your official bank/e-wallet QRIS sticker.'
                      : 'Tertera di bawah stiker QRIS resmi dari bank atau e-wallet Anda.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      {lang === 'en' ? 'Nominal Amount (Rp)' : 'Nominal Transaksi (Rp)'}
                    </label>
                    <input
                      type="number"
                      value={nominal}
                      onChange={(e) => setNominal(e.target.value)}
                      placeholder="0 (Statis jika kosong)"
                      className="w-full px-3.5 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-bold"
                    />
                    <p className="text-[10px] text-zinc-400 mt-0.5">
                      {lang === 'en' ? 'Leave 0 for static QR' : 'Isi untuk QRIS Dinamis (otomatis terisi saat discan)'}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      {lang === 'en' ? 'Convenience Fee (Rp)' : 'Biaya Layanan / Admin (Rp)'}
                    </label>
                    <input
                      type="number"
                      value={fee}
                      onChange={(e) => setFee(e.target.value)}
                      placeholder="0"
                      className="w-full px-3.5 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
              <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-orange-500" />
                {lang === 'en' ? 'Convert Static QRIS to Dynamic QRIS' : 'Suntik Nominal ke QRIS Statis Anda'}
              </h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {lang === 'en'
                  ? 'Paste your raw QRIS payload (starts with 000201...) to generate a custom dynamic QR code with a pre-filled amount.'
                  : 'Punya QRIS cetak dari BCA/Mandiri/GoPay/DANA? Salin isi string QRIS Anda ke sini untuk menambahkan nominal pasti tanpa perlu mesin EDC.'}
              </p>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  {lang === 'en' ? 'Raw QRIS String' : 'String Payload QRIS Asli'}
                </label>
                <textarea
                  value={existingQris}
                  onChange={(e) => setExistingQris(e.target.value)}
                  rows={4}
                  placeholder="00020101021126580016ID.CO.QRIS.WWW01189360099999999999995204541153033605802ID5913NAMA TOKO6007JAKARTA6304ABCD"
                  className="w-full p-3 rounded-xl text-xs font-mono border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  {lang === 'en' ? 'Amount to Inject (Rp)' : 'Nominal Uang yang Ditagihkan (Rp)'}
                </label>
                <input
                  type="number"
                  value={dynamicNominal}
                  onChange={(e) => setDynamicNominal(e.target.value)}
                  placeholder="Contoh: 50000"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm font-bold border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>

              <button
                type="button"
                onClick={generatePayload}
                className="w-full py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <Sparkles className="w-4 h-4" />
                {lang === 'en' ? 'Generate Dynamic QRIS' : 'Perbarui & Hitung Ulang Checksum CRC16'}
              </button>
            </div>
          )}

          {/* Raw Payload Accordion Box */}
          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                EMVCo QRIS Payload (Tag 00-63)
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="text-[11px] font-semibold text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Tersalin' : 'Salin String'}
              </button>
            </div>
            <p className="text-[10px] font-mono break-all text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-800 p-2 rounded-lg border border-zinc-200 dark:border-zinc-700">
              {qrisPayload || 'Membuat payload...'}
            </p>
          </div>
        </div>

        {/* QR Preview Card */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-sm rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-md overflow-hidden text-center">
            {/* Header Red Banner */}
            <div className="bg-red-600 text-white py-3 px-4">
              <div className="font-black text-xl tracking-tight">QRIS</div>
              <div className="text-[10px] tracking-wide opacity-90">
                QR CODE STANDAR PEMBAYARAN NASIONAL
              </div>
            </div>

            {/* Merchant Details */}
            <div className="py-4 px-4 border-b border-zinc-100 dark:border-zinc-800">
              <h4 className="font-extrabold text-base text-zinc-900 dark:text-zinc-100 truncate">
                {mode === 'create' ? merchantName.toUpperCase() : 'QRIS DINAMIS'}
              </h4>
              <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                {mode === 'create' ? `NMID: ${merchantNmid}` : 'KOTA: ' + merchantCity}
              </p>
            </div>

            {/* QR Canvas */}
            <div className="p-3 sm:p-5 flex items-center justify-center bg-white overflow-hidden">
              <canvas ref={canvasRef} className="rounded-xl shadow-2xs max-w-[220px] sm:max-w-[280px] w-full h-auto aspect-square object-contain block mx-auto" />
            </div>

            {/* Dynamic Nominal Footer */}
            {parseInt((mode === 'create' ? nominal : dynamicNominal).replace(/\D/g, '') || '0', 10) > 0 && (
              <div className="mx-4 mb-4 p-3 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/80">
                <div className="text-[10px] uppercase font-semibold text-zinc-500 dark:text-zinc-400">
                  {lang === 'en' ? 'Total Payment' : 'Total Pembayaran'}
                </div>
                <div className="text-lg font-black text-orange-600 dark:text-orange-400">
                  Rp{' '}
                  {parseInt(
                    (mode === 'create' ? nominal : dynamicNominal).replace(/\D/g, '') || '0',
                    10
                  ).toLocaleString('id-ID')}
                </div>
              </div>
            )}

            <div className="p-4 bg-zinc-50 dark:bg-zinc-850/60 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownload}
                className="flex-1 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-orange-600 dark:hover:bg-orange-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                {lang === 'en' ? 'Download QRIS PNG' : 'Unduh Gambar QRIS'}
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 transition-colors"
                title="Salin String"
              >
                {copied ? <Check className="w-4 h-4 text-orange-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500">
            <ShieldCheck className="w-4 h-4 text-orange-500 shrink-0" />
            <span>
              {lang === 'en'
                ? 'Standard EMVCo CRC-16 Checksum verification'
                : '100% Sesuai Spesifikasi Bank Indonesia & ASPI'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

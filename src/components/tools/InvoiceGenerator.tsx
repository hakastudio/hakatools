'use client';

import React, { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import {
  FileText,
  Plus,
  Trash2,
  Download,
  Printer,
  Building,
  User,
  CreditCard,
  DollarSign,
  Calendar,
  Image as ImageIcon,
  Loader2,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useToast } from '@/components/ui/Toast';

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
}

export function InvoiceGenerator() {
  const { lang } = useLanguage();
  const { showToast } = useToast();

  const [isExportingJpg, setIsExportingJpg] = useState(false);
  const invoicePaperRef = useRef<HTMLDivElement>(null);

  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-001');
  const [invoiceDate, setInvoiceDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  });

  const [currency, setCurrency] = useState('Rp');
  const [senderName, setSenderName] = useState('Studio Desain Kreatif');
  const [senderAddress, setSenderAddress] = useState('Jl. Merdeka No. 45, Jakarta Selatan');
  const [senderContact, setSenderContact] = useState('halo@studiokreatif.id | +62 812-3456-7890');

  const [clientName, setClientName] = useState('PT Solusi Digital');
  const [clientAddress, setClientAddress] = useState('Gedung Cyber 2 Lt. 8, Jakarta');
  const [clientContact, setClientContact] = useState('finance@solusidigital.co.id');

  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', description: 'Desain UI/UX & Prototipe Web Responsive', quantity: 1, price: 3500000 },
    { id: '2', description: 'Pengembangan Frontend Next.js & Tailwind', quantity: 1, price: 5000000 },
    { id: '3', description: 'Maintenance & Optimasi Server (1 Bulan)', quantity: 1, price: 750000 },
  ]);

  const [taxPercent, setTaxPercent] = useState<number>(11);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [notes, setNotes] = useState('Pembayaran via transfer BCA: 1234567890 a.n Studio Desain Kreatif. Terima kasih atas kerja samanya!');

  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  const taxAmount = (subtotal * (taxPercent || 0)) / 100;
  const grandTotal = Math.max(0, subtotal + taxAmount - (discountAmount || 0));

  const formatMoney = (amount: number) => {
    return `${currency} ${amount.toLocaleString('id-ID')}`;
  };

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now().toString(), description: 'Item Baru', quantity: 1, price: 100000 },
    ]);
  };

  const updateItem = (id: string, field: keyof InvoiceItem, val: string | number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: val } : item))
    );
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) {
      showToast(lang === 'en' ? 'At least one item is required' : 'Minimal harus ada 1 item');
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDownloadJpg = async () => {
    try {
      setIsExportingJpg(true);

      const width = 1240;
      const height = Math.max(1754, 900 + items.length * 90);
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context unavailable');

      // White background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // Top accent bar
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(0, 0, width, 16);

      const padX = 80;
      let y = 90;

      // Header: Sender & INVOICE title
      ctx.fillStyle = '#18181b';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText(senderName || 'Your Company', padX, y);

      ctx.fillStyle = '#ea580c';
      ctx.font = 'bold 48px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('INVOICE', width - padX, y);
      ctx.textAlign = 'left';

      y += 38;
      ctx.fillStyle = '#71717a';
      ctx.font = '22px sans-serif';
      const senderLines = (senderAddress || '').split('\n').slice(0, 3);
      senderLines.forEach((line) => {
        ctx.fillText(line, padX, y);
        y += 28;
      });
      if (senderContact) {
        ctx.fillText(senderContact, padX, y);
        y += 28;
      }

      // Invoice meta on right
      ctx.textAlign = 'right';
      ctx.fillStyle = '#3f3f46';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(`#${invoiceNumber}`, width - padX, 128);
      ctx.font = '20px sans-serif';
      ctx.fillStyle = '#71717a';
      ctx.fillText(`${lang === 'en' ? 'Date' : 'Tanggal'}: ${invoiceDate}`, width - padX, 160);
      ctx.fillText(`${lang === 'en' ? 'Due' : 'Jatuh Tempo'}: ${dueDate}`, width - padX, 190);
      ctx.textAlign = 'left';

      y = Math.max(y + 30, 250);

      // Divider
      ctx.strokeStyle = '#e4e4e7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(padX, y);
      ctx.lineTo(width - padX, y);
      ctx.stroke();

      y += 45;

      // Bill To
      ctx.fillStyle = '#a1a1aa';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(lang === 'en' ? 'BILL TO:' : 'TAGIHAN UNTUK:', padX, y);
      y += 32;
      ctx.fillStyle = '#18181b';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText(clientName || '-', padX, y);
      y += 30;
      ctx.fillStyle = '#71717a';
      ctx.font = '20px sans-serif';
      (clientAddress || '').split('\n').slice(0, 2).forEach((line) => {
        ctx.fillText(line, padX, y);
        y += 26;
      });
      if (clientContact) {
        ctx.fillText(clientContact, padX, y);
        y += 26;
      }

      y += 40;

      // Table Header
      ctx.fillStyle = '#f4f4f5';
      ctx.fillRect(padX, y, width - padX * 2, 52);
      ctx.fillStyle = '#3f3f46';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(lang === 'en' ? 'DESCRIPTION' : 'DESKRIPSI', padX + 20, y + 33);
      ctx.textAlign = 'right';
      ctx.fillText('QTY', width - 420, y + 33);
      ctx.fillText(lang === 'en' ? 'PRICE' : 'HARGA', width - 240, y + 33);
      ctx.fillText('TOTAL', width - padX - 20, y + 33);
      ctx.textAlign = 'left';

      y += 52;

      // Table Rows
      items.forEach((item) => {
        y += 44;
        ctx.fillStyle = '#18181b';
        ctx.font = '22px sans-serif';
        const desc = (item.description || '-').slice(0, 48);
        ctx.fillText(desc, padX + 20, y);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#52525b';
        ctx.fillText(String(item.quantity), width - 420, y);
        ctx.fillText(formatMoney(item.price), width - 240, y);
        ctx.fillStyle = '#18181b';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText(formatMoney(item.quantity * item.price), width - padX - 20, y);
        ctx.textAlign = 'left';

        y += 22;
        ctx.strokeStyle = '#f4f4f5';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(padX, y);
        ctx.lineTo(width - padX, y);
        ctx.stroke();
      });

      y += 50;

      // Totals Box
      const totalsX = width - padX - 420;
      ctx.font = '22px sans-serif';
      ctx.fillStyle = '#71717a';
      ctx.fillText('Subtotal', totalsX, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#18181b';
      ctx.fillText(formatMoney(subtotal), width - padX - 20, y);
      ctx.textAlign = 'left';

      if (discountAmount > 0) {
        y += 38;
        ctx.fillStyle = '#71717a';
        ctx.fillText(lang === 'en' ? 'Discount' : 'Diskon', totalsX, y);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#16a34a';
        ctx.fillText(`-${formatMoney(discountAmount)}`, width - padX - 20, y);
        ctx.textAlign = 'left';
      }

      if (taxPercent > 0) {
        y += 38;
        ctx.fillStyle = '#71717a';
        ctx.fillText(`${lang === 'en' ? 'Tax' : 'Pajak'} (${taxPercent}%)`, totalsX, y);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#18181b';
        ctx.fillText(formatMoney(taxAmount), width - padX - 20, y);
        ctx.textAlign = 'left';
      }

      y += 25;
      ctx.strokeStyle = '#e4e4e7';
      ctx.beginPath();
      ctx.moveTo(totalsX, y);
      ctx.lineTo(width - padX, y);
      ctx.stroke();

      y += 45;
      ctx.fillStyle = '#ea580c';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText('TOTAL', totalsX, y);
      ctx.textAlign = 'right';
      ctx.fillText(formatMoney(grandTotal), width - padX - 20, y);
      ctx.textAlign = 'left';

      // Notes
      if (notes) {
        y += 70;
        ctx.fillStyle = '#71717a';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(lang === 'en' ? 'NOTES:' : 'CATATAN:', padX, y);
        y += 28;
        ctx.font = '20px sans-serif';
        notes.split('\n').slice(0, 4).forEach((line) => {
          ctx.fillText(line, padX, y);
          y += 26;
        });
      }

      // Export JPG
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const link = document.createElement('a');
      link.href = imgData;
      link.download = `Invoice-${invoiceNumber}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast(lang === 'en' ? 'Invoice JPG image downloaded!' : 'Gambar Invoice JPG berhasil diunduh!');
    } catch (err) {
      console.error(err);
      showToast(lang === 'en' ? 'Failed to export JPG' : 'Gagal mengunduh gambar JPG');
    } finally {
      setIsExportingJpg(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      // Header Banner
      doc.setFillColor(234, 88, 12); // Orange primary
      doc.rect(0, 0, 210, 20, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('FAKTUR / INVOICE', 14, 13);
      doc.setFontSize(10);
      doc.text(`#${invoiceNumber}`, 196, 13, { align: 'right' });

      // Sender & Client Details
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(senderName || 'Penerbit Faktur', 14, 32);

      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text(senderAddress || '', 14, 37);
      doc.text(senderContact || '', 14, 42);

      // Meta dates right
      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'bold');
      doc.text(`Tanggal:`, 140, 32);
      doc.text(`Jatuh Tempo:`, 140, 37);
      doc.setFont('helvetica', 'normal');
      doc.text(invoiceDate, 196, 32, { align: 'right' });
      doc.text(dueDate, 196, 37, { align: 'right' });

      // Bill To
      doc.setDrawColor(226, 232, 240);
      doc.line(14, 48, 196, 48);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(234, 88, 12);
      doc.text('TAGIHAN KEPADA:', 14, 55);

      doc.setTextColor(30, 41, 59);
      doc.setFontSize(11);
      doc.text(clientName || 'Klien / Pelanggan', 14, 61);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text(clientAddress || '', 14, 66);
      doc.text(clientContact || '', 14, 71);

      // Items Table Header
      let y = 82;
      doc.setFillColor(248, 250, 252);
      doc.rect(14, y, 182, 8, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text('Deskripsi Item', 16, y + 5.5);
      doc.text('Qty', 120, y + 5.5, { align: 'center' });
      doc.text('Harga Satuan', 155, y + 5.5, { align: 'right' });
      doc.text('Total', 194, y + 5.5, { align: 'right' });

      // Items Rows
      y += 10;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);

      items.forEach((item) => {
        const lineTotal = item.quantity * item.price;
        doc.text(item.description, 16, y);
        doc.text(String(item.quantity), 120, y, { align: 'center' });
        doc.text(`${currency} ${item.price.toLocaleString('id-ID')}`, 155, y, { align: 'right' });
        doc.text(`${currency} ${lineTotal.toLocaleString('id-ID')}`, 194, y, { align: 'right' });

        doc.setDrawColor(241, 245, 249);
        doc.line(14, y + 2, 196, y + 2);
        y += 7;
      });

      // Summary
      y += 6;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text('Subtotal:', 140, y);
      doc.text(`${currency} ${subtotal.toLocaleString('id-ID')}`, 194, y, { align: 'right' });

      if (discountAmount > 0) {
        y += 5;
        doc.text('Diskon / Potongan:', 140, y);
        doc.text(`- ${currency} ${discountAmount.toLocaleString('id-ID')}`, 194, y, { align: 'right' });
      }

      if (taxPercent > 0) {
        y += 5;
        doc.text(`Pajak / PPN (${taxPercent}%):`, 140, y);
        doc.text(`${currency} ${taxAmount.toLocaleString('id-ID')}`, 194, y, { align: 'right' });
      }

      y += 6;
      doc.setDrawColor(226, 232, 240);
      doc.line(140, y - 2, 196, y - 2);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(234, 88, 12);
      doc.text('Total Tagihan:', 140, y + 3);
      doc.text(`${currency} ${grandTotal.toLocaleString('id-ID')}`, 194, y + 3, { align: 'right' });

      // Notes
      if (notes) {
        y += 16;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(71, 85, 105);
        doc.text('Catatan & Instruksi Pembayaran:', 14, y);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 116, 139);
        const splitNotes = doc.splitTextToSize(notes, 180);
        doc.text(splitNotes, 14, y + 5);
      }

      // Footer
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text('Dibuat secara aman melalui HakaTools.net - Bebas Biaya & Tanpa Watermark', 105, 287, { align: 'center' });

      doc.save(`Invoice-${invoiceNumber}.pdf`);
      showToast(lang === 'en' ? 'Invoice PDF generated!' : 'Dokumen Faktur PDF berhasil diunduh!');
    } catch (e) {
      console.error(e);
      showToast(lang === 'en' ? 'Failed to create PDF' : 'Gagal membuat dokumen PDF');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-orange-600" />
          <span className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
            {lang === 'en' ? 'Invoice & Receipt Maker' : 'Generator Invoice & Nota Kasir'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadJpg}
            disabled={isExportingJpg}
            className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors flex items-center gap-1.5 disabled:opacity-50"
          >
            {isExportingJpg ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImageIcon className="w-3.5 h-3.5 text-orange-600" />}
            {lang === 'en' ? 'Download JPG' : 'Unduh Gambar JPG'}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Print / Save' : 'Cetak Langsung'}
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-xs font-semibold text-white shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Download PDF' : 'Unduh Dokumen PDF'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editor Form Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* Invoice Meta */}
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-orange-600 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Nomor & Tanggal Faktur
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                  Nomor Invoice
                </label>
                <input
                  type="text"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs font-mono border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                  Tanggal Terbit
                </label>
                <input
                  type="date"
                  value={invoiceDate}
                  onChange={(e) => setInvoiceDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                  Jatuh Tempo
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                />
              </div>
            </div>
          </div>

          {/* Sender & Receiver */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-orange-500" />
                Data Penjual / Toko
              </h4>
              <input
                type="text"
                placeholder="Nama Bisnis / Toko"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs font-medium border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
              <input
                type="text"
                placeholder="Alamat Bisnis"
                value={senderAddress}
                onChange={(e) => setSenderAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
              <input
                type="text"
                placeholder="No HP / Email"
                value={senderContact}
                onChange={(e) => setSenderContact(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
            </div>

            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-orange-500" />
                Data Pembeli / Klien
              </h4>
              <input
                type="text"
                placeholder="Nama Klien / Perusahaan"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs font-medium border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
              <input
                type="text"
                placeholder="Alamat Klien"
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
              <input
                type="text"
                placeholder="Kontak Klien"
                value={clientContact}
                onChange={(e) => setClientContact(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
            </div>
          </div>

          {/* Items Table Form */}
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                Daftar Barang / Jasa
              </h4>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-zinc-500">Mata Uang:</span>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="px-2 py-1 rounded-lg text-xs font-bold border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-orange-600"
                >
                  <option value="Rp">IDR (Rp)</option>
                  <option value="$">USD ($)</option>
                  <option value="€">EUR (€)</option>
                  <option value="S$">SGD (S$)</option>
                  <option value="£">GBP (£)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="grid grid-cols-12 gap-2 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-850/60 border border-zinc-100 dark:border-zinc-800 items-center"
                >
                  <div className="col-span-12 sm:col-span-6">
                    <input
                      type="text"
                      placeholder="Nama produk atau layanan"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <input
                      type="number"
                      min="1"
                      placeholder="Qty"
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, 'quantity', Math.max(1, Number(e.target.value)))}
                      className="w-full px-2 py-1.5 rounded-lg text-xs text-center border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                  </div>
                  <div className="col-span-6 sm:col-span-3">
                    <input
                      type="number"
                      min="0"
                      placeholder="Harga"
                      value={item.price}
                      onChange={(e) => updateItem(item.id, 'price', Math.max(0, Number(e.target.value)))}
                      className="w-full px-2 py-1.5 rounded-lg text-xs text-right border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addItem}
              className="py-2 px-3 rounded-xl border border-dashed border-orange-300 dark:border-orange-800 hover:bg-orange-50 dark:hover:bg-orange-950/20 text-orange-600 text-xs font-semibold flex items-center justify-center gap-1.5 w-full transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Baris Item
            </button>
          </div>

          {/* Tax, Discount, Notes */}
          <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                  Pajak / PPN (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={taxPercent}
                  onChange={(e) => setTaxPercent(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                  Potongan Diskon ({currency})
                </label>
                <input
                  type="number"
                  min="0"
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                Catatan Rekening & Pembayaran
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2.5 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
            </div>
          </div>
        </div>

        {/* Live Preview Paper Card (Mobile Adaptive) */}
        <div className="lg:col-span-5 flex flex-col items-center space-y-3">
          <div ref={invoicePaperRef} className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white text-zinc-900 shadow-lg overflow-hidden text-xs">
            {/* Top Brand Bar */}
            <div className="bg-orange-600 p-4 text-white flex items-center justify-between">
              <div>
                <h3 className="font-black text-base tracking-tight">FAKTUR / INVOICE</h3>
                <p className="text-[10px] opacity-90">#{invoiceNumber}</p>
              </div>
              <div className="text-right text-[10px]">
                <div className="opacity-80">Jatuh Tempo</div>
                <div className="font-bold">{dueDate}</div>
              </div>
            </div>

            {/* Inner Paper Content */}
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="font-bold text-zinc-900 text-sm">{senderName}</div>
                  <div className="text-[11px] text-zinc-500">{senderAddress}</div>
                  <div className="text-[11px] text-zinc-500">{senderContact}</div>
                </div>
                <div className="text-right text-[11px] text-zinc-500">
                  <div>Tgl: {invoiceDate}</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-100">
                <div className="text-[10px] font-bold text-orange-600 uppercase">Tagihan Kepada:</div>
                <div className="font-bold text-zinc-800">{clientName}</div>
                <div className="text-[11px] text-zinc-500">{clientAddress}</div>
                <div className="text-[11px] text-zinc-500">{clientContact}</div>
              </div>

              {/* Items List */}
              <div className="space-y-1.5 border-t border-b border-zinc-200 py-3">
                <div className="flex justify-between text-[10px] font-bold text-zinc-400 uppercase">
                  <span>Deskripsi</span>
                  <span>Total</span>
                </div>
                {items.map((it) => (
                  <div key={it.id} className="flex justify-between text-xs py-1">
                    <div className="pr-2">
                      <div className="font-semibold text-zinc-800">{it.description}</div>
                      <div className="text-[10px] text-zinc-500">
                        {it.quantity} x {formatMoney(it.price)}
                      </div>
                    </div>
                    <div className="font-bold text-zinc-900 whitespace-nowrap">
                      {formatMoney(it.quantity * it.price)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-1 text-right text-xs">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal</span>
                  <span>{formatMoney(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Diskon</span>
                    <span>- {formatMoney(discountAmount)}</span>
                  </div>
                )}
                {taxPercent > 0 && (
                  <div className="flex justify-between text-zinc-500">
                    <span>PPN ({taxPercent}%)</span>
                    <span>{formatMoney(taxAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-black text-sm text-orange-600 border-t border-zinc-200 pt-2">
                  <span>Grand Total</span>
                  <span>{formatMoney(grandTotal)}</span>
                </div>
              </div>

              {notes && (
                <div className="p-3 rounded-xl bg-orange-50/60 border border-orange-100 text-[11px] text-zinc-600">
                  <span className="font-semibold text-orange-700 block mb-0.5">Catatan Pembayaran:</span>
                  {notes}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Quick Action Buttons below preview */}
          <div className="w-full max-w-md grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleDownloadJpg}
              disabled={isExportingJpg}
              className="py-2.5 px-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-850 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
            >
              {isExportingJpg ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImageIcon className="w-3.5 h-3.5 text-orange-600" />}
              {lang === 'en' ? 'Download JPG' : 'Unduh JPG'}
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="py-2.5 px-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-xs font-semibold text-white flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              {lang === 'en' ? 'Download PDF' : 'Unduh PDF'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

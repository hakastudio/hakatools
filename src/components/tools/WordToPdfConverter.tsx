'use client';

import React, { useState } from 'react';
import jsPDF from 'jspdf';
import mammoth from 'mammoth';
import {
  Upload,
  Download,
  FileText,
  FileCheck,
  Sparkles,
  Eye,
  Settings,
  Type,
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

const DEFAULT_DOC_TEXT = `SURAT PERNYATAAN & DOKUMEN RESMI

Yang bertanda tangan di bawah ini:
Nama        : Budi Santoso
Pekerjaan   : Pengembang Web & Konten
Alamat      : Jakarta, Indonesia

Dengan ini menyatakan bahwa dokumen ini telah dikonversi secara digital menggunakan teknologi HakaTools.net secara aman, cepat, dan 100% diproses di sisi klien tanpa penyimpanan server.

Demikian pernyataan ini dibuat dengan sebenar-benarnya untuk dipergunakan sebagaimana mestinya.

Jakarta, 28 November 2026
Hormat saya,


(Budi Santoso)`;

export function WordToPdfConverter() {
  const [docText, setDocText] = useState(DEFAULT_DOC_TEXT);
  const [filename, setFilename] = useState('dokumen-word.pdf');
  const [fontFamily, setFontFamily] = useState<'helvetica' | 'times' | 'courier'>('times');
  const [fontSize, setFontSize] = useState<number>(12);
  const [lineSpacing, setLineSpacing] = useState<number>(6); // mm
  const [isProcessing, setIsProcessing] = useState(false);
  const [loadedFileName, setLoadedFileName] = useState<string>('');
  const { showToast } = useToast();

  const handleDocxUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.docx') && !file.name.endsWith('.doc') && !file.name.endsWith('.txt')) {
      showToast('Harap unggah file berformat .docx, .doc, atau .txt', 'error');
      return;
    }

    setLoadedFileName(file.name);
    setFilename(file.name.replace(/\.[^/.]+$/, '') + '.pdf');
    setIsProcessing(true);

    try {
      if (file.name.endsWith('.txt')) {
        const text = await file.text();
        setDocText(text);
        showToast('File teks berhasil dimuat!', 'success');
      } else {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        if (result.value) {
          setDocText(result.value);
          showToast(`File ${file.name} berhasil dibaca!`, 'success');
        } else {
          showToast('Tidak dapat mengekstrak teks dari file Word tersebut.', 'error');
        }
      }
    } catch (err: any) {
      showToast('Gagal membaca file: ' + (err.message || 'Error parsing'), 'error');
    } finally {
      setIsProcessing(false);
      e.target.value = '';
    }
  };

  const handleConvertToPdf = () => {
    if (!docText.trim()) {
      showToast('Teks dokumen masih kosong.', 'error');
      return;
    }

    try {
      const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });

      const pageMargin = 20; // 20mm
      const pageWidth = 210;
      const pageHeight = 297;
      const usableWidth = pageWidth - pageMargin * 2;
      const usableHeight = pageHeight - pageMargin * 2;

      doc.setFont(fontFamily, 'normal');
      doc.setFontSize(fontSize);

      // Split text into lines that fit inside usableWidth
      const paragraphs = docText.split('\n');
      let currentY = pageMargin;

      paragraphs.forEach((paragraph) => {
        if (!paragraph.trim()) {
          currentY += lineSpacing;
          if (currentY > pageHeight - pageMargin) {
            doc.addPage('a4', 'p');
            currentY = pageMargin;
          }
          return;
        }

        const lines = doc.splitTextToSize(paragraph, usableWidth);

        lines.forEach((line: string) => {
          if (currentY + lineSpacing > pageHeight - pageMargin) {
            doc.addPage('a4', 'p');
            currentY = pageMargin;
          }
          doc.text(line, pageMargin, currentY);
          currentY += lineSpacing;
        });
      });

      doc.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`);
      showToast('File PDF dari Word berhasil dibuat dan diunduh!', 'success');
    } catch (err: any) {
      showToast('Gagal membuat PDF: ' + err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload .docx box */}
      <label className="border-2 border-dashed border-orange-200 dark:border-orange-900/80 hover:border-orange-500 rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer bg-orange-50/20 dark:bg-slate-900/50 hover:bg-orange-50/40 transition-all">
        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-3 shadow-xs">
          <Upload className="w-6 h-6" />
        </div>
        <span className="text-base font-bold text-slate-800 dark:text-slate-100">
          {loadedFileName ? `File Terpilih: ${loadedFileName}` : 'Unggah File Word (.docx, .doc, .txt)'}
        </span>
        <span className="text-xs text-slate-400 mt-1 max-w-md">
          Atau Anda dapat langsung mengedit / mengetik teks dokumen pada editor di bawah ini sebelum diekspor ke PDF.
        </span>
        <input
          type="file"
          accept=".docx,.doc,.txt"
          onChange={handleDocxUpload}
          className="hidden"
        />
      </label>

      {/* Formatting Toolbar */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Jenis Font:</span>
            <select
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value as any)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
            >
              <option value="times">Times New Roman (Formal)</option>
              <option value="helvetica">Helvetica / Arial (Modern)</option>
              <option value="courier">Courier (Monospace)</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Ukuran Font:</span>
            <select
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
            >
              <option value={10}>10 pt (Kecil)</option>
              <option value={12}>12 pt (Standar Dokumen)</option>
              <option value={14}>14 pt (Sedang)</option>
              <option value={16}>16 pt (Besar)</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Spasi Baris:</span>
            <select
              value={lineSpacing}
              onChange={(e) => setLineSpacing(Number(e.target.value))}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
            >
              <option value={5}>Rapat (5 mm)</option>
              <option value={6}>Standar 1.15 (6 mm)</option>
              <option value={7.5}>1.5 Spasi (7.5 mm)</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-xs w-44"
            placeholder="nama-file.pdf"
          />
          <button
            onClick={handleConvertToPdf}
            disabled={isProcessing}
            className="py-2 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Download className="w-4 h-4" />
            Unduh PDF
          </button>
        </div>
      </div>

      {/* Editor & Document Sheet Preview */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-5 py-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-orange-500" />
            Teks Dokumen Siap Cetak (A4 Standard)
          </span>
          <span>{docText.length} Karakter</span>
        </div>
        <textarea
          rows={15}
          value={docText}
          onChange={(e) => setDocText(e.target.value)}
          placeholder="Ketik atau tempel teks dokumen Word di sini..."
          style={{
            fontFamily:
              fontFamily === 'times'
                ? '"Times New Roman", Times, serif'
                : fontFamily === 'courier'
                ? 'Courier, monospace'
                : 'Helvetica, Arial, sans-serif',
          }}
          className="w-full p-6 sm:p-8 bg-transparent text-slate-800 dark:text-slate-100 focus:outline-none resize-y text-sm leading-relaxed"
        />
      </div>
    </div>
  );
}


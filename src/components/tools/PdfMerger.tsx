'use client';

import React, { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import {
  FileText,
  Upload,
  ArrowUp,
  ArrowDown,
  Trash2,
  Combine,
  Scissors,
  Download,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useToast } from '@/components/ui/Toast';

interface PdfFileItem {
  id: string;
  name: string;
  size: number;
  pageCount: number;
  buffer: ArrayBuffer;
}

export function PdfMerger() {
  const { lang } = useLanguage();
  const { showToast } = useToast();

  const [mode, setMode] = useState<'merge' | 'split'>('merge');
  const [files, setFiles] = useState<PdfFileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [splitPageRange, setSplitPageRange] = useState('1');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    setIsProcessing(true);
    const newItems: PdfFileItem[] = [];

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        continue;
      }

      try {
        const buffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(buffer, { ignoreEncryption: true });
        const pageCount = pdfDoc.getPageCount();

        newItems.push({
          id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          size: file.size,
          pageCount,
          buffer,
        });
      } catch (err) {
        console.error('Failed to load PDF file:', file.name, err);
      }
    }

    if (newItems.length === 0) {
      showToast(lang === 'en' ? 'No valid PDF files selected' : 'File yang dipilih bukan PDF yang valid');
    } else {
      setFiles((prev) => (mode === 'split' ? newItems.slice(0, 1) : [...prev, ...newItems]));
      showToast(
        lang === 'en'
          ? `Added ${newItems.length} PDF file(s)`
          : `Berhasil memuat ${newItems.length} file PDF`
      );
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setIsProcessing(false);
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    setFiles((prev) => {
      const clone = [...prev];
      const temp = clone[index];
      clone[index] = clone[index - 1];
      clone[index - 1] = temp;
      return clone;
    });
  };

  const moveDown = (index: number) => {
    if (index === files.length - 1) return;
    setFiles((prev) => {
      const clone = [...prev];
      const temp = clone[index];
      clone[index] = clone[index + 1];
      clone[index + 1] = temp;
      return clone;
    });
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      showToast(lang === 'en' ? 'Select at least 2 PDF files to merge' : 'Pilih minimal 2 file PDF untuk digabungkan');
      return;
    }

    try {
      setIsProcessing(true);
      const mergedPdf = await PDFDocument.create();

      for (const item of files) {
        const sourceDoc = await PDFDocument.load(item.buffer);
        const copiedPages = await mergedPdf.copyPages(sourceDoc, sourceDoc.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([mergedPdfBytes as unknown as BlobPart], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Merged-Document-${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);

      showToast(lang === 'en' ? 'PDF files successfully merged!' : 'File PDF berhasil digabungkan & diunduh!');
    } catch (err) {
      console.error(err);
      showToast(lang === 'en' ? 'Failed to merge PDF files' : 'Gagal menggabungkan file PDF');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSplit = async () => {
    if (files.length === 0) {
      showToast(lang === 'en' ? 'Select a PDF file to split' : 'Pilih file PDF untuk dipisah');
      return;
    }

    try {
      setIsProcessing(true);
      const targetItem = files[0];
      const sourceDoc = await PDFDocument.load(targetItem.buffer);
      const totalPages = sourceDoc.getPageCount();

      // Parse page ranges e.g. "1-3, 5, 7-9"
      const pagesToExtract = new Set<number>();
      const parts = splitPageRange.split(',').map((p) => p.trim());

      for (const part of parts) {
        if (part.includes('-')) {
          const [startStr, endStr] = part.split('-');
          const start = parseInt(startStr, 10);
          const end = parseInt(endStr, 10);
          if (!isNaN(start) && !isNaN(end)) {
            for (let p = Math.max(1, start); p <= Math.min(totalPages, end); p++) {
              pagesToExtract.add(p - 1); // 0-based
            }
          }
        } else {
          const p = parseInt(part, 10);
          if (!isNaN(p) && p >= 1 && p <= totalPages) {
            pagesToExtract.add(p - 1);
          }
        }
      }

      const selectedIndices = Array.from(pagesToExtract).sort((a, b) => a - b);

      if (selectedIndices.length === 0) {
        showToast(lang === 'en' ? 'Invalid page range' : 'Rentang halaman tidak valid');
        setIsProcessing(false);
        return;
      }

      const newPdf = await PDFDocument.create();
      const copiedPages = await newPdf.copyPages(sourceDoc, selectedIndices);
      copiedPages.forEach((page) => newPdf.addPage(page));

      const splitBytes = await newPdf.save();
      const blob = new Blob([splitBytes as unknown as BlobPart], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Extracted-Pages-${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);

      showToast(
        lang === 'en'
          ? `Extracted ${selectedIndices.length} pages!`
          : `Berhasil mengekstrak ${selectedIndices.length} halaman PDF!`
      );
    } catch (err) {
      console.error(err);
      showToast(lang === 'en' ? 'Failed to extract PDF' : 'Gagal memisahkan file PDF');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="space-y-6">
      {/* Mode Tabs */}
      <div className="flex p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-850 max-w-sm">
        <button
          type="button"
          onClick={() => {
            setMode('merge');
            setFiles([]);
          }}
          className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            mode === 'merge'
              ? 'bg-white dark:bg-zinc-900 text-orange-600 shadow-2xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900'
          }`}
        >
          <Combine className="w-4 h-4" />
          {lang === 'en' ? 'Merge PDFs' : 'Gabung PDF'}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('split');
            setFiles([]);
          }}
          className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            mode === 'split'
              ? 'bg-white dark:bg-zinc-900 text-orange-600 shadow-2xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900'
          }`}
        >
          <Scissors className="w-4 h-4" />
          {lang === 'en' ? 'Split / Extract' : 'Pisah Halaman'}
        </button>
      </div>

      {/* Upload Dropzone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="p-8 border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-orange-500 rounded-3xl bg-zinc-50/60 dark:bg-zinc-900/40 text-center cursor-pointer transition-colors space-y-3"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          multiple={mode === 'merge'}
          onChange={handleFileSelect}
          className="hidden"
        />
        <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto">
          <Upload className="w-6 h-6" />
        </div>
        <div>
          <div className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
            {mode === 'merge'
              ? 'Klik atau seret beberapa file PDF ke sini'
              : 'Klik atau seret 1 file PDF yang ingin dipisah'}
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            100% diproses di browser Anda secara offline — Dokumen pribadi Anda aman dan tidak pernah diunggah ke internet.
          </p>
        </div>
      </div>

      {/* File List & Controls */}
      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              {mode === 'merge' ? `Daftar File (${files.length})` : 'File PDF Dipilih'}
            </span>
            <button
              type="button"
              onClick={() => setFiles([])}
              className="text-xs text-red-500 hover:underline"
            >
              Hapus Semua
            </button>
          </div>

          <div className="space-y-2">
            {files.map((file, idx) => (
              <div
                key={file.id}
                className="p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-600 font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                      {file.name}
                    </div>
                    <div className="text-[11px] text-zinc-500 flex items-center gap-2 mt-0.5">
                      <span>{file.pageCount} Halaman</span>
                      <span>•</span>
                      <span>{formatFileSize(file.size)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {mode === 'merge' && (
                    <>
                      <button
                        type="button"
                        onClick={() => moveUp(idx)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-900 disabled:opacity-30"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveDown(idx)}
                        disabled={idx === files.length - 1}
                        className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-900 disabled:opacity-30"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => removeFile(file.id)}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {mode === 'split' && (
            <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Tentukan Nomor / Rentang Halaman yang Ingin Diambil
              </label>
              <input
                type="text"
                value={splitPageRange}
                onChange={(e) => setSplitPageRange(e.target.value)}
                placeholder="Contoh: 1-3, 5, 8 (Maksimal total halaman: "
                className="w-full px-3.5 py-2.5 rounded-xl text-xs font-mono border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
              <p className="text-[11px] text-zinc-500">
                Total halaman dokumen ini: <strong>{files[0]?.pageCount || 0} halaman</strong>. Pisahkan dengan tanda koma atau tanda minus untuk rentang halaman.
              </p>
            </div>
          )}

          {/* Action Button */}
          <div className="pt-2">
            {mode === 'merge' ? (
              <button
                type="button"
                onClick={handleMerge}
                disabled={files.length < 2 || isProcessing}
                className="w-full py-3 px-4 rounded-2xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                <Combine className="w-4 h-4" />
                {isProcessing ? 'Menggabungkan PDF...' : `Gabungkan ${files.length} File PDF Menjadi Satu`}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSplit}
                disabled={files.length === 0 || isProcessing}
                className="w-full py-3 px-4 rounded-2xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                <Scissors className="w-4 h-4" />
                {isProcessing ? 'Mengekstrak Halaman...' : 'Ekstrak & Unduh Halaman PDF Pilihan'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

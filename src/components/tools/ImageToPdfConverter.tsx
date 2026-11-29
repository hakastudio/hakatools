'use client';

import React, { useState } from 'react';
import jsPDF from 'jspdf';
import {
  Upload,
  Download,
  Trash2,
  ArrowUp,
  ArrowDown,
  FileImage,
  Sparkles,
  CheckCircle2,
  Settings,
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

interface ImageItem {
  id: string;
  name: string;
  size: number;
  dataUrl: string;
  width: number;
  height: number;
}

export function ImageToPdfConverter() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [pageSize, setPageSize] = useState<'a4' | 'letter' | 'auto'>('a4');
  const [orientation, setOrientation] = useState<'p' | 'l' | 'auto'>('auto');
  const [margin, setMargin] = useState<number>(10); // mm
  const [filename, setFilename] = useState('dokumen-gambar.pdf');
  const [isConverting, setIsConverting] = useState(false);
  const { showToast } = useToast();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        showToast(`File ${file.name} bukan format gambar.`, 'error');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        const img = new Image();
        img.onload = () => {
          setImages((prev) => [
            ...prev,
            {
              id: Math.random().toString(36).substring(2, 9),
              name: file.name,
              size: file.size,
              dataUrl,
              width: img.width,
              height: img.height,
            },
          ]);
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= images.length) return;
    const updated = [...images];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    setImages(updated);
  };

  const removeItem = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleConvertToPdf = async () => {
    if (images.length === 0) {
      showToast('Harap unggah minimal 1 gambar terlebih dahulu.', 'error');
      return;
    }

    setIsConverting(true);

    try {
      // Dimensions in mm
      const pageDimensions: Record<string, { w: number; h: number }> = {
        a4: { w: 210, h: 297 },
        letter: { w: 215.9, h: 279.4 },
      };

      let doc: jsPDF | null = null;

      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        let imgOrientation: 'p' | 'l' = 'p';

        if (orientation === 'auto') {
          imgOrientation = img.width > img.height ? 'l' : 'p';
        } else {
          imgOrientation = orientation;
        }

        let pageW = 210;
        let pageH = 297;

        if (pageSize === 'auto') {
          // 1 pixel approx 0.264583 mm
          pageW = img.width * 0.264583 + margin * 2;
          pageH = img.height * 0.264583 + margin * 2;
        } else {
          const dims = pageDimensions[pageSize] || pageDimensions.a4;
          pageW = imgOrientation === 'l' ? dims.h : dims.w;
          pageH = imgOrientation === 'l' ? dims.w : dims.h;
        }

        if (i === 0) {
          doc = new jsPDF({
            orientation: imgOrientation,
            unit: 'mm',
            format: pageSize === 'auto' ? [pageW, pageH] : pageSize,
          });
        } else if (doc) {
          doc.addPage(pageSize === 'auto' ? [pageW, pageH] : pageSize, imgOrientation);
        }

        if (!doc) continue;

        // Calculate fitted width & height respecting margins
        const availW = pageW - margin * 2;
        const availH = pageH - margin * 2;

        const imgRatio = img.width / img.height;
        const availRatio = availW / availH;

        let renderW = availW;
        let renderH = availH;

        if (imgRatio > availRatio) {
          renderW = availW;
          renderH = availW / imgRatio;
        } else {
          renderH = availH;
          renderW = availH * imgRatio;
        }

        const posX = margin + (availW - renderW) / 2;
        const posY = margin + (availH - renderH) / 2;

        doc.addImage(img.dataUrl, 'JPEG', posX, posY, renderW, renderH);
      }

      if (doc) {
        doc.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`);
        showToast('File PDF berhasil dibuat dan diunduh!', 'success');
      }
    } catch (err: any) {
      showToast('Gagal membuat PDF: ' + (err.message || 'Error tidak diketahui'), 'error');
    } finally {
      setIsConverting(false);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <label className="border-2 border-dashed border-orange-200 dark:border-orange-900/80 hover:border-orange-500 rounded-3xl p-8 sm:p-10 flex flex-col items-center justify-center text-center cursor-pointer bg-orange-50/20 dark:bg-slate-900/50 hover:bg-orange-50/40 transition-all">
        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-3 shadow-xs">
          <Upload className="w-6 h-6" />
        </div>
        <span className="text-base font-bold text-slate-800 dark:text-slate-100">
          Klik atau Seret Gambar ke Sini (Bisa Banyak File Sekaligus)
        </span>
        <span className="text-xs text-slate-400 mt-1 max-w-md">
          Mendukung JPG, JPEG, PNG, dan WebP. Urutan gambar dapat diatur ulang sebelum dikonversi ke satu file PDF.
        </span>
        <input
          type="file"
          multiple
          accept="image/png, image/jpeg, image/jpg, image/webp"
          onChange={handleFileUpload}
          className="hidden"
        />
      </label>

      {/* PDF Generation Settings */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          <Settings className="w-4 h-4 text-orange-500" />
          Pengaturan Halaman PDF
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Ukuran Kertas</label>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(e.target.value as any)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-slate-800 dark:text-slate-100"
            >
              <option value="a4">A4 (Standar)</option>
              <option value="letter">US Letter</option>
              <option value="auto">Ukuran Asli Gambar (Fit)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Orientasi Kertas</label>
            <select
              value={orientation}
              onChange={(e) => setOrientation(e.target.value as any)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-slate-800 dark:text-slate-100"
            >
              <option value="auto">Otomatis (Mengikuti Foto)</option>
              <option value="p">Portrait (Tegak)</option>
              <option value="l">Landscape (Memanjang)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Margin / Batas Tepi</label>
            <select
              value={margin}
              onChange={(e) => setMargin(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-slate-800 dark:text-slate-100"
            >
              <option value={0}>Tanpa Margin (0 mm)</option>
              <option value={10}>Margin Sedang (10 mm)</option>
              <option value={20}>Margin Lebar (20 mm)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Nama File PDF</label>
            <input
              type="text"
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-slate-800 dark:text-slate-100"
            />
          </div>
        </div>
      </div>

      {/* Selected Images List */}
      {images.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Daftar Halaman ({images.length} Gambar)
            </span>
            <button
              onClick={() => setImages([])}
              className="text-xs font-semibold text-rose-500 hover:underline flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Hapus Semua
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {images.map((img, idx) => (
              <div
                key={img.id}
                className="p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs flex items-center gap-3 relative group"
              >
                <div className="w-16 h-16 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.dataUrl} alt={img.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 min-w-0 text-xs">
                  <div className="font-bold text-slate-800 dark:text-slate-200 truncate">
                    Halaman #{idx + 1}
                  </div>
                  <div className="text-slate-500 truncate">{img.name}</div>
                  <div className="text-[11px] text-slate-400">
                    {img.width}x{img.height}px • {formatBytes(img.size)}
                  </div>
                </div>

                {/* Reorder Buttons */}
                <div className="flex flex-col gap-1">
                  <button
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, 'up')}
                    className="p-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 disabled:opacity-30"
                    title="Pindah ke Atas"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    disabled={idx === images.length - 1}
                    onClick={() => moveItem(idx, 'down')}
                    className="p-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 disabled:opacity-30"
                    title="Pindah ke Bawah"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => removeItem(img.id)}
                    className="p-1 rounded bg-rose-50 dark:bg-rose-950 text-rose-500 hover:bg-rose-100"
                    title="Hapus"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Action Convert Button */}
          <div className="pt-2">
            <button
              onClick={handleConvertToPdf}
              disabled={isConverting}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-orange-600 to-cyan-500 hover:from-orange-700 hover:to-cyan-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all disabled:opacity-60"
            >
              <Download className="w-5 h-5" />
              {isConverting ? 'Sedang Mengonversi ke PDF...' : `Konversi & Unduh PDF (${images.length} Halaman)`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


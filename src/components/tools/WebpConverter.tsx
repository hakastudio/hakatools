'use client';

import React, { useState, useRef } from 'react';
import { Upload, Download, RefreshCw, Image as ImageIcon, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useToast } from '@/components/ui/Toast';

interface ConvertedFile {
  id: string;
  originalName: string;
  originalSize: number;
  newSize: number;
  newFormat: 'webp' | 'png' | 'jpeg';
  blobUrl: string;
  previewUrl: string;
}

export function WebpConverter() {
  const { lang } = useLanguage();
  const { showToast } = useToast();

  const [targetFormat, setTargetFormat] = useState<'webp' | 'png' | 'jpeg'>('webp');
  const [quality, setQuality] = useState<number>(85);
  const [files, setFiles] = useState<ConvertedFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const convertImage = (file: File, format: 'webp' | 'png' | 'jpeg', q: number): Promise<ConvertedFile> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context not available'));
          return;
        }

        // Fill white background for JPEG
        if (format === 'jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0);

        const mime = format === 'webp' ? 'image/webp' : format === 'png' ? 'image/png' : 'image/jpeg';
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Conversion failed'));
              return;
            }
            const newBlobUrl = URL.createObjectURL(blob);
            resolve({
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              originalName: file.name,
              originalSize: file.size,
              newSize: blob.size,
              newFormat: format,
              blobUrl: newBlobUrl,
              previewUrl: newBlobUrl,
            });
            URL.revokeObjectURL(objectUrl);
          },
          mime,
          q / 100
        );
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Failed to load image'));
      };

      img.src = objectUrl;
    });
  };

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    setIsProcessing(true);
    const convertedList: ConvertedFile[] = [];

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      try {
        const result = await convertImage(file, targetFormat, quality);
        convertedList.push(result);
      } catch (err) {
        console.error('Error converting file:', file.name, err);
      }
    }

    setFiles((prev) => [...prev, ...convertedList]);
    setIsProcessing(false);
    showToast(
      lang === 'en'
        ? `Converted ${convertedList.length} image(s)!`
        : `Berhasil mengonversi ${convertedList.length} gambar!`
    );

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const downloadOne = (item: ConvertedFile) => {
    const baseName = item.originalName.replace(/\.[^/.]+$/, '');
    const ext = item.newFormat === 'jpeg' ? 'jpg' : item.newFormat;
    const link = document.createElement('a');
    link.href = item.blobUrl;
    link.download = `${baseName}.${ext}`;
    link.click();
  };

  const downloadAll = () => {
    files.forEach((item, idx) => {
      setTimeout(() => downloadOne(item), idx * 250);
    });
  };

  const removeOne = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="space-y-6">
      {/* Settings Bar */}
      <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
              {lang === 'en' ? 'Target Output Format' : 'Konversi Menjadi Format'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['webp', 'png', 'jpeg'] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setTargetFormat(fmt)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold uppercase transition-all ${
                    targetFormat === fmt
                      ? 'bg-orange-600 text-white shadow-2xs'
                      : 'border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-orange-500'
                  }`}
                >
                  {fmt === 'jpeg' ? 'JPG' : fmt}
                </button>
              ))}
            </div>
          </div>

          {targetFormat !== 'png' && (
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {lang === 'en' ? 'Compression Quality' : 'Kualitas Kompresi'}
                </label>
                <span className="text-xs font-bold text-orange-600">{quality}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-zinc-400 mt-0.5">
                <span>Ukuran Kecil</span>
                <span>Kualitas Asli (100%)</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dropzone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="p-8 border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-orange-500 rounded-3xl bg-zinc-50/60 dark:bg-zinc-900/40 text-center cursor-pointer transition-colors space-y-3"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
          className="hidden"
        />
        <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto">
          <Upload className="w-6 h-6" />
        </div>
        <div>
          <div className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
            {lang === 'en'
              ? 'Click or drop images here to convert'
              : 'Klik atau seret gambar (WebP, PNG, JPG) ke sini'}
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            Konversi cepat secara batch langsung di browser dengan algoritma Canvas native.
          </p>
        </div>
      </div>

      {/* Converted Files List */}
      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Hasil Konversi ({files.length})
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={downloadAll}
                className="py-1.5 px-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs"
              >
                <Download className="w-3.5 h-3.5" />
                Unduh Semua
              </button>
              <button
                type="button"
                onClick={() => setFiles([])}
                className="text-xs text-red-500 hover:underline px-2"
              >
                Bersihkan
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {files.map((f) => {
              const diffPercent = (((f.newSize - f.originalSize) / f.originalSize) * 100).toFixed(0);
              const isSmaller = f.newSize < f.originalSize;

              return (
                <div
                  key={f.id}
                  className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={f.previewUrl}
                      alt={f.originalName}
                      className="w-14 h-14 object-cover rounded-xl border border-zinc-100 dark:border-zinc-800 shrink-0 bg-zinc-50"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                        {f.originalName}
                      </div>
                      <div className="text-[11px] text-zinc-500 flex items-center gap-1.5 mt-0.5">
                        <span>{formatSize(f.originalSize)}</span>
                        <ArrowRight className="w-3 h-3 text-zinc-400" />
                        <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                          {formatSize(f.newSize)}
                        </span>
                      </div>
                      <div className="text-[10px] mt-0.5">
                        <span
                          className={`font-semibold ${
                            isSmaller ? 'text-emerald-600' : 'text-zinc-500'
                          }`}
                        >
                          {isSmaller ? `${Math.abs(Number(diffPercent))}% lebih hemat` : `Format ${f.newFormat.toUpperCase()}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1 border-t border-zinc-100 dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => downloadOne(f)}
                      className="flex-1 py-1.5 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/40 dark:hover:bg-orange-950/60 text-orange-600 dark:text-orange-400 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Unduh
                    </button>
                    <button
                      type="button"
                      onClick={() => removeOne(f.id)}
                      className="p-1.5 rounded-xl text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

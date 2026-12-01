'use client';

import React, { useState, useRef } from 'react';
import { Upload, Download, Sparkles, CheckCircle2 } from 'lucide-react';

export function ImageCompressor() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>('');
  const [compressedUrl, setCompressedUrl] = useState<string>('');
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);

  const [quality, setQuality] = useState<number>(80);
  const [format, setFormat] = useState<'image/webp' | 'image/jpeg' | 'image/png'>('image/webp');
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [aspectRatio, setAspectRatio] = useState<number>(1);
  const [isCompressing, setIsCompressing] = useState(false);

  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setOriginalFile(file);
    setOriginalSize(file.size);
    const url = URL.createObjectURL(file);
    setOriginalUrl(url);

    const img = new Image();
    img.src = url;
    img.onload = () => {
      imgRef.current = img;
      setWidth(img.width);
      setHeight(img.height);
      setAspectRatio(img.width / img.height);
      compressImage(img, img.width, img.height, quality, format);
    };
  };

  const compressImage = (
    img: HTMLImageElement,
    w: number,
    h: number,
    q: number,
    fmt: string
  ) => {
    setIsCompressing(true);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(img, 0, 0, w, h);
    canvas.toBlob(
      (blob) => {
        if (blob) {
          if (compressedUrl) URL.revokeObjectURL(compressedUrl);
          setCompressedUrl(URL.createObjectURL(blob));
          setCompressedSize(blob.size);
        }
        setIsCompressing(false);
      },
      fmt,
      q / 100
    );
  };

  const handleWidthChange = (newWidth: number) => {
    setWidth(newWidth);
    const newHeight = Math.round(newWidth / aspectRatio);
    setHeight(newHeight);
    if (imgRef.current) {
      compressImage(imgRef.current, newWidth, newHeight, quality, format);
    }
  };

  const handleQualityChange = (newQuality: number) => {
    setQuality(newQuality);
    if (imgRef.current && width && height) {
      compressImage(imgRef.current, width, height, newQuality, format);
    }
  };

  const handleFormatChange = (newFormat: 'image/webp' | 'image/jpeg' | 'image/png') => {
    setFormat(newFormat);
    if (imgRef.current && width && height) {
      compressImage(imgRef.current, width, height, quality, newFormat);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const savedPercent =
    originalSize > 0 && compressedSize > 0
      ? Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100))
      : 0;

  return (
    <div className="space-y-6">
      {/* Upload Box */}
      {!originalFile ? (
        <label className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-orange-500 rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer bg-white dark:bg-slate-900 transition-colors">
          <Upload className="w-10 h-10 text-orange-500 mb-3" />
          <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Select Photo to Compress &amp; Resize
          </span>
          <span className="text-xs text-slate-400 mt-1">
            Supports JPG, PNG, or WebP files (100% processed locally in your browser)
          </span>
          <input
            type="file"
            accept="image/png, image/jpeg, image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      ) : (
        <div className="space-y-6">
          {/* Controls Settings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                <span>Compression Quality</span>
                <span>{quality}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => handleQualityChange(Number(e.target.value))}
                className="w-full accent-orange-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Pixel Width ({width}px)
              </label>
              <input
                type="number"
                value={width}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
                className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Output Format
              </label>
              <select
                value={format}
                onChange={(e) => handleFormatChange(e.target.value as any)}
                className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                <option value="image/webp">WebP (Smallest File Size)</option>
                <option value="image/jpeg">JPEG / JPG</option>
                <option value="image/png">PNG</option>
              </select>
            </div>
          </div>

          {/* Size Comparison Banner */}
          <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/60 flex flex-wrap items-center justify-between gap-4 text-xs font-medium">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
              <span>
                Original Size: <strong>{formatBytes(originalSize)}</strong> → New Size: <strong>{formatBytes(compressedSize)}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-orange-600 text-white font-bold px-2.5 py-1 rounded-full text-xs">
                Saved {savedPercent}%
              </span>
              <a
                href={compressedUrl}
                download={`compressed.${format.split('/')[1]}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                Download Image
              </a>
            </div>
          </div>

          {/* Preview Image */}
          <div className="flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-h-80 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={compressedUrl || originalUrl} alt="Compression Preview" className="max-h-72 object-contain rounded-lg shadow-sm" />
          </div>
        </div>
      )}
    </div>
  );
}


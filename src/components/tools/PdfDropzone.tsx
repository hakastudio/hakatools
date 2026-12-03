'use client';

import React, { useRef, useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';

interface PdfDropzoneProps {
  onFileSelected: (file: File) => void | Promise<void>;
  isLoading?: boolean;
  title?: string;
  subtitle?: string;
}

export function PdfDropzone({
  onFileSelected,
  isLoading = false,
  title = 'Click or drop a PDF file here',
  subtitle = '100% processed locally in your browser — your document never leaves your device.',
}: PdfDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file?: File) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      return;
    }
    onFileSelected(file);
  };

  return (
    <div
      onClick={() => !isLoading && inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFile(e.dataTransfer.files?.[0]);
      }}
      className={`p-8 border-2 border-dashed rounded-3xl text-center cursor-pointer transition-colors space-y-3 ${
        isDragging
          ? 'border-orange-500 bg-orange-50/40 dark:bg-orange-950/20'
          : 'border-zinc-300 dark:border-zinc-700 hover:border-orange-500 bg-zinc-50/60 dark:bg-zinc-900/40'
      } ${isLoading ? 'opacity-70 pointer-events-none' : ''}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          if (inputRef.current) inputRef.current.value = '';
        }}
        className="hidden"
      />
      <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto">
        {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Upload className="w-6 h-6" />}
      </div>
      <div>
        <div className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
          {isLoading ? 'Processing PDF in browser...' : title}
        </div>
        <p className="text-xs text-zinc-500 mt-1">{subtitle}</p>
      </div>
    </div>
  );
}

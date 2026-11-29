'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Upload, FileCode, Check } from 'lucide-react';

export function Base64Tool() {
  const [tab, setTab] = useState<'text' | 'file'>('text');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [textInput, setTextInput] = useState('Halo Indonesia! Selamat datang di MicroTools.');
  const [fileBase64, setFileBase64] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');

  const textOutput = React.useMemo(() => {
    if (!textInput) return '';
    try {
      if (mode === 'encode') {
        // Unicode-safe Base64 encode
        return btoa(
          encodeURIComponent(textInput).replace(/%([0-9A-F]{2})/g, (_, p1) =>
            String.fromCharCode(parseInt(p1, 16))
          )
        );
      } else {
        // Unicode-safe Base64 decode
        return decodeURIComponent(
          Array.prototype.map
            .call(atob(textInput), (c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
      }
    } catch {
      return 'Format Base64 tidak valid untuk di-decode';
    }
  }, [textInput, mode]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setFileBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      {/* Main Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setTab('text')}
          className={`py-2.5 px-6 text-sm font-semibold border-b-2 transition-colors ${
            tab === 'text'
              ? 'border-orange-600 text-orange-600 dark:text-orange-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Konversi Teks
        </button>
        <button
          onClick={() => setTab('file')}
          className={`py-2.5 px-6 text-sm font-semibold border-b-2 transition-colors ${
            tab === 'file'
              ? 'border-orange-600 text-orange-600 dark:text-orange-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          File / Gambar ke Base64
        </button>
      </div>

      {tab === 'text' ? (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-500">Mode:</span>
            <button
              onClick={() => setMode('encode')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                mode === 'encode'
                  ? 'bg-orange-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              Encode (Teks → Base64)
            </button>
            <button
              onClick={() => setMode('decode')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                mode === 'decode'
                  ? 'bg-orange-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              Decode (Base64 → Teks)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {mode === 'encode' ? 'Teks Asli' : 'String Base64'}
              </label>
              <textarea
                rows={8}
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Masukkan input di sini..."
                className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-800 dark:text-slate-100 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {mode === 'encode' ? 'Hasil Base64' : 'Hasil Teks Asli'}
                </label>
                <CopyButton textToCopy={textOutput} label="Salin Hasil" />
              </div>
              <textarea
                rows={8}
                readOnly
                value={textOutput}
                className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm font-mono text-slate-800 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 text-center hover:border-orange-500 transition-colors bg-white dark:bg-slate-900">
            <Upload className="w-8 h-8 mx-auto text-orange-500 mb-2" />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Pilih file atau gambar dari komputer
            </p>
            <p className="text-xs text-slate-400 mt-1">PNG, JPG, SVG, WebP, PDF, dsb.</p>
            <input
              type="file"
              onChange={handleFileUpload}
              className="mt-4 text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
            />
          </div>

          {fileBase64 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Data URI ({fileName})
                </span>
                <CopyButton textToCopy={fileBase64} label="Salin Base64 Data URL" />
              </div>

              {fileBase64.startsWith('data:image/') && (
                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fileBase64} alt="Pratinjau" className="max-h-40 rounded shadow-xs" />
                </div>
              )}

              <textarea
                rows={5}
                readOnly
                value={fileBase64}
                className="w-full p-3 font-mono text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}


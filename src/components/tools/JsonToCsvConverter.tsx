'use client';

import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Download,
  Copy,
  Check,
  RefreshCw,
  ArrowRightLeft,
  FileCode,
  Table,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useToast } from '@/components/ui/Toast';

const SAMPLE_JSON = `[
  { "id": 101, "nama": "Ahmad Rizky", "posisi": "Frontend Developer", "kota": "Jakarta", "gaji": 12500000 },
  { "id": 102, "nama": "Siti Sarah", "posisi": "UI/UX Designer", "kota": "Bandung", "gaji": 11000000 },
  { "id": 103, "nama": "Budi Pratama", "posisi": "Project Manager", "kota": "Surabaya", "gaji": 18000000 },
  { "id": 104, "nama": "Dewi Anggraini", "posisi": "DevOps Engineer", "kota": "Yogyakarta", "gaji": 16000000 }
]`;

export function JsonToCsvConverter() {
  const { lang } = useLanguage();
  const { showToast } = useToast();

  const [direction, setDirection] = useState<'json-to-csv' | 'csv-to-json'>('json-to-csv');
  const [inputVal, setInputVal] = useState(SAMPLE_JSON);
  const [outputVal, setOutputVal] = useState('');
  const [tableData, setTableData] = useState<{ headers: string[]; rows: string[][] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Convert JSON -> CSV
  const convertJsonToCsv = (jsonStr: string) => {
    try {
      const parsed = JSON.parse(jsonStr);
      let arr: Record<string, unknown>[] = [];

      if (Array.isArray(parsed)) {
        arr = parsed;
      } else if (typeof parsed === 'object' && parsed !== null) {
        arr = [parsed as Record<string, unknown>];
      } else {
        throw new Error('Input JSON harus berupa Array atau Object');
      }

      if (arr.length === 0) {
        setOutputVal('');
        setTableData(null);
        return;
      }

      // Collect all unique keys
      const headersSet = new Set<string>();
      arr.forEach((item) => {
        if (typeof item === 'object' && item !== null) {
          Object.keys(item).forEach((k) => headersSet.add(k));
        }
      });

      const headers = Array.from(headersSet);

      const rows: string[][] = arr.map((item) => {
        return headers.map((header) => {
          const val = item[header];
          if (val === undefined || val === null) return '';
          if (typeof val === 'object') return JSON.stringify(val);
          return String(val);
        });
      });

      const csvLines = [
        headers.map((h) => `"${h.replace(/"/g, '""')}"`).join(','),
        ...rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(',')),
      ];

      const csvResult = csvLines.join('\n');
      setOutputVal(csvResult);
      setTableData({ headers, rows });
      setError(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`Format JSON tidak valid: ${msg}`);
      setOutputVal('');
      setTableData(null);
    }
  };

  // Convert CSV -> JSON
  const convertCsvToJson = (csvStr: string) => {
    try {
      const lines = csvStr
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);

      if (lines.length < 2) {
        throw new Error('CSV harus memiliki minimal 1 baris header dan 1 baris data');
      }

      // Simple CSV parser supporting quotes
      const parseCsvLine = (line: string): string[] => {
        const result: string[] = [];
        let curr = '';
        let inQuotes = false;

        for (let i = 0; i < line.length; i++) {
          const char = line[i];
          if (char === '"') {
            if (inQuotes && line[i + 1] === '"') {
              curr += '"';
              i++;
            } else {
              inQuotes = !inQuotes;
            }
          } else if (char === ',' && !inQuotes) {
            result.push(curr);
            curr = '';
          } else {
            curr += char;
          }
        }
        result.push(curr);
        return result;
      };

      const headers = parseCsvLine(lines[0]);
      const jsonArr: Record<string, unknown>[] = [];
      const tableRows: string[][] = [];

      for (let i = 1; i < lines.length; i++) {
        const values = parseCsvLine(lines[i]);
        const rowObj: Record<string, unknown> = {};
        const rowCells: string[] = [];

        headers.forEach((h, hIdx) => {
          const v = values[hIdx] ?? '';
          rowCells.push(v);
          // Try parse number or boolean
          if (v === 'true') rowObj[h] = true;
          else if (v === 'false') rowObj[h] = false;
          else if (!isNaN(Number(v)) && v.trim() !== '') rowObj[h] = Number(v);
          else rowObj[h] = v;
        });

        jsonArr.push(rowObj);
        tableRows.push(rowCells);
      }

      const jsonResult = JSON.stringify(jsonArr, null, 2);
      setOutputVal(jsonResult);
      setTableData({ headers, rows: tableRows });
      setError(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`Format CSV tidak valid: ${msg}`);
      setOutputVal('');
      setTableData(null);
    }
  };

  React.useEffect(() => {
    if (direction === 'json-to-csv') {
      convertJsonToCsv(inputVal);
    } else {
      convertCsvToJson(inputVal);
    }
  }, [inputVal, direction]);

  const handleSwitchDirection = () => {
    const newDir = direction === 'json-to-csv' ? 'csv-to-json' : 'json-to-csv';
    setDirection(newDir);
    if (outputVal) {
      setInputVal(outputVal);
    }
  };

  const handleCopy = async () => {
    if (!outputVal) return;
    await navigator.clipboard.writeText(outputVal);
    setCopied(true);
    showToast(lang === 'en' ? 'Copied to clipboard!' : 'Hasil berhasil disalin!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!outputVal) return;
    const isCsv = direction === 'json-to-csv';
    const blob = new Blob([outputVal], {
      type: isCsv ? 'text/csv;charset=utf-8;' : 'application/json;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `data-${Date.now()}.${isCsv ? 'csv' : 'json'}`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(lang === 'en' ? 'File downloaded!' : 'File berhasil diunduh!');
  };

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="w-5 h-5 text-orange-600" />
          <span className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
            {direction === 'json-to-csv' ? 'Konversi JSON ke CSV / Excel' : 'Konversi CSV ke Array JSON'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSwitchDirection}
            className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-orange-500 hover:text-orange-600 transition-colors flex items-center gap-1.5"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            Tukar Mode ({direction === 'json-to-csv' ? 'CSV ➔ JSON' : 'JSON ➔ CSV'})
          </button>
          <button
            type="button"
            onClick={() => setInputVal(SAMPLE_JSON)}
            className="px-3 py-2 rounded-xl text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Muat Sampel
          </button>
        </div>
      </div>

      {/* Editor & Output Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Input Textarea */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              {direction === 'json-to-csv' ? 'Input JSON Array' : 'Input Data CSV (Dipisahkan Koma)'}
            </label>
            <span className="text-[11px] text-zinc-400">
              {inputVal.length} karakter
            </span>
          </div>
          <textarea
            rows={10}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={
              direction === 'json-to-csv'
                ? '[ { "id": 1, "nama": "Contoh" } ]'
                : 'id,nama,kota\n1,Budi,Jakarta'
            }
            className="w-full p-3.5 rounded-2xl text-xs font-mono border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
          />
        </div>

        {/* Output Textarea */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              {direction === 'json-to-csv' ? 'Hasil File CSV' : 'Hasil Objek JSON'}
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                disabled={!outputVal}
                className="text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1 disabled:opacity-40"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Tersalin' : 'Salin'}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                disabled={!outputVal}
                className="text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1 disabled:opacity-40"
              >
                <Download className="w-3.5 h-3.5" />
                Unduh File
              </button>
            </div>
          </div>
          <textarea
            rows={10}
            readOnly
            value={outputVal}
            placeholder="Hasil konversi akan tampil di sini..."
            className="w-full p-3.5 rounded-2xl text-xs font-mono border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 text-zinc-900 dark:text-zinc-100 focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-600">
          {error}
        </div>
      )}

      {/* Interactive Table Preview */}
      {tableData && tableData.rows.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Table className="w-4 h-4 text-orange-500" />
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
              Pratinjau Tabel ({tableData.rows.length} Baris, {tableData.headers.length} Kolom)
            </span>
          </div>

          <div className="w-full overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-700">
                  {tableData.headers.map((h, i) => (
                    <th key={i} className="p-3 font-bold text-zinc-700 dark:text-zinc-200 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {tableData.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-zinc-50/60 dark:hover:bg-zinc-800/40">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="p-3 text-zinc-700 dark:text-zinc-300 font-mono whitespace-nowrap">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

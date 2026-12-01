'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { RefreshCw, Shield, ShieldCheck, ShieldAlert } from 'lucide-react';

export function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(true);

  const generatePassword = () => {
    let chars = '';
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (includeUpper) chars += upper;
    if (includeLower) chars += lower;
    if (includeNumbers) chars += numbers;
    if (includeSymbols) chars += symbols;

    if (excludeAmbiguous) {
      // Remove i, l, 1, L, o, 0, O
      chars = chars.replace(/[il1Lo0O]/g, '');
    }

    if (!chars) return '';

    // Web Crypto API for secure randomness
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    let pwd = '';
    for (let i = 0; i < length; i++) {
      pwd += chars[array[i] % chars.length];
    }
    return pwd;
  };

  const [password, setPassword] = useState('K9#mQ2$vL8!pZ4@w');

  React.useEffect(() => {
    setPassword(generatePassword());
  }, []);

  const handleRefresh = () => {
    setPassword(generatePassword());
  };

  // Password strength score
  const getStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 14) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 2) return { text: 'Weak', color: 'bg-rose-500', width: '25%' };
    if (score <= 4) return { text: 'Moderate', color: 'bg-amber-500', width: '50%' };
    if (score <= 5) return { text: 'Strong', color: 'bg-orange-500', width: '75%' };
    return { text: 'Very Strong', color: 'bg-orange-600', width: '100%' };
  };

  const strength = getStrength(password);

  return (
    <div className="space-y-6">
      {/* Generated Password Box */}
      <div className="p-5 rounded-2xl border border-orange-200 dark:border-orange-900/60 bg-orange-50/40 dark:bg-orange-950/20 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
            Secure Random Password
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 transition-colors"
              title="Generate New Password"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <CopyButton textToCopy={password} label="Copy Password" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-base sm:text-lg break-all text-slate-900 dark:text-slate-100 font-bold tracking-wider">
          {password}
        </div>

        {/* Strength Meter Bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-500">Strength:</span>
            <span className="text-slate-700 dark:text-slate-300">{strength.text}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              style={{ width: strength.width }}
              className={`h-full transition-all duration-300 ${strength.color}`}
            />
          </div>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-5">
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            <span>Password Length:</span>
            <span className="font-mono text-orange-600 dark:text-orange-400 font-bold">{length} Characters</span>
          </div>
          <input
            type="range"
            min={6}
            max={64}
            value={length}
            onChange={(e) => {
              setLength(Number(e.target.value));
              setTimeout(handleRefresh, 10);
            }}
            className="w-full accent-orange-600"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium">
          <label className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={includeUpper}
              onChange={(e) => { setIncludeUpper(e.target.checked); setTimeout(handleRefresh, 10); }}
              className="rounded text-orange-600 focus:ring-orange-500"
            />
            <span>Uppercase (A-Z)</span>
          </label>
          <label className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={includeLower}
              onChange={(e) => { setIncludeLower(e.target.checked); setTimeout(handleRefresh, 10); }}
              className="rounded text-orange-600 focus:ring-orange-500"
            />
            <span>Lowercase (a-z)</span>
          </label>
          <label className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => { setIncludeNumbers(e.target.checked); setTimeout(handleRefresh, 10); }}
              className="rounded text-orange-600 focus:ring-orange-500"
            />
            <span>Numbers (0-9)</span>
          </label>
          <label className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => { setIncludeSymbols(e.target.checked); setTimeout(handleRefresh, 10); }}
              className="rounded text-orange-600 focus:ring-orange-500"
            />
            <span>Special Symbols (!@#$%)</span>
          </label>
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={excludeAmbiguous}
            onChange={(e) => { setExcludeAmbiguous(e.target.checked); setTimeout(handleRefresh, 10); }}
            className="rounded text-orange-600 focus:ring-orange-500"
          />
          <span>Exclude ambiguous characters (i, l, 1, L, o, 0, O)</span>
        </label>
      </div>
    </div>
  );
}


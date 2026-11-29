'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { useToast } from './Toast';
import { useLanguage } from '@/lib/i18n';

interface CopyButtonProps {
  textToCopy: string;
  label?: string;
  className?: string;
  successMessage?: string;
}

export function CopyButton({
  textToCopy,
  label,
  className = '',
  successMessage,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();
  const { lang, t } = useLanguage();

  const buttonLabel = label ?? t('common.copy');
  const successText = successMessage ?? (lang === 'en' ? 'Copied to clipboard!' : 'Teks berhasil disalin ke clipboard!');

  const handleCopy = async () => {
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      showToast(successText, 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(lang === 'en' ? 'Failed to copy text.' : 'Gagal menyalin teks.', 'error');
    }
  };

  return (
    <button
      onClick={handleCopy}
      type="button"
      className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 border cursor-pointer ${
        copied
          ? 'bg-orange-600/10 text-orange-600 dark:text-orange-400 border-orange-500/30'
          : 'bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/80 shadow-xs'
      } ${className}`}
      title={buttonLabel}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-orange-500" />
          <span>{t('common.copied')}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 opacity-70" />
          {buttonLabel && <span>{buttonLabel}</span>}
        </>
      )}
    </button>
  );
}

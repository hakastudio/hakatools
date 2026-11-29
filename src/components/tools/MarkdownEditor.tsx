'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Download, Code2, Eye } from 'lucide-react';

const INITIAL_MD = `# Selamat Datang di Markdown Editor!

Ini adalah **pratinjau langsung** dari teks Markdown yang Anda tulis.

## Fitur Utama:
- Mendukung *huruf miring*, **huruf tebal**, dan \`inline code\`.
- Daftar tak berurutan (bullet list):
  - Ringan & responsif
  - 100% Client-side
  - Bebas pelacak
- Kutipan / Blockquote:
> "Kesederhanaan adalah kecanggihan tingkat tertinggi."

### Blok Kode:
\`\`\`javascript
function haloDunia() {
  console.log("Halo dari Next.js!");
}
\`\`\`
`;

export function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(INITIAL_MD);

  // Simple client-side Markdown to HTML converter
  const parseMarkdown = (md: string) => {
    let html = md
      // Escape HTML entities to prevent direct raw injection
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Code blocks ```code```
    html = html.replace(/```([\s\S]*?)```/g, '<pre class="bg-slate-800 text-slate-100 p-3 rounded-lg overflow-x-auto my-3 text-xs font-mono"><code>$1</code></pre>');

    // Inline code `code`
    html = html.replace(/`([^`]+)`/g, '<code class="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-orange-600 dark:text-orange-400 font-mono text-xs">$1</code>');

    // Headings
    html = html.replace(/^### (.*$)/gim, '<h3 class="text-base font-bold text-slate-900 dark:text-slate-100 mt-4 mb-2">$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2 class="text-lg font-bold text-slate-900 dark:text-slate-100 mt-5 mb-2">$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1 class="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-6 mb-3">$1</h1>');

    // Blockquotes
    html = html.replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 border-orange-500 pl-3 my-2 italic text-slate-600 dark:text-slate-400">$1</blockquote>');

    // Bold & Italic
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');

    // Unordered lists
    html = html.replace(/^\- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>');

    // Paragraph breaks
    html = html.replace(/\n\n+/g, '</p><p class="my-2">');

    return `<p class="my-2">${html}</p>`;
  };

  const renderedHtml = React.useMemo(() => parseMarkdown(markdown), [markdown]);

  const handleDownloadMd = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'dokumen.md';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
        <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <Code2 className="w-4 h-4 text-orange-500" />
          Split Editor & Live Renderer
        </span>
        <div className="flex items-center gap-2">
          <CopyButton textToCopy={renderedHtml} label="Salin Kode HTML" />
          <button
            onClick={handleDownloadMd}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 font-medium transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Unduh .md
          </button>
        </div>
      </div>

      {/* Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Editor */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs flex flex-col h-[460px]">
          <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-500">
            Sintaks Markdown (Kiri)
          </div>
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="flex-1 w-full p-4 font-mono text-xs sm:text-sm bg-transparent text-slate-800 dark:text-slate-100 focus:outline-none resize-none"
          />
        </div>

        {/* Live Preview */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs flex flex-col h-[460px]">
          <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-500 flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-orange-500" />
            Hasil Render Visual (Kanan)
          </div>
          <div
            className="flex-1 p-5 overflow-y-auto prose dark:prose-invert max-w-none text-sm text-slate-800 dark:text-slate-200"
            dangerouslySetInnerHTML={{ __html: renderedHtml }}
          />
        </div>
      </div>
    </div>
  );
}


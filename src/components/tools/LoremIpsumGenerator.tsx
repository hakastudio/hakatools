'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Sparkles } from 'lucide-react';

const LOREM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
  'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
];

export function LoremIpsumGenerator() {
  const [type, setType] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState(3);
  const [startWithLorem, setStartWithLorem] = useState(true);

  const generateLorem = () => {
    if (type === 'words') {
      const words = [];
      if (startWithLorem && count >= 5) {
        words.push('Lorem', 'ipsum', 'dolor', 'sit', 'amet');
      }
      while (words.length < count) {
        const word = LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)];
        words.push(word);
      }
      return words.slice(0, count).join(' ');
    }

    const sentences = [];
    const totalSentences = type === 'sentences' ? count : count * 4;

    for (let s = 0; s < totalSentences; s++) {
      const sentenceLength = Math.floor(Math.random() * 8) + 8;
      const sentenceWords = [];
      if (s === 0 && startWithLorem) {
        sentenceWords.push('Lorem ipsum dolor sit amet');
      }
      while (sentenceWords.length < sentenceLength) {
        sentenceWords.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
      }
      let sentence = sentenceWords.join(' ');
      sentence = sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
      sentences.push(sentence);
    }

    if (type === 'sentences') {
      return sentences.join(' ');
    }

    // Split sentences into paragraphs of ~4 sentences each
    const paragraphs = [];
    for (let i = 0; i < count; i++) {
      const pSentences = sentences.slice(i * 4, (i + 1) * 4);
      paragraphs.push(pSentences.join(' '));
    }
    return paragraphs.join('\n\n');
  };

  const [output, setOutput] = useState(
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
  );

  React.useEffect(() => {
    setOutput(generateLorem());
  }, []);

  const handleGenerate = () => {
    setOutput(generateLorem());
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
            Content Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as any)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200"
          >
            <option value="paragraphs">Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
            Amount ({type})
          </label>
          <input
            type="number"
            min={1}
            max={50}
            value={count}
            onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200"
          />
        </div>

        <div className="flex flex-col justify-end">
          <button
            onClick={handleGenerate}
            className="w-full py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            <Sparkles className="w-4 h-4" />
            Generate New Text
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
        <label className="flex items-center gap-2 cursor-pointer font-medium">
          <input
            type="checkbox"
            checked={startWithLorem}
            onChange={(e) => setStartWithLorem(e.target.checked)}
            className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
          />
          Start with &quot;Lorem ipsum dolor sit amet...&quot;
        </label>
      </div>

      {/* Output Area */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500">
          <span>Generated Lorem Ipsum ({output.split(/\s+/).filter(Boolean).length} Words)</span>
          <CopyButton textToCopy={output} label="Copy Text" />
        </div>
        <div className="p-4 sm:p-6 text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line max-h-96 overflow-y-auto">
          {output}
        </div>
      </div>
    </div>
  );
}


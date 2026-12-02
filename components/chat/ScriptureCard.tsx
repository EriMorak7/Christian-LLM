'use client';

import { BookOpen, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ScriptureCardProps {
  reference: string;
  text: string;
  translation?: string;
}

export default function ScriptureCard({ reference, text, translation = 'WEB' }: ScriptureCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${text}" — ${reference} (${translation})`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 rounded-xl border border-gold-300/80 bg-gradient-to-br from-gold-50/70 to-parchment-100 p-4 shadow-soft-sm transition-all hover:border-gold-400">
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-gold-200/60">
        <div className="flex items-center gap-2 text-xs font-semibold text-gold-800 tracking-wide">
          <BookOpen className="w-3.5 h-3.5 text-gold-600" />
          <span>{reference}</span>
          <span className="rounded bg-gold-200/60 px-1.5 py-0.5 text-[10px] text-gold-900 font-mono">
            {translation}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-gold-800 hover:bg-gold-200/50 transition"
          title="Copy verse"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-sage-600" />
              <span className="text-sage-700">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 text-gold-700" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <p className="font-serif italic text-sm text-charcoal-800 leading-relaxed">
        &ldquo;{text}&rdquo;
      </p>
    </div>
  );
}

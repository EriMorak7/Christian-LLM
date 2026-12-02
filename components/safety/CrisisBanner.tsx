'use client';

import { AlertTriangle, Phone, ShieldAlert, X } from 'lucide-react';
import { useState } from 'react';

interface CrisisBannerProps {
  title?: string;
  message?: string;
  resources: { name: string; contact: string; description: string }[];
}

export default function CrisisBanner({ title, message, resources }: CrisisBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || resources.length === 0) return null;

  return (
    <div className="mb-6 rounded-2xl border-2 border-red-300 bg-red-50/90 p-5 shadow-soft-md backdrop-blur-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-serif text-base font-bold text-red-900">
              {title || 'Immediate Human Support Available'}
            </h4>
            <p className="text-xs text-red-700 mt-0.5">
              {message || 'If you or someone you know is in crisis, compassionate, confidential help is available right now.'}
            </p>
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="rounded-lg p-1.5 text-red-400 hover:bg-red-100 hover:text-red-700 transition"
          aria-label="Dismiss banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {resources.map((res, i) => (
          <div key={i} className="flex flex-col rounded-xl bg-white/90 p-3 border border-red-200">
            <div className="flex items-center gap-2 font-medium text-xs text-red-900">
              <Phone className="h-3.5 w-3.5 text-red-500" />
              <span>{res.name}</span>
            </div>
            <div className="font-bold text-sm text-red-700 mt-1 select-all font-mono">
              {res.contact}
            </div>
            <p className="text-[11px] text-charcoal-600 mt-0.5">{res.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

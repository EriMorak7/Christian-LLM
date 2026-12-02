'use client';

import { useState, useEffect } from 'react';
import { 
  Sun, 
  HelpCircle, 
  Heart, 
  CheckSquare, 
  Share2, 
  Calendar,
  Sparkles
} from 'lucide-react';
import ScriptureCard from '@/components/chat/ScriptureCard';
import Link from 'next/link';

export default function DailyPage() {
  const [daily, setDaily] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/daily')
      .then(res => res.json())
      .then(data => {
        if (data.reflection) setDaily(data.reflection);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-8 md:py-12">
      {/* Top Banner */}
      <div className="text-center mb-10 pb-6 border-b border-parchment-300">
        <div className="inline-flex items-center gap-2 rounded-full bg-gold-50 px-3.5 py-1 text-xs font-semibold text-gold-800 mb-3 border border-gold-200">
          <Sun className="w-3.5 h-3.5 text-gold-600" />
          <span>Daily Spiritual Reflection</span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-charcoal-900 tracking-tight">
          Today with the Lord
        </h1>
        <p className="mt-1 text-xs md:text-sm text-charcoal-500 font-sans flex items-center justify-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>{formattedDate}</span>
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center font-serif text-sm text-charcoal-500 italic">
          Loading today's devotional reflection...
        </div>
      ) : daily ? (
        <div className="space-y-8">
          {/* 1. Today's Scripture */}
          <section className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-700 block mb-2 font-sans">
              1. Today's Scripture
            </span>
            <ScriptureCard
              reference={daily.scripture_passage}
              text={daily.scripture_text}
            />
          </section>

          {/* 2. Reflection */}
          <section className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-3 font-sans">
              2. Reflection
            </span>
            <p className="font-sans text-sm md:text-base text-charcoal-800 leading-relaxed">
              {daily.reflection}
            </p>
          </section>

          {/* 3. Consider Question */}
          <section className="rounded-2xl border border-gold-300 bg-gold-50/60 p-6 shadow-soft-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-900 block mb-2 font-sans flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-gold-600" />
              <span>3. Consider</span>
            </span>
            <p className="font-serif text-base text-charcoal-900 font-medium italic leading-relaxed">
              &ldquo;{daily.consider_question}&rdquo;
            </p>
          </section>

          {/* 4. Prayer */}
          <section className="rounded-2xl border border-sage-200 bg-sage-50/70 p-6 shadow-soft-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-sage-900 block mb-2 font-sans flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-sage-600" />
              <span>4. Prayer</span>
            </span>
            <p className="font-serif italic text-sm md:text-base text-charcoal-800 leading-relaxed">
              &ldquo;{daily.prayer}&rdquo;
            </p>
          </section>

          {/* 5. Take Action */}
          <section className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-charcoal-900 block mb-2 font-sans flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-charcoal-700" />
              <span>5. Take Action</span>
            </span>
            <p className="font-sans text-sm text-charcoal-700 leading-relaxed">
              {daily.take_action}
            </p>
          </section>

          {/* Pastoral Disclaimer */}
          <div className="p-4 rounded-xl bg-parchment-200/50 border border-parchment-300 text-center">
            <p className="text-xs text-charcoal-500 font-sans italic">
              Grace is a free gift received through Christ, not earned by completing devotional checklists. Take your time and rest in God's presence.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { 
  Search, 
  BookOpen, 
  Heart, 
  BookMarked, 
  Sun, 
  Sparkles, 
  ArrowRight,
  Compass,
  MessageSquare
} from 'lucide-react';
import ScriptureCard from '@/components/chat/ScriptureCard';

export default function HomePage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [greeting, setGreeting] = useState('Good day');
  const [dailyData, setDailyData] = useState<any>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');

    // Fetch daily reflection
    fetch('/api/daily')
      .then(res => res.json())
      .then(data => {
        if (data.reflection) setDailyData(data.reflection);
      })
      .catch(() => {});
  }, []);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/chat?q=${encodeURIComponent(query.trim())}`);
  };

  const quickQuestions = [
    'What does the Bible say about anxiety?',
    'Help me understand Romans 8',
    'How should I pray when I feel distant from God?',
    'What is the difference between Calvinism and Arminianism?'
  ];

  return (
    <div className="flex-1 max-w-5xl mx-auto w-full px-5 py-8 md:py-12">
      {/* Hero Welcome */}
      <div className="mb-10 text-center md:text-left">
        <div className="inline-flex items-center gap-2 rounded-full bg-parchment-200/80 px-3.5 py-1 text-xs font-semibold text-charcoal-600 mb-3 border border-parchment-300">
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>GraceAI Companion</span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-charcoal-900 tracking-tight">
          {greeting}. How can GraceAI help you today?
        </h1>
        <p className="mt-2 text-sm md:text-base text-charcoal-600 max-w-2xl font-sans">
          Biblical wisdom, Scripture study, guided prayer, and theological reflection for your daily Christian walk.
        </p>

        {/* Global Search / Prompt Bar */}
        <form onSubmit={handleAsk} className="mt-6 max-w-2xl">
          <div className="relative flex items-center shadow-soft-md rounded-2xl bg-white border border-parchment-300 focus-within:border-gold-500 focus-within:ring-2 focus-within:ring-gold-200 transition">
            <Search className="w-5 h-5 text-charcoal-400 ml-4 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask a question about Scripture, doctrine, prayer, or life..."
              className="w-full bg-transparent px-4 py-4 text-sm md:text-base text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none"
            />
            <button
              type="submit"
              className="mr-2.5 rounded-xl bg-charcoal-900 px-4 py-2.5 text-xs md:text-sm font-semibold text-parchment-50 hover:bg-charcoal-800 transition shrink-0"
            >
              Ask GraceAI
            </button>
          </div>
        </form>

        {/* Suggested Quick Question Chips */}
        <div className="mt-3 flex flex-wrap gap-2 items-center justify-center md:justify-start">
          <span className="text-xs text-charcoal-400 font-medium">Try asking:</span>
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => router.push(`/chat?q=${encodeURIComponent(q)}`)}
              className="rounded-full bg-parchment-200/60 hover:bg-parchment-200 px-3 py-1 text-xs text-charcoal-700 transition border border-parchment-300/80"
            >
              &ldquo;{q}&rdquo;
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid Sections */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Today's Scripture Card */}
        <div className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-gold-700 uppercase tracking-wider font-sans">
                <Sun className="w-4 h-4 text-gold-500" />
                <span>Today's Scripture</span>
              </div>
              <span className="text-xs font-medium text-charcoal-400 font-sans">WEB Translation</span>
            </div>

            <ScriptureCard
              reference={dailyData?.scripture_passage || 'Romans 8:28'}
              text={dailyData?.scripture_text || 'We know that all things work together for good for those who love God, for those who are called according to his purpose.'}
            />

            <p className="mt-3 text-xs md:text-sm text-charcoal-600 line-clamp-3 leading-relaxed">
              {dailyData?.reflection || 'In every circumstance, God is sovereignly orchestrating our steps for holiness and divine purpose.'}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-parchment-200 flex items-center justify-between">
            <Link
              href="/daily"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-700 hover:text-gold-900 transition"
            >
              <span>Read Full Reflection & Prayer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Guided Prayer Assistant Card */}
        <div className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-sage-700 uppercase tracking-wider font-sans">
                <Heart className="w-4 h-4 text-sage-600" />
                <span>Prayer Assistant</span>
              </div>
              <span className="text-xs font-medium text-charcoal-400">Pray with Scripture</span>
            </div>

            <h3 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
              Bring your heart before the Lord
            </h3>
            <p className="text-xs md:text-sm text-charcoal-600 leading-relaxed mb-4">
              Formulate biblically grounded prayers for anxiety, gratitude, family, guidance, grief, or personal challenges.
            </p>

            <div className="flex flex-wrap gap-2">
              {['Anxiety', 'Gratitude', 'Guidance', 'Forgiveness', 'Family'].map((cat) => (
                <Link
                  key={cat}
                  href={`/prayer?category=${cat.toLowerCase()}`}
                  className="rounded-lg bg-parchment-100 hover:bg-parchment-200 px-3 py-1.5 text-xs font-medium text-charcoal-700 border border-parchment-300 transition"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-parchment-200 flex items-center justify-between">
            <Link
              href="/prayer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-700 hover:text-sage-900 transition"
            >
              <span>Open Prayer Room</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Continue Studying Card */}
        <div className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-charcoal-700 uppercase tracking-wider font-sans">
                <BookMarked className="w-4 h-4 text-gold-600" />
                <span>Bible Study Plans</span>
              </div>
              <span className="rounded bg-parchment-200 px-2 py-0.5 text-[10px] font-bold text-charcoal-700">7 Days</span>
            </div>

            <h3 className="font-serif text-lg font-bold text-charcoal-900 mb-1">
              7-Day Journey of Faith
            </h3>
            <p className="text-xs text-charcoal-500 mb-3">
              Explore biblical faith through Abraham, Hebrews 11, and the teachings of Jesus.
            </p>

            <div className="rounded-xl bg-parchment-50 p-3 border border-parchment-200 text-xs text-charcoal-700">
              <span className="font-bold text-charcoal-900 block mb-1">Day 1: The Nature of Faith</span>
              <span>Scripture: Hebrews 11:1-6 — Context, reflection questions, and guided prayer.</span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-parchment-200 flex items-center justify-between">
            <Link
              href="/study"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-800 hover:text-charcoal-900 transition"
            >
              <span>Explore Study Plans</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Private Spiritual Journal */}
        <div className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-charcoal-700 uppercase tracking-wider font-sans">
                <Sparkles className="w-4 h-4 text-gold-600" />
                <span>Private Journal</span>
              </div>
              <span className="text-[11px] text-sage-600 font-medium">100% Private</span>
            </div>

            <h3 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
              Reflect on your walk with God
            </h3>
            <p className="text-xs md:text-sm text-charcoal-600 leading-relaxed mb-4">
              Write down your prayers, insights, and spiritual milestones. Receive gentle Scripture suggestions to encourage your reflection.
            </p>

            <div className="rounded-xl bg-parchment-50 p-3 border border-parchment-200 text-xs text-charcoal-600 italic">
              &ldquo;Faith is a living, daring confidence in God's grace...&rdquo;
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-parchment-200 flex items-center justify-between">
            <Link
              href="/journal"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-800 hover:text-charcoal-900 transition"
            >
              <span>Write in Journal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { 
  Heart, 
  Sparkles, 
  BookOpen, 
  Copy, 
  Check, 
  RefreshCw,
  Sun,
  Moon,
  Clock,
  Compass
} from 'lucide-react';
import ScriptureCard from '@/components/chat/ScriptureCard';

const PRAYER_CATEGORIES = [
  'Anxiety', 'Gratitude', 'Family', 'Relationships', 
  'Guidance', 'Forgiveness', 'Grief', 'Health', 
  'Finances', 'Career', 'School', 'Temptation', 'Other'
];

const PRAYER_STYLES = [
  { id: 'scripture-based', name: 'Scripture-Based', desc: 'Woven with direct biblical promises' },
  { id: 'short', name: 'Short & Focused', desc: 'A concise prayer for busy moments' },
  { id: 'detailed', name: 'Detailed & Pastoral', desc: 'A deep, contemplative prayer' },
  { id: 'morning', name: 'Morning Dedication', desc: 'Surrendering the hours ahead' },
  { id: 'evening', name: 'Evening Rest', desc: 'Releasing the day into God’s care' }
];

export default function PrayerPage() {
  const [selectedCategory, setSelectedCategory] = useState('Anxiety');
  const [selectedStyle, setSelectedStyle] = useState('scripture-based');
  const [situation, setSituation] = useState('');
  const [loading, setLoading] = useState(false);
  const [prayerResult, setPrayerResult] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const handleGeneratePrayer = async () => {
    setLoading(true);
    setCopied(false);
    try {
      const res = await fetch('/api/prayer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory,
          style: selectedStyle,
          situation: situation.trim() || undefined,
          prayWithScripture: true
        })
      });

      const data = await res.json();
      setPrayerResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!prayerResult?.prayer) return;
    navigator.clipboard.writeText(prayerResult.prayer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 md:py-10">
      {/* Header */}
      <div className="mb-8 text-center md:text-left pb-4 border-b border-parchment-300">
        <div className="inline-flex items-center gap-2 rounded-full bg-sage-50 px-3 py-1 text-xs font-semibold text-sage-700 mb-2 border border-sage-200">
          <Heart className="w-3.5 h-3.5 text-sage-600" />
          <span>Prayer Assistant</span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-charcoal-900 tracking-tight">
          Formulate a Heartfelt Prayer
        </h1>
        <p className="mt-1 text-xs md:text-sm text-charcoal-600 max-w-2xl font-sans">
          Ground your prayers in Holy Scripture. GraceAI assists you in expressing your heart with reverent, biblical humility.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Column */}
        <div className="md:col-span-1 space-y-5">
          {/* Category Selector */}
          <div className="rounded-2xl border border-parchment-300 bg-white p-4 shadow-soft-sm">
            <label className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-2.5">
              1. What is on your heart?
            </label>
            <div className="flex flex-wrap gap-1.5">
              {PRAYER_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-sage-600 text-white font-semibold'
                      : 'bg-parchment-100 hover:bg-parchment-200 text-charcoal-700 border border-parchment-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Style Selector */}
          <div className="rounded-2xl border border-parchment-300 bg-white p-4 shadow-soft-sm">
            <label className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-2.5">
              2. Choose Prayer Style
            </label>
            <div className="space-y-1.5">
              {PRAYER_STYLES.map((st) => (
                <button
                  key={st.id}
                  onClick={() => setSelectedStyle(st.id)}
                  className={`w-full text-left p-2.5 rounded-xl border text-xs transition ${
                    selectedStyle === st.id
                      ? 'border-sage-500 bg-sage-50/60 font-semibold text-charcoal-900'
                      : 'border-parchment-200 hover:bg-parchment-50 text-charcoal-700'
                  }`}
                >
                  <span className="block font-bold">{st.name}</span>
                  <span className="text-[11px] text-charcoal-500 font-normal">{st.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Situation Details (Optional) */}
          <div className="rounded-2xl border border-parchment-300 bg-white p-4 shadow-soft-sm">
            <label className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-1.5">
              3. Specific details (Optional)
            </label>
            <textarea
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              placeholder="e.g. Starting a new job this Monday, seeking peace..."
              rows={3}
              className="w-full text-xs rounded-xl border border-parchment-300 p-2.5 focus:outline-none focus:border-sage-500"
            />
            <button
              onClick={handleGeneratePrayer}
              disabled={loading}
              className="mt-3 w-full rounded-xl bg-charcoal-900 py-2.5 text-xs font-semibold text-white hover:bg-charcoal-800 disabled:opacity-40 transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Formulating Prayer...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>Generate Prayer</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Prayer Output Display Column */}
        <div className="md:col-span-2">
          {prayerResult ? (
            <div className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-parchment-200">
                <span className="text-xs font-bold uppercase tracking-wider text-sage-700">
                  {prayerResult.intro || 'Here is a prayer you might use:'}
                </span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-xs font-semibold text-charcoal-700 hover:text-charcoal-900 transition px-2.5 py-1 rounded-lg bg-parchment-100"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-sage-600" />
                      <span className="text-sage-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Prayer</span>
                    </>
                  )}
                </button>
              </div>

              {/* Main Prayer Text */}
              <div className="rounded-2xl bg-parchment-50/80 p-5 border border-parchment-200 font-serif text-base text-charcoal-900 leading-relaxed italic">
                &ldquo;{prayerResult.prayer}&rdquo;
              </div>

              {/* Pray with Scripture Cards */}
              {prayerResult.scriptures && prayerResult.scriptures.length > 0 && (
                <div className="mt-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-700 block mb-2 font-sans flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-gold-600" />
                    <span>Pray with Scripture</span>
                  </span>
                  <div className="space-y-2">
                    {prayerResult.scriptures.map((v: any, i: number) => (
                      <ScriptureCard key={i} reference={`${v.book} ${v.chapter}:${v.verse}`} text={v.text} />
                    ))}
                  </div>
                </div>
              )}

              {/* Pastoral Disclaimer */}
              <p className="mt-6 text-[11px] text-charcoal-500 font-sans border-t border-parchment-200 pt-3">
                {prayerResult.disclaimer}
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-parchment-300 bg-white/60 p-12 text-center h-full flex flex-col items-center justify-center">
              <Heart className="w-10 h-10 text-sage-400 mb-3 opacity-60" />
              <h3 className="font-serif text-lg font-bold text-charcoal-700 mb-1">
                Quiet Your Heart in Prayer
              </h3>
              <p className="text-xs text-charcoal-500 max-w-sm mb-4">
                Select a topic on the left and click &ldquo;Generate Prayer&rdquo; to receive a biblically grounded prayer you can use in your personal quiet time.
              </p>
              <button
                onClick={handleGeneratePrayer}
                className="rounded-xl bg-parchment-200 hover:bg-parchment-300 px-4 py-2 text-xs font-semibold text-charcoal-800 transition"
              >
                Start with a Prayer for Peace & Wisdom
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

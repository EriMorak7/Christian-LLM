'use client';

import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  BookOpen, 
  Heart, 
  BookMarked, 
  Sparkles, 
  Clock, 
  Calendar,
  CheckCircle2,
  Shield
} from 'lucide-react';
import Link from 'next/link';

export default function GrowthPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/growth')
      .then(res => res.json())
      .then(d => setData(d))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const practices = [
    { type: 'bible_reading', name: 'Scripture Reading', icon: BookOpen, desc: 'Meditating on God’s Word', link: '/bible' },
    { type: 'prayer', name: 'Prayer & Intercession', icon: Heart, desc: 'Communion with the Father', link: '/prayer' },
    { type: 'study_session', name: 'Bible Study', icon: BookMarked, desc: 'Deep contextual learning', link: '/study' },
    { type: 'journal', name: 'Spiritual Journaling', icon: Sparkles, desc: 'Reflecting on God’s hand', link: '/journal' }
  ];

  const getCount = (type: string) => {
    if (!data?.summary) return 0;
    const item = data.summary.find((s: any) => s.activity_type === type);
    return item ? parseInt(item.count, 10) : 0;
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 md:py-12">
      {/* Header */}
      <div className="mb-8 text-center md:text-left pb-4 border-b border-parchment-300">
        <div className="inline-flex items-center gap-2 rounded-full bg-parchment-200 px-3.5 py-1 text-xs font-semibold text-charcoal-700 mb-2 border border-parchment-300">
          <TrendingUp className="w-3.5 h-3.5 text-gold-600" />
          <span>Spiritual Formation</span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-charcoal-900 tracking-tight">
          Your Recent Practice
        </h1>
        <p className="mt-1 text-xs md:text-sm text-charcoal-600 max-w-2xl font-sans">
          A gentle reflection of your devotional walk. Continue growing at your own pace without pressure or artificial scorecards.
        </p>
      </div>

      {/* Gentle Spiritual Philosophy Banner */}
      <div className="mb-8 rounded-2xl border border-gold-300 bg-gold-50/70 p-5 shadow-soft-sm">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-serif text-sm font-bold text-gold-950">
              Grace Above Guilt
            </h3>
            <p className="text-xs text-charcoal-700 mt-1 leading-relaxed">
              In the Kingdom of God, your worth is anchored in Christ’s finished work on the cross, not in how many days in a row you have logged. We provide this dashboard as an encouraging mirror of your spiritual disciplines, celebrating every small step of grace.
            </p>
          </div>
        </div>
      </div>

      {/* Practice Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 mb-8">
        {practices.map((p) => {
          const Icon = p.icon;
          const count = getCount(p.type);
          return (
            <div
              key={p.type}
              className="rounded-2xl border border-parchment-300 bg-white p-5 shadow-soft-sm flex items-center justify-between"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-parchment-100 flex items-center justify-center text-charcoal-700">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-charcoal-900">
                    {p.name}
                  </h4>
                  <p className="text-[11px] text-charcoal-500 font-sans">{p.desc}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="font-mono text-xl font-bold text-charcoal-900 block">
                  {count}
                </span>
                <span className="text-[10px] text-charcoal-400 uppercase tracking-wider">
                  moments
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity Log */}
      <div className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm">
        <h3 className="font-serif text-base font-bold text-charcoal-900 mb-4 pb-2 border-b border-parchment-200">
          Recent Activity Timeline
        </h3>

        {loading ? (
          <p className="text-xs text-charcoal-400 italic py-4">Loading your journey...</p>
        ) : !data?.recent || data.recent.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-xs text-charcoal-500 italic mb-3">
              No recorded activities yet. As you pray, read Scripture, and journal, your moments of reflection will appear here.
            </p>
            <Link
              href="/bible"
              className="rounded-xl bg-charcoal-900 px-4 py-2 text-xs font-semibold text-white inline-block"
            >
              Read Today's Scripture
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {data.recent.map((log: any, idx: number) => (
              <div
                key={idx}
                className="flex items-center justify-between py-2 border-b border-parchment-100 last:border-0"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sage-600" />
                  <span className="text-xs font-medium text-charcoal-800 capitalize">
                    {log.activity_type.replace('_', ' ')}
                  </span>
                </div>
                <span className="text-[11px] text-charcoal-400 font-mono">
                  {new Date(log.completed_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

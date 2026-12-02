'use client';

import { useState, useEffect } from 'react';
import { 
  BookMarked, 
  Calendar, 
  CheckCircle, 
  ChevronRight, 
  BookOpen, 
  HelpCircle, 
  Heart, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import ScriptureCard from '@/components/chat/ScriptureCard';
import Link from 'next/link';

export default function StudyPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [sessions, setSessions] = useState<any[]>([]);
  const [activeDay, setActiveDay] = useState<number>(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/study')
      .then(res => res.json())
      .then(data => {
        if (data.plans && data.plans.length > 0) {
          setPlans(data.plans);
          loadPlanDetails(data.plans[0].id);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const loadPlanDetails = async (planId: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/study?planId=${planId}`);
      const data = await res.json();
      setSelectedPlan(data.plan);
      setSessions(data.sessions || []);
      setActiveDay(1);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const currentSession = sessions.find(s => s.day_number === activeDay) || sessions[0];

  return (
    <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-6 md:py-10">
      {/* Header */}
      <div className="mb-8 pb-4 border-b border-parchment-300">
        <div className="inline-flex items-center gap-2 rounded-full bg-parchment-200 px-3 py-1 text-xs font-semibold text-charcoal-700 mb-2 border border-parchment-300">
          <BookMarked className="w-3.5 h-3.5 text-gold-600" />
          <span>Bible Study Plans</span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-charcoal-900 tracking-tight">
          Structured Discipleship & Scripture Study
        </h1>
        <p className="mt-1 text-xs md:text-sm text-charcoal-600 max-w-2xl font-sans">
          Journey through curated studies complete with historical context, theological insights, reflection questions, and guided prayer.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plans List Column */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
            Available Study Plans
          </h3>

          <div className="space-y-2">
            {plans.map((p) => (
              <button
                key={p.id}
                onClick={() => loadPlanDetails(p.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all shadow-soft-sm ${
                  selectedPlan?.id === p.id
                    ? 'border-gold-400 bg-white ring-1 ring-gold-300'
                    : 'border-parchment-300 bg-white/70 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-serif font-bold text-sm text-charcoal-900">
                    {p.title}
                  </span>
                  <span className="rounded bg-parchment-200 px-2 py-0.5 text-[10px] font-bold text-charcoal-700">
                    {p.duration_days} Days
                  </span>
                </div>
                <p className="text-xs text-charcoal-500 line-clamp-2 leading-relaxed">
                  {p.description}
                </p>
              </button>
            ))}
          </div>

          {/* Days Progress Bar */}
          {selectedPlan && (
            <div className="rounded-2xl border border-parchment-300 bg-white p-4 shadow-soft-sm mt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-2">
                Study Days
              </span>
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: selectedPlan.duration_days }, (_, i) => i + 1).map((d) => (
                  <button
                    key={d}
                    onClick={() => setActiveDay(d)}
                    className={`w-9 h-9 rounded-xl text-xs font-bold transition flex items-center justify-center ${
                      activeDay === d
                        ? 'bg-charcoal-900 text-white shadow-soft-sm'
                        : sessions.some(s => s.day_number === d)
                        ? 'bg-parchment-200 text-charcoal-800 hover:bg-parchment-300'
                        : 'bg-parchment-100 text-charcoal-400 opacity-60'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Active Session Content Column */}
        <div className="lg:col-span-2">
          {currentSession ? (
            <div className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm space-y-6">
              {/* Day Header */}
              <div className="border-b border-parchment-200 pb-4">
                <div className="flex items-center gap-2 text-xs font-bold text-gold-700 uppercase tracking-wider mb-1">
                  <span>Day {currentSession.day_number} of {selectedPlan?.duration_days}</span>
                  <span>•</span>
                  <span>{currentSession.scripture_ref}</span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-charcoal-900">
                  {currentSession.title}
                </h2>
              </div>

              {/* Scripture Passage */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-2">
                  Scripture Reading
                </span>
                <ScriptureCard
                  reference={currentSession.scripture_ref}
                  text={currentSession.scripture_text || 'See Bible reference for full reading.'}
                />
              </div>

              {/* Context Notes */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-1.5 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-gold-600" />
                  <span>Biblical & Historical Context</span>
                </span>
                <p className="text-xs md:text-sm text-charcoal-700 leading-relaxed bg-parchment-50 p-4 rounded-xl border border-parchment-200">
                  {currentSession.context_notes}
                </p>
              </div>

              {/* Key Ideas */}
              {currentSession.key_ideas && currentSession.key_ideas.length > 0 && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-2">
                    Key Ideas to Hold
                  </span>
                  <ul className="space-y-1.5 pl-4 list-disc text-xs md:text-sm text-charcoal-800">
                    {currentSession.key_ideas.map((idea: string, i: number) => (
                      <li key={i}>{idea}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Reflection Questions */}
              {currentSession.reflection_questions && currentSession.reflection_questions.length > 0 && (
                <div className="rounded-xl border border-gold-200 bg-gold-50/50 p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-900 block mb-2 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-gold-600" />
                    <span>Reflection Questions</span>
                  </span>
                  <div className="space-y-2">
                    {currentSession.reflection_questions.map((q: string, i: number) => (
                      <p key={i} className="text-xs md:text-sm font-medium text-charcoal-800">
                        {i + 1}. {q}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Application & Prayer */}
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div className="p-4 rounded-xl bg-sage-50/70 border border-sage-200">
                  <span className="text-xs font-bold uppercase tracking-wider text-sage-900 block mb-1">
                    Daily Application
                  </span>
                  <p className="text-xs text-charcoal-700 leading-relaxed">
                    {currentSession.application}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-parchment-100 border border-parchment-300">
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal-900 block mb-1 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-sage-600" />
                    <span>Closing Prayer</span>
                  </span>
                  <p className="font-serif italic text-xs text-charcoal-700 leading-relaxed">
                    &ldquo;{currentSession.prayer}&rdquo;
                  </p>
                </div>
              </div>

              {/* Journal Prompt Link */}
              <div className="pt-4 border-t border-parchment-200 flex items-center justify-between">
                <Link
                  href={`/journal`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-800 hover:text-charcoal-900 transition"
                >
                  <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                  <span>Reflect & Journal on Today's Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-parchment-300 bg-white/60 p-12 text-center h-full flex flex-col items-center justify-center">
              <BookMarked className="w-10 h-10 text-charcoal-400 mb-2 opacity-50" />
              <p className="text-sm font-serif italic text-charcoal-600">
                Select a day to view its Scripture reading and reflection.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

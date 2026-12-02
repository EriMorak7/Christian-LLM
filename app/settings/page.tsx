'use client';

import { useState, useEffect } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  BookOpen, 
  Sliders, 
  Lock, 
  Info, 
  Check, 
  Trash2,
  Sparkles
} from 'lucide-react';
import { 
  TRADITIONS_METADATA, 
  ChristianTradition, 
  TheologyProfile, 
  DEFAULT_THEOLOGY_PROFILE 
} from '@/lib/theology/traditions';

export default function SettingsPage() {
  const [profile, setProfile] = useState<TheologyProfile>(DEFAULT_THEOLOGY_PROFILE);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/profile')
      .then(res => res.json())
      .then(data => {
        if (data.profile) setProfile(data.profile);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const traditions = Object.keys(TRADITIONS_METADATA) as ChristianTradition[];

  return (
    <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 md:py-12">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between pb-4 border-b border-parchment-300">
        <div>
          <h1 className="font-serif text-3xl font-bold text-charcoal-900 tracking-tight flex items-center gap-2">
            <Settings className="w-7 h-7 text-gold-600" />
            <span>Settings & Theology Profile</span>
          </h1>
          <p className="mt-1 text-xs md:text-sm text-charcoal-600 font-sans">
            Customize how GraceAI approaches theological questions, Scripture translations, and privacy.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 rounded-xl bg-charcoal-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-charcoal-800 disabled:opacity-40 transition shadow-soft-sm"
        >
          {saved ? (
            <>
              <Check className="w-4 h-4 text-sage-400" />
              <span>Saved!</span>
            </>
          ) : (
            <span>{saving ? 'Saving...' : 'Save Preferences'}</span>
          )}
        </button>
      </div>

      <div className="space-y-8">
        {/* 1. Theology Layer */}
        <section className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-parchment-200">
            <BookOpen className="w-4 h-4 text-gold-600" />
            <h2 className="font-serif text-lg font-bold text-charcoal-900">
              Theology Profile
            </h2>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-charcoal-600 block mb-2">
              Primary Christian Tradition
            </label>
            <p className="text-xs text-charcoal-500 mb-3">
              GraceAI adjusts theological explanations, doctrinal context, and terminology while always keeping Scripture authoritative.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {traditions.map((t) => {
                const meta = TRADITIONS_METADATA[t];
                const isSelected = profile.tradition === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setProfile({ ...profile, tradition: t })}
                    className={`text-left p-3.5 rounded-xl border transition ${
                      isSelected
                        ? 'border-gold-500 bg-gold-50/60 ring-1 ring-gold-400'
                        : 'border-parchment-200 hover:bg-parchment-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif font-bold text-xs text-charcoal-900">
                        {meta.name}
                      </span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-gold-600" />}
                    </div>
                    <p className="text-[11px] text-charcoal-600 line-clamp-2 leading-relaxed">
                      {meta.tagline}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggle: Show Denominational Differences */}
          <div className="pt-3 border-t border-parchment-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-charcoal-900 block">
                Show Denominational Perspectives
              </span>
              <span className="text-[11px] text-charcoal-500">
                When Christians differ on a doctrine (e.g. baptism, sign gifts), explain the major perspectives fairly.
              </span>
            </div>
            <input
              type="checkbox"
              checked={profile.showDenominationalDifferences}
              onChange={(e) => setProfile({ ...profile, showDenominationalDifferences: e.target.checked })}
              className="w-4 h-4 rounded text-gold-600 focus:ring-gold-400"
            />
          </div>

          {/* Response Style */}
          <div className="pt-3 border-t border-parchment-200">
            <label className="text-xs font-bold uppercase tracking-wider text-charcoal-600 block mb-2">
              Theological Response Style
            </label>
            <div className="flex gap-2">
              {(['concise', 'balanced', 'scholarly'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setProfile({ ...profile, theologicalResponseStyle: st })}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition ${
                    profile.theologicalResponseStyle === st
                      ? 'bg-charcoal-900 text-white font-bold'
                      : 'bg-parchment-100 hover:bg-parchment-200 text-charcoal-700'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Scripture & Translation */}
        <section className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-parchment-200">
            <Sliders className="w-4 h-4 text-gold-600" />
            <h2 className="font-serif text-lg font-bold text-charcoal-900">
              Bible Translation
            </h2>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-charcoal-600 block mb-1">
              Preferred Translation
            </label>
            <p className="text-xs text-charcoal-500 mb-2">
              GraceAI uses the public-domain World English Bible (WEB) by default to adhere to copyright laws without restricting accessibility.
            </p>
            <select
              value={profile.preferredBibleTranslation}
              onChange={(e) => setProfile({ ...profile, preferredBibleTranslation: e.target.value })}
              className="rounded-xl border border-parchment-300 p-2.5 text-xs text-charcoal-900 bg-parchment-50 focus:outline-none focus:border-gold-500"
            >
              <option value="WEB">World English Bible (WEB - Public Domain)</option>
              <option value="KJV">King James Version (KJV - Public Domain)</option>
              <option value="ESV">English Standard Version (ESV - API Ready)</option>
              <option value="NIV">New International Version (NIV - API Ready)</option>
            </select>
          </div>
        </section>

        {/* 3. Privacy & Data Controls */}
        <section className="rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-parchment-200">
            <Lock className="w-4 h-4 text-sage-600" />
            <h2 className="font-serif text-lg font-bold text-charcoal-900">
              Privacy & Data Ethics
            </h2>
          </div>

          <div className="space-y-2 text-xs text-charcoal-600 leading-relaxed">
            <p>
              • <strong>No Model Training:</strong> Your private conversations and personal spiritual journal entries are strictly private and never used to train public foundation models.
            </p>
            <p>
              • <strong>Confidentiality:</strong> Data is isolated to your profile in your secure local PostgreSQL database.
            </p>
          </div>
        </section>

        {/* 4. About GraceAI & Boundaries */}
        <section className="rounded-2xl border border-parchment-300 bg-parchment-50 p-6 shadow-soft-sm space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-parchment-200">
            <Info className="w-4 h-4 text-gold-600" />
            <h2 className="font-serif text-base font-bold text-charcoal-900">
              About GraceAI & Theological Safeguards
            </h2>
          </div>

          <div className="space-y-2 text-xs text-charcoal-600 leading-relaxed font-sans">
            <p>
              1. <strong>GraceAI is an artificial intelligence tool, not God:</strong> GraceAI will never claim divine authority, deliver personal prophecies, or say &ldquo;God told me to tell you.&rdquo;
            </p>
            <p>
              2. <strong>Not a replacement for the Church:</strong> GraceAI exists to support personal devotional life, not replace pastors, priests, Christian community, medical doctors, or licensed therapists.
            </p>
            <p>
              3. <strong>Always test against Scripture:</strong> Like the Bereans in Acts 17:11, always verify everything you read against the inspired Word of God.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  Search, 
  Lock, 
  BookOpen, 
  Check, 
  Heart,
  Calendar
} from 'lucide-react';
import ScriptureCard from '@/components/chat/ScriptureCard';

export default function JournalPage() {
  const [entries, setEntries] = useState<any[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async (query = '') => {
    setLoading(true);
    try {
      const url = query ? `/api/journal?q=${encodeURIComponent(query)}` : '/api/journal';
      const res = await fetch(url);
      const data = await res.json();
      setEntries(data.entries || []);
      if (data.entries && data.entries.length > 0 && !selectedEntry && !isCreating) {
        setSelectedEntry(data.entries[0]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setSaving(true);
    try {
      const res = await fetch('/api/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), content: content.trim() })
      });
      const data = await res.json();
      if (data.entry) {
        setEntries(prev => [data.entry, ...prev]);
        setSelectedEntry(data.entry);
        setIsCreating(false);
        setTitle('');
        setContent('');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this journal entry?')) return;
    try {
      await fetch(`/api/journal?id=${id}`, { method: 'DELETE' });
      setEntries(prev => prev.filter(e => e.id !== id));
      if (selectedEntry?.id === id) {
        setSelectedEntry(entries.find(e => e.id !== id) || null);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex-1 max-w-6xl mx-auto w-full px-4 py-6 md:py-8 flex flex-col h-screen">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-parchment-300">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-charcoal-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-gold-600" />
            <span>Private Spiritual Journal</span>
          </h1>
          <p className="text-xs text-charcoal-500 mt-0.5 flex items-center gap-1.5 font-sans">
            <Lock className="w-3.5 h-3.5 text-sage-600" />
            <span>Confidential & Private. Your journal entries are never used to train public AI models.</span>
          </p>
        </div>

        <button
          onClick={() => {
            setIsCreating(true);
            setSelectedEntry(null);
            setTitle('');
            setContent('');
          }}
          className="flex items-center gap-1.5 rounded-xl bg-charcoal-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-charcoal-800 transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Entry</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Entries List Column */}
        <div className="md:col-span-1 border border-parchment-300 rounded-2xl bg-white p-4 shadow-soft-sm flex flex-col">
          {/* Search */}
          <div className="relative mb-3">
            <Search className="w-3.5 h-3.5 text-charcoal-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                loadEntries(e.target.value);
              }}
              placeholder="Search entries..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-parchment-300 bg-parchment-50 focus:outline-none focus:border-gold-500"
            />
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {loading ? (
              <p className="text-xs text-charcoal-400 italic text-center py-6">Loading entries...</p>
            ) : entries.length === 0 ? (
              <p className="text-xs text-charcoal-400 italic text-center py-6">No journal entries yet. Click &ldquo;New Entry&rdquo; to begin.</p>
            ) : (
              entries.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => {
                    setSelectedEntry(entry);
                    setIsCreating(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition ${
                    selectedEntry?.id === entry.id
                      ? 'border-gold-400 bg-parchment-100/90 font-medium'
                      : 'border-parchment-200 hover:bg-parchment-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif font-bold text-xs text-charcoal-900 truncate">
                      {entry.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-charcoal-500 line-clamp-2">
                    {entry.content}
                  </p>
                </button>
              ))
            )}
          </div>
        </div>

        {/* View / Create Entry Column */}
        <div className="md:col-span-2 border border-parchment-300 rounded-2xl bg-white p-6 shadow-soft-sm flex flex-col overflow-y-auto">
          {isCreating ? (
            /* Creation Form */
            <form onSubmit={handleSaveEntry} className="flex-1 flex flex-col space-y-4">
              <h3 className="font-serif text-lg font-bold text-charcoal-900 pb-2 border-b border-parchment-200">
                Write a Spiritual Reflection
              </h3>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. A morning of gratitude, Wrestling with patience..."
                  className="w-full text-sm font-semibold rounded-xl border border-parchment-300 p-3 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="flex-1 flex flex-col">
                <label className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-1">
                  Your Reflection & Prayer
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Pour out your heart before the Lord. What are you grateful for? What are you learning from Scripture?"
                  rows={10}
                  className="w-full flex-1 text-sm rounded-xl border border-parchment-300 p-3 focus:outline-none focus:border-gold-500 font-serif leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-parchment-200">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-charcoal-600 hover:bg-parchment-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || !title.trim() || !content.trim()}
                  className="px-4 py-2 rounded-xl bg-charcoal-900 text-xs font-semibold text-white hover:bg-charcoal-800 disabled:opacity-40 transition"
                >
                  {saving ? 'Saving...' : 'Save & Receive Reflection'}
                </button>
              </div>
            </form>
          ) : selectedEntry ? (
            /* View Mode */
            <div className="space-y-6">
              <div className="flex items-start justify-between pb-3 border-b border-parchment-200">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-charcoal-900">
                    {selectedEntry.title}
                  </h2>
                  <div className="flex items-center gap-1.5 text-xs text-charcoal-400 mt-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {new Date(selectedEntry.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(selectedEntry.id)}
                  className="p-2 text-charcoal-400 hover:text-red-600 transition rounded-lg hover:bg-red-50"
                  title="Delete entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Journal Text */}
              <div className="font-serif text-sm md:text-base text-charcoal-800 whitespace-pre-wrap leading-relaxed bg-parchment-50/60 p-5 rounded-2xl border border-parchment-200">
                {selectedEntry.content}
              </div>

              {/* GraceAI Reflection Assistant */}
              {selectedEntry.ai_reflection && (
                <div className="rounded-2xl border border-gold-300 bg-gold-50/50 p-5">
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold text-gold-900 uppercase tracking-wider font-sans">
                    <Sparkles className="w-4 h-4 text-gold-600" />
                    <span>GraceAI Reflection Assistance</span>
                  </div>
                  <p className="text-xs md:text-sm text-charcoal-700 leading-relaxed font-sans">
                    {selectedEntry.ai_reflection}
                  </p>

                  {selectedEntry.scripture_references && selectedEntry.scripture_references.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gold-200/80">
                      <span className="text-[11px] font-bold text-gold-800 uppercase block mb-1">
                        Encouraging Scriptures:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedEntry.scripture_references.map((ref: string, i: number) => (
                          <span
                            key={i}
                            className="rounded bg-white px-2 py-0.5 text-xs font-medium text-gold-900 border border-gold-200"
                          >
                            {ref}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="py-20 text-center font-serif text-sm text-charcoal-400 italic">
              Select an entry on the left or create a new one to begin.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

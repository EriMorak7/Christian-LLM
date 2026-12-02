'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  MessageSquare, 
  Heart, 
  BookMarked,
  Sparkles
} from 'lucide-react';
import { BIBLE_BOOKS, BibleBook } from '@/lib/bible/books-metadata';

export default function BiblePage() {
  const router = useRouter();
  const [selectedBook, setSelectedBook] = useState<BibleBook>(BIBLE_BOOKS.find(b => b.name === 'Romans') || BIBLE_BOOKS[0]);
  const [selectedChapter, setSelectedChapter] = useState(8);
  const [verses, setVerses] = useState<{ book: string; chapter: number; verse: number; text: string; translation: string }[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [filterTestament, setFilterTestament] = useState<'ALL' | 'OT' | 'NT'>('NT');

  useEffect(() => {
    loadChapter(selectedBook.name, selectedChapter);
  }, [selectedBook, selectedChapter]);

  const loadChapter = async (bookName: string, chapter: number) => {
    setLoading(true);
    setSearchResults(null);
    try {
      const res = await fetch(`/api/bible/passage?book=${encodeURIComponent(bookName)}&chapter=${chapter}`);
      const data = await res.json();
      if (data.verses) {
        setVerses(data.verses);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/bible/search?q=${encodeURIComponent(searchQuery.trim())}&limit=20`);
      const data = await res.json();
      if (data.verses) {
        setSearchResults(data.verses);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (action: 'explain' | 'study' | 'pray', reference: string) => {
    let query = '';
    if (action === 'explain') query = `Explain ${reference} in its historical and biblical context.`;
    if (action === 'study') query = `Help me study ${reference}: key ideas, reflection questions, and practical application.`;
    if (action === 'pray') query = `Help me pray using ${reference}.`;

    router.push(`/chat?q=${encodeURIComponent(query)}`);
  };

  const filteredBooks = BIBLE_BOOKS.filter(b => {
    if (filterTestament === 'OT') return b.testament === 'OT';
    if (filterTestament === 'NT') return b.testament === 'NT';
    return true;
  });

  return (
    <div className="flex-1 flex flex-col max-w-6xl mx-auto w-full px-4 py-6 md:py-8">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-parchment-300">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-charcoal-900 flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-gold-600" />
            <span>Holy Scripture</span>
          </h1>
          <p className="text-xs md:text-sm text-charcoal-500 mt-1 font-sans">
            Read, search, and study the World English Bible (WEB - Public Domain).
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex items-center gap-2 max-w-md w-full">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic or passage (e.g. John 3:16, peace)..."
              className="w-full pl-9 pr-3 py-2 text-xs md:text-sm rounded-xl border border-parchment-300 bg-white focus:outline-none focus:border-gold-500 transition shadow-soft-sm"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-charcoal-900 px-4 py-2 text-xs font-semibold text-white hover:bg-charcoal-800 transition"
          >
            Search
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Book & Chapter Navigation Sidebar */}
        <div className="lg:col-span-1 rounded-2xl border border-parchment-300 bg-white p-4 shadow-soft-sm h-fit">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-parchment-200">
            <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
              Books
            </span>
            <div className="flex rounded-lg bg-parchment-100 p-0.5 text-[11px] font-medium text-charcoal-600">
              {(['ALL', 'OT', 'NT'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setFilterTestament(t)}
                  className={`px-2 py-0.5 rounded-md transition ${filterTestament === t ? 'bg-white font-bold text-charcoal-900 shadow-soft-sm' : ''}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Book List Dropdown / Scroll */}
          <div className="max-h-60 overflow-y-auto space-y-1 pr-1 mb-4">
            {filteredBooks.map((b) => (
              <button
                key={b.order}
                onClick={() => {
                  setSelectedBook(b);
                  setSelectedChapter(1);
                }}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                  selectedBook.order === b.order
                    ? 'bg-parchment-200 font-bold text-charcoal-900'
                    : 'text-charcoal-600 hover:bg-parchment-100'
                }`}
              >
                <span>{b.name}</span>
                <span className="text-[10px] text-charcoal-400">{b.totalChapters} ch</span>
              </button>
            ))}
          </div>

          {/* Chapter Selector */}
          <div className="pt-3 border-t border-parchment-200">
            <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block mb-2">
              Chapter in {selectedBook.name}
            </span>
            <div className="grid grid-cols-5 gap-1.5 max-h-40 overflow-y-auto pr-1">
              {Array.from({ length: selectedBook.totalChapters }, (_, i) => i + 1).map((ch) => (
                <button
                  key={ch}
                  onClick={() => setSelectedChapter(ch)}
                  className={`py-1.5 rounded-md text-xs font-medium text-center transition ${
                    selectedChapter === ch
                      ? 'bg-gold-500 text-white font-bold'
                      : 'bg-parchment-100 text-charcoal-700 hover:bg-parchment-200'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Verses Reader / Search Results View */}
        <div className="lg:col-span-3 rounded-2xl border border-parchment-300 bg-white p-6 shadow-soft-sm">
          {searchResults ? (
            /* Search Results View */
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-parchment-200">
                <h3 className="font-serif text-lg font-bold text-charcoal-900">
                  Search Results for &ldquo;{searchQuery}&rdquo; ({searchResults.length})
                </h3>
                <button
                  onClick={() => setSearchResults(null)}
                  className="text-xs text-gold-700 hover:underline font-semibold"
                >
                  Back to Chapter View
                </button>
              </div>

              {searchResults.length === 0 ? (
                <p className="text-xs text-charcoal-500 py-8 text-center italic">
                  No direct matches found. Try searching for related words or a specific book like &ldquo;Romans 8&rdquo;.
                </p>
              ) : (
                <div className="space-y-4">
                  {searchResults.map((v, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-parchment-50 border border-parchment-200">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-gold-800">
                          {v.book} {v.chapter}:{v.verse}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs">
                          <button
                            onClick={() => handleAction('explain', `${v.book} ${v.chapter}:${v.verse}`)}
                            className="px-2 py-0.5 rounded bg-parchment-200 hover:bg-parchment-300 text-charcoal-700 text-[11px]"
                          >
                            Explain
                          </button>
                          <button
                            onClick={() => handleAction('pray', `${v.book} ${v.chapter}:${v.verse}`)}
                            className="px-2 py-0.5 rounded bg-parchment-200 hover:bg-parchment-300 text-charcoal-700 text-[11px]"
                          >
                            Pray
                          </button>
                        </div>
                      </div>
                      <p className="font-serif text-sm text-charcoal-800 italic">
                        &ldquo;{v.text}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Standard Chapter Reader View */
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-parchment-200 gap-3">
                <div className="flex items-center gap-3">
                  <h2 className="font-serif text-2xl font-bold text-charcoal-900">
                    {selectedBook.name} {selectedChapter}
                  </h2>
                  <span className="rounded bg-parchment-200 px-2 py-0.5 text-xs text-charcoal-600 font-mono">
                    WEB
                  </span>
                </div>

                {/* Context Action Buttons for Current Chapter */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleAction('explain', `${selectedBook.name} ${selectedChapter}`)}
                    className="flex items-center gap-1 rounded-xl bg-parchment-100 hover:bg-parchment-200 border border-parchment-300 px-3 py-1.5 text-xs font-medium text-charcoal-800 transition"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-gold-600" />
                    <span>Explain</span>
                  </button>
                  <button
                    onClick={() => handleAction('study', `${selectedBook.name} ${selectedChapter}`)}
                    className="flex items-center gap-1 rounded-xl bg-parchment-100 hover:bg-parchment-200 border border-parchment-300 px-3 py-1.5 text-xs font-medium text-charcoal-800 transition"
                  >
                    <BookMarked className="w-3.5 h-3.5 text-charcoal-600" />
                    <span>Study</span>
                  </button>
                  <button
                    onClick={() => handleAction('pray', `${selectedBook.name} ${selectedChapter}`)}
                    className="flex items-center gap-1 rounded-xl bg-parchment-100 hover:bg-parchment-200 border border-parchment-300 px-3 py-1.5 text-xs font-medium text-charcoal-800 transition"
                  >
                    <Heart className="w-3.5 h-3.5 text-sage-600" />
                    <span>Pray</span>
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="py-12 text-center text-xs text-charcoal-400 font-serif italic">
                  Loading Scripture...
                </div>
              ) : verses.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm text-charcoal-600 font-serif italic mb-3">
                    Curated preview for {selectedBook.name} {selectedChapter}.
                  </p>
                  <button
                    onClick={() => handleAction('explain', `${selectedBook.name} ${selectedChapter}`)}
                    className="rounded-xl bg-charcoal-900 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Ask GraceAI to analyze {selectedBook.name} {selectedChapter}
                  </button>
                </div>
              ) : (
                <div className="space-y-3 font-serif text-base text-charcoal-800 leading-relaxed">
                  {verses.map((v) => (
                    <div key={v.verse} className="group hover:bg-parchment-50 p-1.5 rounded-lg transition flex items-start gap-2">
                      <sup className="text-xs font-sans font-bold text-gold-700 mt-1 select-none w-5 shrink-0 text-right">
                        {v.verse}
                      </sup>
                      <span className="flex-1">{v.text}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Prev / Next Chapter Footer */}
              <div className="mt-8 pt-4 border-t border-parchment-200 flex items-center justify-between">
                <button
                  disabled={selectedChapter <= 1}
                  onClick={() => setSelectedChapter(prev => prev - 1)}
                  className="flex items-center gap-1 text-xs font-medium text-charcoal-600 hover:text-charcoal-900 disabled:opacity-30 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Chapter</span>
                </button>
                <button
                  disabled={selectedChapter >= selectedBook.totalChapters}
                  onClick={() => setSelectedChapter(prev => prev + 1)}
                  className="flex items-center gap-1 text-xs font-medium text-charcoal-600 hover:text-charcoal-900 disabled:opacity-30 transition"
                >
                  <span>Next Chapter</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

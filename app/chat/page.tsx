'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Send, 
  Sparkles, 
  RotateCcw, 
  BookOpen, 
  Settings, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import MessageItem, { MessageData } from '@/components/chat/MessageItem';
import CrisisBanner from '@/components/safety/CrisisBanner';
import { TheologyProfile, DEFAULT_THEOLOGY_PROFILE } from '@/lib/theology/traditions';

function ChatContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q');

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<MessageData[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Welcome to **GraceAI**. I am here to help you study Scripture, explore Christian theology, pray, and reflect on faith.

Feel free to ask a question about a Bible passage, doctrine, or situation you are facing.

*Note: GraceAI is an AI study companion, not a pastor, counselor, or voice of direct divine revelation. Always test everything against Holy Scripture.*`,
      sources: [
        {
          type: 'scripture',
          reference: '1 Thessalonians 5:21 (WEB)',
          text: 'Test all things, and hold firmly that which is good.'
        }
      ],
      suggestedFollowups: [
        'What does the Bible say about anxiety?',
        'Explain the context of Romans 8:28',
        'How should Christians pray during hard times?'
      ]
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<TheologyProfile>(DEFAULT_THEOLOGY_PROFILE);
  const [safetyAlert, setSafetyAlert] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load user's profile
    fetch('/api/profile')
      .then(res => res.json())
      .then(data => {
        if (data.profile) setProfile(data.profile);
      })
      .catch(() => {});
  }, []);

  // Handle query parameter passed from home page
  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      handleSend(initialQuery.trim());
    }
  }, [initialQuery]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || loading) return;

    const userMessage: MessageData = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: textToSend.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: textToSend.trim(),
          theologyProfile: profile,
          conversationId: 'active-chat-session',
          history: messages.map(m => ({ role: m.role, content: m.content }))
        })
      });

      const data = await res.json();

      if (data.error) {
        setMessages(prev => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            content: `I encountered an unexpected issue: ${data.error}. Please try again.`
          }
        ]);
      } else {
        // Check for safety crisis alert
        if (data.safety && data.safety.requiresInterventionBanner) {
          setSafetyAlert(data.safety);
        }

        const assistantMessage: MessageData = {
          id: `asst-${Date.now()}`,
          role: 'assistant',
          content: data.answer,
          sources: data.sources,
          suggestedFollowups: data.suggestedFollowups,
          tradition: profile.tradition,
          provider: data.provider
        };

        setMessages(prev => [...prev, assistantMessage]);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: 'Unable to connect to GraceAI service. Please check your connection and try again.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
    if (lastUserMessage) {
      handleSend(lastUserMessage.content);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-screen max-w-4xl mx-auto w-full px-4 py-4 md:py-6">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-parchment-300">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-white font-serif font-bold text-sm">
            G
          </div>
          <div>
            <h2 className="font-serif font-bold text-charcoal-900 text-base">
              GraceAI Chat
            </h2>
            <div className="flex items-center gap-1.5 text-xs text-charcoal-500">
              <span>Theology:</span>
              <span className="font-semibold text-gold-700">{profile.tradition}</span>
              <span>•</span>
              <span>{profile.preferredBibleTranslation}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {messages.length > 2 && (
            <button
              onClick={handleRegenerate}
              disabled={loading}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-parchment-300 bg-white text-xs font-medium text-charcoal-700 hover:bg-parchment-200 transition"
              title="Regenerate response"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Regenerate</span>
            </button>
          )}
          <a
            href="/settings"
            className="p-1.5 rounded-lg border border-parchment-300 bg-white text-charcoal-600 hover:text-charcoal-900 transition"
            title="Configure theology profile"
          >
            <Settings className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Crisis Intervention Banner */}
      {safetyAlert && (
        <CrisisBanner
          title={safetyAlert.interventionTitle}
          message={safetyAlert.interventionMessage}
          resources={safetyAlert.recommendedResources}
        />
      )}

      {/* Messages Thread */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4">
        {messages.map((m) => (
          <MessageItem
            key={m.id}
            message={m}
            onFollowupClick={(followup) => handleSend(followup)}
          />
        ))}

        {loading && (
          <div className="flex items-center gap-3 text-xs text-charcoal-500 py-3 px-2">
            <div className="w-5 h-5 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
            <span className="font-serif italic">Searching Scripture & theological context...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box Bar */}
      <div className="pt-3 border-t border-parchment-300">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="relative flex items-center shadow-soft-sm rounded-2xl bg-white border border-parchment-300 focus-within:border-gold-500 focus-within:ring-2 focus-within:ring-gold-200 transition"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={`Ask GraceAI a question (viewed through ${profile.tradition})...`}
            rows={1}
            className="w-full bg-transparent px-4 py-3.5 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none resize-none max-h-32"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="mr-3 rounded-xl bg-charcoal-900 p-2.5 text-parchment-50 hover:bg-charcoal-800 disabled:opacity-40 transition"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="mt-2 text-center text-[11px] text-charcoal-400">
          GraceAI is a biblical study tool, not God or a pastor. Citations are verified against Scripture.
        </p>
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center font-serif text-sm text-charcoal-500 italic">Loading GraceAI chat...</div>}>
      <ChatContent />
    </Suspense>
  );
}

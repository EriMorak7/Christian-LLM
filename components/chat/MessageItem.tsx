'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Copy, Check, ThumbsUp, ThumbsDown, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import ScriptureCard from './ScriptureCard';
import clsx from 'clsx';

export interface MessageData {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: { type: 'scripture' | 'theology' | 'guideline'; reference: string; text: string }[];
  suggestedFollowups?: string[];
  tradition?: string;
  provider?: string;
}

interface MessageItemProps {
  message: MessageData;
  onFollowupClick?: (query: string) => void;
}

export default function MessageItem({ message, onFollowupClick }: MessageItemProps) {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);
  const [showSources, setShowSources] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={clsx('flex flex-col mb-6', isUser ? 'items-end' : 'items-start')}>
      {/* Sender Header */}
      <div className="flex items-center gap-2 mb-1.5 px-1 text-xs font-medium text-charcoal-500">
        {!isUser ? (
          <>
            <span className="font-serif font-bold text-gold-700">GraceAI</span>
            {message.tradition && (
              <span className="rounded-full bg-parchment-200 px-2 py-0.5 text-[10px] text-charcoal-700 font-sans border border-parchment-300">
                {message.tradition}
              </span>
            )}
          </>
        ) : (
          <span>You</span>
        )}
      </div>

      {/* Main Message Bubble */}
      <div
        className={clsx(
          'rounded-2xl px-5 py-4 max-w-3xl shadow-soft-sm text-sm leading-relaxed transition-all',
          isUser
            ? 'bg-charcoal-900 text-parchment-50 rounded-tr-none'
            : 'bg-white text-charcoal-800 border border-parchment-300 rounded-tl-none'
        )}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="prose prose-sm prose-charcoal max-w-none space-y-3 font-sans">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2: ({ node, ...props }) => (
                  <h2 className="font-serif text-base font-bold text-charcoal-900 mt-4 mb-2 border-b border-parchment-200 pb-1" {...props} />
                ),
                h3: ({ node, ...props }) => (
                  <h3 className="font-serif text-sm font-semibold text-charcoal-800 mt-3 mb-1.5" {...props} />
                ),
                blockquote: ({ node, ...props }) => (
                  <blockquote className="border-l-4 border-gold-400 bg-parchment-50/80 px-3 py-2 italic font-serif text-charcoal-700 rounded-r-lg my-2" {...props} />
                ),
                ul: ({ node, ...props }) => (
                  <ul className="list-disc pl-5 space-y-1 text-charcoal-700" {...props} />
                ),
                ol: ({ node, ...props }) => (
                  <ol className="list-decimal pl-5 space-y-1 text-charcoal-700" {...props} />
                ),
                p: ({ node, ...props }) => (
                  <p className="leading-relaxed text-charcoal-800" {...props} />
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}

        {/* Sources Accordion */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-4 pt-3 border-t border-parchment-200">
            <button
              onClick={() => setShowSources(!showSources)}
              className="flex items-center gap-1.5 text-xs font-semibold text-charcoal-600 hover:text-charcoal-900 transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-gold-600" />
              <span>Grounded in {message.sources.length} Scripture & Theological Citations</span>
              {showSources ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showSources && (
              <div className="mt-3 space-y-2">
                {message.sources.map((src, i) => (
                  <ScriptureCard key={i} reference={src.reference} text={src.text} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action Footer for Assistant */}
      {!isUser && (
        <div className="flex items-center gap-3 mt-2 px-1 text-xs text-charcoal-500">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 hover:text-charcoal-900 transition"
            title="Copy response"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-sage-600" />
                <span className="text-sage-700">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          <span className="text-parchment-400">•</span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setFeedback(feedback === 'up' ? null : 'up')}
              className={clsx('p-1 rounded hover:bg-parchment-200 transition', feedback === 'up' && 'text-sage-600')}
              title="Helpful"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setFeedback(feedback === 'down' ? null : 'down')}
              className={clsx('p-1 rounded hover:bg-parchment-200 transition', feedback === 'down' && 'text-red-500')}
              title="Not helpful"
            >
              <ThumbsDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Suggested Follow-up Questions */}
      {!isUser && message.suggestedFollowups && message.suggestedFollowups.length > 0 && onFollowupClick && (
        <div className="flex flex-wrap gap-2 mt-3 max-w-2xl">
          {message.suggestedFollowups.map((q, i) => (
            <button
              key={i}
              onClick={() => onFollowupClick(q)}
              className="rounded-full bg-parchment-200 hover:bg-parchment-300/80 px-3 py-1.5 text-xs text-charcoal-700 transition border border-parchment-300 font-medium text-left"
            >
              &ldquo;{q}&rdquo;
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

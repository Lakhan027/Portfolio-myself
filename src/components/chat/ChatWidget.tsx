'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, X, Maximize2, Minimize2, Send, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/types/portfolio';

export function ChatWidget() {
  const t = useTranslations('chat');
  const [open, setOpen]         = useState(false);
  const [fullscreen, setFs]     = useState(false);
  const [input, setInput]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'bot', text: t('welcome'), timestamp: Date.now() },
  ]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEnd = useRef<HTMLDivElement>(null);
  const inputRef    = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    setInput('');
    setShowSuggestions(false);
    setMessages((prev) => [...prev, { role: 'user', text, timestamp: Date.now() }]);
    setLoading(true);

    try {
      const history = messages.map((m) => ({ role: m.role === 'user' ? 'user' : 'model', text: m.text }));
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history }),
      });
      const data = await res.json() as { reply?: string; error?: string };
      setMessages((prev) => [...prev, { role: 'bot', text: data.reply ?? t('error'), timestamp: Date.now() }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'bot', text: t('error'), timestamp: Date.now() }]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = t.raw('suggestions') as string[];

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Chat window */}
      {open && (
        <div
          className={cn(
            'absolute bottom-16 left-0 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden transition-all',
            fullscreen
              ? 'fixed inset-4 bottom-4 left-4 right-4 rounded-2xl'
              : 'w-80 sm:w-96 h-[480px]',
          )}
          role="dialog"
          aria-label={t('title')}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-600 to-violet-700">
            <div className="flex items-center gap-2.5 text-white">
              <Bot size={18} />
              <div>
                <p className="text-sm font-bold">{t('title')}</p>
                <p className="text-xs text-white/70">{t('status')}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setFs((v) => !v)} aria-label="Toggle fullscreen" className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                {fullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
              <button onClick={() => setOpen(false)} aria-label={t('close')} className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto p-4 space-y-3"
            aria-live="polite"
            aria-label="Chat messages"
          >
            {messages.map((msg, i) => (
              <div key={i} className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                <div
                  className={cn(
                    'rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                    msg.role === 'user'
                      ? 'max-w-[80%] bg-blue-600 text-white rounded-br-sm'
                      : 'max-w-[95%] bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-sm',
                  )}
                >
                  {msg.role === 'user' ? msg.text : (
                    <span className="flex flex-col gap-1">
                      {msg.text.split('\n').map((line, li) => {
                        const trimmed = line.trim();
                        if (!trimmed) return null;
                        const isBullet = /^[-•]\s+/.test(trimmed);
                        const isNum   = /^\d+\.\s+/.test(trimmed);
                        if (isBullet || isNum) {
                          return (
                            <span key={li} className="flex gap-2">
                              <span className="mt-0.5 shrink-0 w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 self-start mt-[6px]" />
                              <span>{trimmed.replace(/^[-•\d.]+\s+/, '')}</span>
                            </span>
                          );
                        }
                        return <span key={li}>{trimmed}</span>;
                      })}
                    </span>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEnd} />
          </div>

          {/* Suggestions */}
          {showSuggestions && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {suggestions.map((s) => (
                <button key={s} onClick={() => send(s)} className="px-3 py-1 text-xs rounded-full border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="px-3 pb-3 flex gap-2 border-t border-slate-200 dark:border-slate-700 pt-3">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send(input)}
              placeholder={t('placeholder')}
              className="flex-1 px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || loading}
              aria-label="Send"
              className="w-9 h-9 flex items-center justify-center bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
            >
              {loading ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
            </button>
          </div>
        </div>
      )}

      {/* Bubble */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={t('open')}
        aria-expanded={open}
        aria-controls="chat-window"
        className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-violet-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
      >
        {open ? <X size={22} /> : <Bot size={22} />}
      </button>
    </div>
  );
}

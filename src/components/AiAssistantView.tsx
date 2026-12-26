import { useState } from 'react';
import { Send, Sparkles, TriangleAlert } from 'lucide-react';
import { optionalAuthFetch } from '../lib/firebase';
import { CelestialCanvas } from './CelestialCanvas';
import type { Lang } from '../types';

interface AiAssistantViewProps {
  lang: Lang;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  error?: boolean;
}

const SUGGESTIONS_FA = [
  'ریشه تاریخی چشم‌زخم در ایران و ترکیه چه تفاوتی دارد؟',
  'تعبیر نمادین دیدن پرواز و سقوط در خواب چیست؟',
  'معنی کلی کارت‌های «برج» و «ستاره» در تاروت چیست؟',
  'تفاوت فال حافظ و استخاره در فرهنگ ایرانی چیست؟',
];

const SUGGESTIONS_EN = [
  'How do evil-eye traditions differ between Iran and Turkey?',
  'What does dreaming of flying symbolize culturally?',
  'Compare The Tower and The Star in Major Arcana tarot.',
  'How is Hafez poetry reading different from Istikhara?',
];

export function AiAssistantView({ lang }: AiAssistantViewProps) {
  const isFa = lang === 'fa';
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionKey] = useState(() => `falgir-${Date.now()}`);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', content: text }]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await optionalAuthFetch('/api/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ message: text, sessionKey, lang }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            content:
              data.error ||
              (isFa
                ? 'پاسخی از سرویس هوشمند دریافت نشد.'
                : 'The AI service did not return a response.'),
            error: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', content: data.reply || '' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          content: isFa
            ? 'ارتباط با سرور برقرار نشد. لطفاً لحظه‌ای بعد دوباره امتحان کنید.'
            : 'Could not reach the server. Please try again shortly.',
          error: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = isFa ? SUGGESTIONS_FA : SUGGESTIONS_EN;

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={45} />
      <div className="relative mx-auto max-w-[960px] px-6 py-12 lg:py-16">
        <div className="border-b border-[#D6B36A]/25 pb-7">
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#D6B36A]">
            <Sparkles className="h-4 w-4" />
            <span>{isFa ? 'راهنمای هوشمند نمادها و فرهنگ عامه' : 'AI GUIDE FOR SYMBOLS & FOLKLORE'}</span>
          </div>
          <h1 className="mt-2.5 font-poetry text-4xl font-bold text-[#F5EFE4] lg:text-5xl">
            FALGIR AI
          </h1>
          <p className="mt-3 text-sm leading-8 text-[#9BA5B8]">
            {isFa
              ? 'پاسخ‌ها از سرور امن فالگیر دریافت می‌شوند و هرگز ادعای پیش‌بینی قطعی آینده یا فتوای مذهبی ندارند.'
              : 'Responses are served securely from the backend and never claim fixed future predictions.'}
          </p>
        </div>

        <div className="obsidian-panel mt-8 overflow-hidden">
          <div className="min-h-[380px] max-h-[520px] space-y-4 overflow-y-auto p-6">
            {messages.length === 0 ? (
              <div className="py-8">
                <p className="text-center text-sm font-medium text-[#F0DCA7]">
                  {isFa ? 'پرسشی را انتخاب کنید یا سؤال خود را بنویسید:' : 'Pick a prompt or ask your own question:'}
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {suggestions.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="border border-[#D6B36A]/25 bg-[#080D1A]/80 p-4 text-start text-xs leading-7 text-[#F5EFE4]/90 transition-colors hover:border-[#D6B36A] hover:text-[#F0DCA7]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[85%] px-5 py-3.5 text-sm leading-8 ${
                      msg.role === 'user'
                        ? 'bg-[#D6B36A] font-medium text-[#080D1A]'
                        : msg.error
                          ? 'border border-[#F59E0B]/40 bg-[#451A03]/45 text-[#FDE68A]'
                          : 'border border-[#D6B36A]/25 bg-[#080D1A] text-[#F5EFE4]'
                    }`}
                  >
                    {msg.error ? (
                      <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold">
                        <TriangleAlert className="h-4 w-4 shrink-0" />
                        <span>{isFa ? 'پیام واقعی سرور' : 'Service Notice'}</span>
                      </div>
                    ) : null}
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))
            )}
            {isLoading ? (
              <div className="flex justify-end">
                <div className="border border-[#D6B36A]/20 bg-[#080D1A] px-5 py-3 text-xs text-[#F0DCA7]">
                  {isFa ? 'در حال دریافت پاسخ...' : 'Thinking...'}
                </div>
              </div>
            ) : null}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex flex-col gap-3 border-t border-[#D6B36A]/20 bg-[#080D1A]/85 p-4 sm:flex-row"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isFa
                  ? 'پرسش درباره خواب، نماد، تاروت یا تاریخچه باورها...'
                  : 'Ask about dreams, symbols, tarot, or folklore...'
              }
              className="min-h-[48px] flex-1 border border-[#D6B36A]/30 bg-[#0D1526] px-4 text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8]/65 focus:border-[#F0DCA7] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-gradient-to-l from-[#D6B36A] to-[#F0DCA7] px-7 text-sm font-bold text-[#080D1A] hover:opacity-95 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {isFa ? 'ارسال' : 'Send'}
            </button>
          </form>
        </div>

        <p className="mt-4 text-xs leading-6 text-[#9BA5B8]">
          {isFa
            ? 'شفافیت: در صورت نبود کلید GEMINI_API_KEY در سرور، خطای واقعی نمایش داده می‌شود و هیچ پاسخ ساختگی جایگزین آن نخواهد شد.'
            : 'Transparency: If the server AI key is unconfigured, the real error is shown without simulated replies.'}
        </p>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const AuliaAiView: React.FC = () => {
  const { state, sendChatMessage, t } = useApp();
  const [input, setInput] = useState('');

  const quickPrompts = [
    t.ai.prompt1,
    t.ai.prompt2,
    t.ai.prompt3,
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendChatMessage(input.trim());
    setInput('');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
          ACADEMIC ASSISTANT
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1 flex items-center gap-2">
          <span>{t.ai.title}</span>
        </h1>
        <p className="text-xs text-[#8f7d8a] mt-1">
          {t.ai.subtitle}
        </p>
      </div>

      {/* Free Tier & Transparency Notice */}
      <div className="p-4 rounded-2xl bg-[#fff6fa] border border-[#f0dbe5] text-xs text-[#946f81] flex items-start gap-3">
        <svg className="w-4 h-4 text-[#b34e77] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
        <div className="leading-relaxed">
          <b>{t.ai.freeBadge}:</b> {t.ai.zeroCostNotice} {t.ai.privacyConsentRequired}
        </div>
      </div>

      {/* Chat History Box */}
      <div className="bg-white rounded-3xl border border-[#f0e5eb] shadow-card p-6 flex flex-col h-[480px]">
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {state.chatHistory.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-[#fae6ee] text-[#b34e77] flex items-center justify-center text-xs font-extrabold flex-shrink-0">
                    AI
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed whitespace-pre-line shadow-xs ${
                    isUser
                      ? 'bg-[#d46e97] text-white rounded-tr-none'
                      : 'bg-[#fffafc] border border-[#f5edf1] text-[#433343] rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Prompts */}
        <div className="pt-3 border-t border-[#f6edf1] flex flex-wrap items-center gap-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => sendChatMessage(prompt)}
              className="px-3 py-1.5 rounded-full bg-[#fdf2f7] hover:bg-[#fae6ee] text-[#b34e77] text-[11px] font-bold border border-[#f6dce7] transition-colors text-left"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="pt-2 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.ai.inputPlaceholder}
            className="flex-1 px-4 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm"
          >
            {t.ai.send}
          </button>
        </form>
      </div>
    </div>
  );
};

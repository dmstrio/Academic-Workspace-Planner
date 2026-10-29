import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const AuliaAiView: React.FC = () => {
  const { state, sendChatMessage } = useApp();
  const [input, setInput] = useState('');

  const quickPrompts = [
    'Rekomendasi prioritas tugas terdekat',
    'Jadwal kuliah aktif minggu ini',
    'Berapa total waktu fokus belajarku?',
    'Tips manajemen waktu kuliah dan presentasi',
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
          <span>Aulia AI</span> <span className="text-[#d46e97]">✨</span>
        </h1>
        <p className="text-xs text-[#8f7d8a] mt-1">
          Asisten pintar untuk perencanaan akademik, prioritas tugas, dan tips belajar.
        </p>
      </div>

      {/* Free Tier & Transparency Notice */}
      <div className="p-4 rounded-2xl bg-[#fff6fa] border border-[#f0dbe5] text-xs text-[#946f81] flex items-start gap-3">
        <span className="text-base">🌸</span>
        <div className="leading-relaxed">
          <b>Transparansi Integrasi:</b> Saat ini Aulia AI berjalan dalam <b>Mode Simulasi Cerdas Lokal</b> yang membaca data aktif tugas dan jadwalmu.
          Integrasi model langsung ke <b>Gemini Free Tier API</b> dijadwalkan pada Milestone M7 dengan persetujuan privasi penuh.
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
                    ✨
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
        <div className="pt-4 border-t border-[#f6edf1] flex items-center gap-2 overflow-x-auto pb-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => sendChatMessage(prompt)}
              className="px-3 py-1.5 rounded-full bg-[#fdf2f7] hover:bg-[#fae6ee] text-[#b34e77] text-[11px] font-bold whitespace-nowrap border border-[#f6dce7] transition-colors"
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
            placeholder="Tanyakan jadwal, tugas, atau saran belajar..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm"
          >
            Kirim
          </button>
        </form>
      </div>
    </div>
  );
};

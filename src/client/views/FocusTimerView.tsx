import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

export const FocusTimerView: React.FC = () => {
  const { state, logFocusSession, t } = useApp();
  const [mode, setMode] = useState<'focus' | 'short' | 'long'>('focus');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionCompletedAlert, setSessionCompletedAlert] = useState(false);
  const timerRef = useRef<number | null>(null);

  const presets = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60,
  };

  const playGentleChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.2);
    } catch {
      // AudioContext unavailable or autoplay blocked
    }
  };

  const handleSelectMode = (newMode: 'focus' | 'short' | 'long') => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(presets[newMode]);
    setSessionCompletedAlert(false);
  };

  useEffect(() => {
    if (isRunning) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(timerRef.current!);
            setIsRunning(false);
            playGentleChime();
            setSessionCompletedAlert(true);
            if (mode === 'focus') {
              logFocusSession(25);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [isRunning, mode, logFocusSession]);

  const toggleTimer = () => {
    setIsRunning((prev) => !prev);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(presets[mode]);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const totalMinutes = state.focusLogs.reduce((acc, curr) => acc + curr.minutes, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
          DEEP WORK & PRODUCTIVITY
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
          {t.focus.title}
        </h1>
        <p className="text-xs text-[#8f7d8a] mt-1">
          {t.focus.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Timer Display */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-[#f0e5eb] shadow-card flex flex-col items-center justify-center text-center space-y-6">
          {/* Mode Selector */}
          <div className="flex p-1 bg-[#f7eff3] rounded-2xl border border-[#eedfe5]">
            <button
              onClick={() => handleSelectMode('focus')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                mode === 'focus' ? 'bg-white text-[#ab5176] shadow-xs' : 'text-[#a28b98]'
              }`}
            >
              {t.focus.modeFocus} (25m)
            </button>
            <button
              onClick={() => handleSelectMode('short')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                mode === 'short' ? 'bg-white text-[#ab5176] shadow-xs' : 'text-[#a28b98]'
              }`}
            >
              {t.focus.modeShortBreak} (5m)
            </button>
            <button
              onClick={() => handleSelectMode('long')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                mode === 'long' ? 'bg-white text-[#ab5176] shadow-xs' : 'text-[#a28b98]'
              }`}
            >
              {t.focus.modeLongBreak} (15m)
            </button>
          </div>

          {/* Session Completed Alert */}
          {sessionCompletedAlert && (
            <div className="w-full p-4 rounded-2xl bg-[#eaf7f1] border border-[#a2dfc8] text-[#2c7a5f] text-xs font-bold text-center animate-fade-in shadow-xs">
              {t.focus.sessionLoggedAlert}
            </div>
          )}

          {/* Clock Circle */}
          <div className="w-64 h-64 rounded-full border-8 border-[#f1d6e3] bg-[#fffafc] shadow-inner flex flex-col items-center justify-center relative">
            <span className="text-6xl font-extrabold tracking-tight text-[#433343]">
              {timeFormatted}
            </span>
            <span className="text-xs font-bold text-[#ca7595] mt-1 capitalize">
              {mode === 'focus' ? 'Study Time' : 'Rest Time'}
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTimer}
              className={`px-8 py-3 rounded-2xl text-white font-extrabold text-sm transition-transform active:scale-95 shadow-md ${
                isRunning ? 'bg-[#974a6b]' : 'bg-[#d46e97] hover:bg-[#aa456d]'
              }`}
            >
              {isRunning ? t.focus.pause : t.focus.start}
            </button>
            <button
              onClick={resetTimer}
              className="p-3 rounded-2xl border border-[#ead7e0] text-[#a65b78] hover:bg-[#fff4f8] transition-colors"
              title={t.focus.reset}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats & Session History */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
            <h3 className="text-sm font-extrabold text-[#433343]">{t.insights.statFocusHours}</h3>
            <div className="text-3xl font-extrabold text-[#b34e77]">
              {t.focus.totalMinutes.replace('{min}', String(totalMinutes))}
            </div>
            <p className="text-xs text-[#8f7d8a]">
              {state.focusLogs.length} {t.focus.sessionsCompletedToday.toLowerCase()}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#bb7593]">
              {t.focus.sessionsCompletedToday}
            </h4>
            <div className="divide-y divide-[#f6edf1] max-h-60 overflow-y-auto pr-1">
              {state.focusLogs.map((log) => (
                <div key={log.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="font-bold text-[#433343]">
                    {t.focus.modeFocus} ({log.minutes}m)
                  </div>
                  <div className="text-[11px] text-[#8f7d8a]">{log.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

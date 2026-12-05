import React, { useState } from 'react';
import { Brand } from './Brand';

interface LockScreenProps {
  expectedPin: string;
  onUnlock: () => void;
  language: 'id' | 'en';
}

export const LockScreen: React.FC<LockScreenProps> = ({
  expectedPin,
  onUnlock,
  language,
}) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === expectedPin) {
      setError(false);
      onUnlock();
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#fcfafb] flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl border border-[#f0e5eb] shadow-card p-8 space-y-6 text-center">
        <div className="flex justify-center">
          <Brand />
        </div>

        <div className="space-y-1">
          <h1 className="text-lg font-extrabold text-[#433343]">
            {language === 'id' ? 'Akses Terkunci' : 'Workspace Locked'}
          </h1>
          <p className="text-xs text-[#8f7d8a]">
            {language === 'id'
              ? 'Masukkan PIN akses pribadi untuk membuka ruang akademik.'
              : 'Enter your private access PIN to unlock the academic workspace.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            inputMode="numeric"
            maxLength={6}
            value={pin}
            onChange={(e) => {
              setPin(e.target.value.replace(/\D/g, ''));
              setError(false);
            }}
            placeholder="••••"
            autoFocus
            className="w-full text-center tracking-[0.5em] text-lg font-extrabold px-4 py-3 rounded-xl border border-[#e9dfe5] focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
          />

          {error && (
            <p className="text-xs font-bold text-[#c75f6a]">
              {language === 'id' ? 'PIN tidak sesuai. Silakan coba lagi.' : 'Incorrect PIN. Please try again.'}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-colors shadow-sm"
          >
            {language === 'id' ? 'Buka Workspace' : 'Unlock Workspace'}
          </button>
        </form>
      </div>
    </div>
  );
};

import React, { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { isSupabaseConfigured } from '../lib/supabase';

export const SettingsView: React.FC = () => {
  const { state, updateSettings, resetToDefault, importState, language, setLanguage, t } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(state, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aulias-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(language === 'id' ? 'File cadangan JSON berhasil diunduh!' : 'JSON backup file exported successfully!');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        const success = importState(parsed);
        if (success) {
          showToast(t.settings.importSuccess);
        } else {
          alert(t.settings.importError);
        }
      } catch {
        alert(t.settings.importError);
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
          PREFERENCES & BACKUP
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
          {t.settings.title}
        </h1>
        <p className="text-xs text-[#8f7d8a] mt-1">
          {t.settings.subtitle}
        </p>
      </div>

      {/* Language Selection Card */}
      <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
        <div>
          <h3 className="text-sm font-extrabold text-[#433343]">{t.settings.languageTitle}</h3>
          <p className="text-xs text-[#8f7d8a] mt-0.5">{t.settings.languageDesc}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            onClick={() => setLanguage('id')}
            className={`flex items-center justify-between p-4 rounded-2xl border text-left transition-all ${
              language === 'id'
                ? 'border-[#d46e97] bg-[#fff6fa] shadow-xs'
                : 'border-[#ede4ea] hover:bg-[#faf7f9]'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-[#fae6ee] text-[#b34e77] font-extrabold text-xs flex items-center justify-center">ID</span>
              <div>
                <div className="text-xs font-extrabold text-[#433343]">Bahasa Indonesia</div>
                <div className="text-[11px] text-[#8f7d8a]">Tampilan dalam Bahasa Indonesia</div>
              </div>
            </div>
            {language === 'id' && (
              <span className="w-5 h-5 rounded-full bg-[#d46e97] text-white flex items-center justify-center text-xs">
                ✓
              </span>
            )}
          </button>

          <button
            onClick={() => setLanguage('en')}
            className={`flex items-center justify-between p-4 rounded-2xl border text-left transition-all ${
              language === 'en'
                ? 'border-[#d46e97] bg-[#fff6fa] shadow-xs'
                : 'border-[#ede4ea] hover:bg-[#faf7f9]'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-[#fae6ee] text-[#b34e77] font-extrabold text-xs flex items-center justify-center">EN</span>
              <div>
                <div className="text-xs font-extrabold text-[#433343]">English (US/UK)</div>
                <div className="text-[11px] text-[#8f7d8a]">Display in English language</div>
              </div>
            </div>
            {language === 'en' && (
              <span className="w-5 h-5 rounded-full bg-[#d46e97] text-white flex items-center justify-center text-xs">
                ✓
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Profile Section */}
      <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
        <h3 className="text-sm font-extrabold text-[#433343]">{t.settings.profileTitle}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-[#433343] mb-1">{t.settings.name}</label>
            <input
              type="text"
              value={state.settings.userName}
              onChange={(e) => updateSettings({ userName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#433343] mb-1">{t.settings.email}</label>
            <input
              type="email"
              value={state.settings.userEmail}
              onChange={(e) => updateSettings({ userEmail: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#433343] mb-1">{t.settings.semester}</label>
            <input
              type="text"
              value={state.settings.semester}
              onChange={(e) => updateSettings({ semester: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#433343] mb-1">{t.settings.timezone}</label>
            <input
              type="text"
              disabled
              value={state.settings.timezone}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs bg-[#faf7f9] text-[#8f7d8a]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold text-[#433343] mb-1">
              {language === 'id' ? 'PIN Keamanan Akses (Opsional, 4-6 digit)' : 'Private Access PIN (Optional, 4-6 digits)'}
            </label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={state.settings.accessPin || ''}
              onChange={(e) => updateSettings({ accessPin: e.target.value.replace(/\D/g, '') })}
              placeholder={language === 'id' ? 'Kosongkan jika tidak ingin menggunakan PIN' : 'Leave blank to disable PIN lock'}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
            />
          </div>
        </div>
      </div>

      {/* Integrations Status Card */}
      <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
        <h3 className="text-sm font-extrabold text-[#433343]">{t.settings.integrationsTitle}</h3>
        <div className="divide-y divide-[#f6edf1] text-xs">
          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="font-bold text-[#433343]">
                {language === 'id' ? 'Cloud Database (Supabase)' : 'Cloud Database (Supabase)'}
              </div>
              <div className="text-[11px] text-[#8f7d8a]">
                {language === 'id'
                  ? 'Menyimpan seluruh data akademik secara otomatis di cloud'
                  : 'Automatically syncs all academic data to the cloud'}
              </div>
            </div>
            <span
              className={`self-start sm:self-auto px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                isSupabaseConfigured ? 'bg-[#eaf7f1] text-[#348b6d]' : 'bg-[#fff2e1] text-[#b97a37]'
              }`}
            >
              {isSupabaseConfigured ? t.common.connectedBadge : t.common.pendingBadge}
            </span>
          </div>

          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="font-bold text-[#433343]">{t.settings.driveStatus}</div>
              <div className="text-[11px] text-[#8f7d8a]">{t.settings.driveStatusSub}</div>
            </div>
            <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#eaf7f1] text-[#348b6d]">
              {t.common.connectedBadge}
            </span>
          </div>

          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="font-bold text-[#433343]">{t.settings.calStatus}</div>
              <div className="text-[11px] text-[#8f7d8a]">{t.settings.calStatusSub}</div>
            </div>
            <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#eaf7f1] text-[#348b6d]">
              {t.common.readyBadge}
            </span>
          </div>
        </div>
      </div>

      {/* Backup and Data Reset */}
      <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
        <h3 className="text-sm font-extrabold text-[#433343]">{t.settings.backupTitle}</h3>
        <p className="text-xs text-[#8f7d8a]">
          {t.settings.backupDesc}
        </p>
        {toastMessage && (
          <div className="p-3.5 rounded-2xl bg-[#eaf7f1] border border-[#a2dfc8] text-[#2c7a5f] text-xs font-bold flex items-center gap-2 animate-fade-in shadow-xs">
            <span>{toastMessage}</span>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExportJSON}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#ead7e0] text-[#a65b78] text-xs font-bold hover:bg-[#fff4f8] transition-colors shadow-xs flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            <span>{t.settings.exportJson}</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#d2c2cc] text-[#715064] text-xs font-bold hover:bg-[#faf7f9] transition-colors shadow-xs flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
            </svg>
            <span>{t.settings.importJson}</span>
          </button>

          <button
            onClick={() => {
              if (confirm(t.settings.resetConfirm)) {
                resetToDefault();
                showToast(language === 'id' ? 'Data berhasil direset ke setelan awal.' : 'Data restored to defaults.');
              }
            }}
            className="px-4 py-2.5 rounded-xl border border-[#ffd2d9] text-[#c75f6a] bg-[#fff0f1] text-xs font-bold hover:bg-[#ffe6ea] transition-colors shadow-xs"
          >
            {t.settings.resetData}
          </button>
        </div>
      </div>
    </div>
  );
};

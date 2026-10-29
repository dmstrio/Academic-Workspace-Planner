import React from 'react';
import { useApp } from '../context/AppContext';

export const SettingsView: React.FC = () => {
  const { state, updateSettings, resetToDefault } = useApp();

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(state, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aulias-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
          PREFERENCES & BACKUP
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
          Settings
        </h1>
        <p className="text-xs text-[#8f7d8a] mt-1">
          Pengaturan profil akademik, waktu pengingat, dan cadangan data.
        </p>
      </div>

      {/* Profile Section */}
      <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
        <h3 className="text-sm font-extrabold text-[#433343]">Profil Pengguna</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-[#433343] mb-1">Nama Tampilan</label>
            <input
              type="text"
              value={state.settings.userName}
              onChange={(e) => updateSettings({ userName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#433343] mb-1">Email</label>
            <input
              type="email"
              value={state.settings.userEmail}
              onChange={(e) => updateSettings({ userEmail: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#433343] mb-1">Semester Aktif</label>
            <input
              type="text"
              value={state.settings.semester}
              onChange={(e) => updateSettings({ semester: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#433343] mb-1">Zona Waktu</label>
            <input
              type="text"
              disabled
              value={state.settings.timezone}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs bg-[#faf7f9] text-[#8f7d8a]"
            />
          </div>
        </div>
      </div>

      {/* Integrations Status Card */}
      <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
        <h3 className="text-sm font-extrabold text-[#433343]">Status Integrasi Layanan</h3>
        <div className="divide-y divide-[#f6edf1] text-xs">
          <div className="py-3 flex items-center justify-between">
            <div>
              <div className="font-bold text-[#433343]">Google Drive (Penyimpanan Berkas)</div>
              <div className="text-[11px] text-[#8f7d8a]">Mode Tautan Langsung (Nol Biaya Server)</div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#eaf7f1] text-[#348b6d]">
              Aktif (Link Mode)
            </span>
          </div>

          <div className="py-3 flex items-center justify-between">
            <div>
              <div className="font-bold text-[#433343]">Google Calendar Sync</div>
              <div className="text-[11px] text-[#8f7d8a]">Ekspor .ICS Manual Tersedia</div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#fff2e1] text-[#b97a37]">
              Pending OAuth (M7)
            </span>
          </div>

          <div className="py-3 flex items-center justify-between">
            <div>
              <div className="font-bold text-[#433343]">Gemini AI Assistant</div>
              <div className="text-[11px] text-[#8f7d8a]">Mode Simulasi Cerdas Terverifikasi</div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#faedf3] text-[#ad5278]">
              Free Tier Ready
            </span>
          </div>
        </div>
      </div>

      {/* Backup and Data Reset */}
      <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
        <h3 className="text-sm font-extrabold text-[#433343]">Portabilitas & Manajemen Data</h3>
        <p className="text-xs text-[#8f7d8a]">
          Unduh seluruh data akademik dalam format JSON atau reset ke data awal.
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportJSON}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#ead7e0] text-[#a65b78] text-xs font-bold hover:bg-[#fff4f8] transition-colors shadow-xs flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            <span>Ekspor Cadangan JSON</span>
          </button>
          <button
            onClick={() => {
              if (confirm('Apakah kamu yakin ingin mengembalikan semua data ke setelan awal?')) {
                resetToDefault();
              }
            }}
            className="px-4 py-2.5 rounded-xl border border-[#ffd2d9] text-[#c75f6a] bg-[#fff0f1] text-xs font-bold hover:bg-[#ffe6ea] transition-colors shadow-xs"
          >
            Reset Data Demo
          </button>
        </div>
      </div>
    </div>
  );
};

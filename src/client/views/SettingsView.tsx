import React, { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { isSupabaseConfigured } from '../lib/supabase';

export const SettingsView: React.FC = () => {
  const { state, updateSettings, resetToDefault, importState, language, setLanguage, t } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState<boolean>(false);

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
                {language === 'id' ? 'Cloud Database & Storage (Supabase)' : 'Cloud Database & Storage (Supabase)'}
              </div>
              <div className="text-[11px] text-[#8f7d8a]">
                {language === 'id'
                  ? 'Menyimpan seluruh data akademik dan berkas materi secara otomatis di cloud'
                  : 'Automatically syncs all academic data and course files to the cloud'}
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

      {/* System User Guide / Buku Panduan */}
      <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-extrabold text-[#433343]">
              {language === 'id' ? 'Buku Panduan Penggunaan Sistem' : 'System User Guide'}
            </h3>
            <p className="text-xs text-[#8f7d8a] mt-0.5">
              {language === 'id'
                ? 'Penjelasan tujuan sistem, fungsi setiap menu, dan panduan penggunaan sehari-hari.'
                : 'Overview of system goals, feature functions, and daily workflow instructions.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setGuideOpen((v) => !v)}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[#faedf3] text-[#ad5278] text-xs font-bold hover:bg-[#f6dce7] transition-colors"
          >
            {guideOpen
              ? language === 'id'
                ? 'Tutup Panduan'
                : 'Close Guide'
              : language === 'id'
                ? 'Buka Panduan'
                : 'Open Guide'}
          </button>
        </div>

        {guideOpen && (
          <div className="pt-3 border-t border-[#f6edf1] space-y-5 text-xs text-[#433343] leading-relaxed">
            {/* Target & Tujuan */}
            <div className="p-4 rounded-2xl bg-[#fffafc] border border-[#f5edf1] space-y-1.5">
              <div className="font-extrabold text-[#b34e77] uppercase tracking-wider text-[10px]">
                {language === 'id' ? 'Tujuan & Target Sistem' : 'System Purpose & Target'}
              </div>
              <p className="text-[#594253]">
                {language === 'id'
                  ? "Aulia's Academy dirancang sebagai ruang kerja akademik terpadu untuk membantu mahasiswa mengelola jadwal kuliah, tenggat tugas, persiapan presentasi, penyimpanan materi, serta menjaga konsistensi waktu belajar secara terstruktur dan tersimpan aman di cloud."
                  : "Aulia's Academy is designed as a unified academic workspace to help students organize class schedules, assignment deadlines, presentation prep, course files, and focus sessions in a structured cloud-synced environment."}
              </p>
            </div>

            {/* Fungsi Setiap Fitur */}
            <div className="space-y-2">
              <div className="font-extrabold text-[#433343]">
                {language === 'id' ? '1. Fungsi Setiap Menu' : '1. Feature Overview'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(language === 'id'
                  ? [
                      ['Beranda', 'Ringkasan kelas hari ini, tugas prioritas, presentasi terdekat, dan progres penyelesaian tugas.'],
                      ['Kalender', 'Tampilan jadwal bulanan/mingguan/harian serta ekspor jadwal ke file .ics untuk kalender HP.'],
                      ['Mata Kuliah', 'Daftar seluruh mata kuliah aktif beserta kode, nama dosen, ruang kelas, dan warna label.'],
                      ['Tugas', 'Pencatatan tugas kuliah dengan skala prioritas, tenggat waktu, checklist, dan tombol Edit.'],
                      ['Presentasi', 'Perencanaan topik presentasi individu/kelompok, ruang, anggota, dan checklist persiapan.'],
                      ['Berkas Saya', 'Unggah dan simpan file materi kuliah (PDF, PPT, DOC, gambar) langsung ke Supabase Storage.'],
                      ['Timer Fokus', 'Pengatur waktu belajar metode Pomodoro (25 menit fokus, 5 menit istirahat) dengan alarm suara.'],
                      ['Statistik Belajar', 'Grafik aktivitas waktu fokus 7 hari terakhir, rasio tugas selesai, dan ekspor laporan .CSV.'],
                      ['Pemberitahuan', 'Pusat riwayat pengingat otomatis H-1 tenggat tugas dan jadwal presentasi terdekat.'],
                      ['Pengaturan', 'Ubah profil, bahasa (ID/EN), PIN keamanan akses, serta cadangan data (Export/Import JSON).'],
                    ]
                  : [
                      ['Dashboard', 'Overview of today’s classes, priority tasks, upcoming presentations, and completion progress.'],
                      ['Calendar', 'Monthly, weekly, and daily schedule view with .ics export for phone calendars.'],
                      ['Courses', 'Directory of active courses including course codes, lecturers, rooms, and color labels.'],
                      ['Assignments', 'Coursework tracker with priority levels, deadlines, checklists, and Edit support.'],
                      ['Presentations', 'Plan individual or group presentations with topics, rooms, members, and prep checklists.'],
                      ['My Files', 'Upload and store course materials (PDF, PPT, DOC, images) directly in Supabase Storage.'],
                      ['Focus Timer', 'Pomodoro study timer (25m focus, 5m break) with audio chime notification.'],
                      ['Study Insights', '7-day focus activity chart, task completion rate, and .CSV report export.'],
                      ['Notifications', 'Automatic 24-hour reminders for upcoming assignment deadlines and presentations.'],
                      ['Settings', 'Manage profile, language (ID/EN), private access PIN, and JSON data backups.'],
                    ]
                ).map(([name, desc]) => (
                  <div key={name} className="p-3 rounded-xl bg-[#fcfafb] border border-[#f0e5eb]">
                    <div className="font-extrabold text-[#433343]">{name}</div>
                    <div className="text-[11px] text-[#8f7d8a] mt-0.5">{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cara Penggunaan */}
            <div className="space-y-2">
              <div className="font-extrabold text-[#433343]">
                {language === 'id' ? '2. Cara Penggunaan Sehari-hari' : '2. Daily Workflow'}
              </div>
              <ol className="list-decimal list-inside space-y-1.5 text-[#594253]">
                {language === 'id' ? (
                  <>
                    <li>Tambahkan seluruh mata kuliah semester aktif di menu <b>Mata Kuliah</b>.</li>
                    <li>Catat tugas dan jadwal presentasi melalui menu <b>Tugas</b>, <b>Presentasi</b>, atau tombol <b>Tambah</b>.</li>
                    <li>Unggah silabus, modul, atau slide presentasi ke menu <b>Berkas Saya</b> agar tersimpan di cloud.</li>
                    <li>Gunakan <b>Timer Fokus</b> saat belajar agar durasi fokus tercatat otomatis ke <b>Statistik Belajar</b>.</li>
                    <li>Aktifkan <b>PIN Keamanan Akses</b> di halaman Pengaturan jika ingin mengunci ruang akademik Anda.</li>
                  </>
                ) : (
                  <>
                    <li>Add all active semester courses in the <b>Courses</b> menu.</li>
                    <li>Record assignments and presentations via <b>Assignments</b>, <b>Presentations</b>, or the <b>Add</b> button.</li>
                    <li>Upload syllabi, modules, or slide decks to <b>My Files</b> for cloud storage.</li>
                    <li>Use the <b>Focus Timer</b> while studying to automatically log focus minutes to <b>Study Insights</b>.</li>
                    <li>Set a <b>Private Access PIN</b> in Settings if you want to lock your academic workspace.</li>
                  </>
                )}
              </ol>
            </div>

            {/* Cara Memasang di HP (Android & iOS) */}
            <div className="space-y-2.5">
              <div className="font-extrabold text-[#433343]">
                {language === 'id' ? '3. Cara Memasang di HP & Mengaktifkan Notifikasi (Android & iOS)' : '3. Mobile Installation & Notifications (Android & iOS)'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#fcfafb] border border-[#f0e5eb] space-y-1.5">
                  <div className="font-extrabold text-[#b34e77]">iPhone (iOS / Safari)</div>
                  <ol className="list-decimal list-inside space-y-1 text-[11px] text-[#594253]">
                    {language === 'id' ? (
                      <>
                        <li>Buka alamat website menggunakan browser <b>Safari</b>.</li>
                        <li>Ketuk ikon <b>Share</b> (kotak dengan panah ke atas) di bagian bawah.</li>
                        <li>Pilih <b>Add to Home Screen</b> (Tambah ke Layar Utama), lalu ketuk <b>Add</b>.</li>
                        <li>Buka aplikasi dari ikon di Layar Utama, lalu izinkan notifikasi di menu <b>Pemberitahuan</b>.</li>
                        <li>Untuk pengingat di layar kunci iPhone, ekspor jadwal <b>.ICS</b> dari menu <b>Kalender</b> ke Apple Calendar.</li>
                      </>
                    ) : (
                      <>
                        <li>Open the website URL using <b>Safari</b>.</li>
                        <li>Tap the <b>Share</b> icon (square with upward arrow) at the bottom.</li>
                        <li>Select <b>Add to Home Screen</b>, then tap <b>Add</b>.</li>
                        <li>Open the app from your Home Screen icon and allow notifications in <b>Notifications</b>.</li>
                        <li>For guaranteed lock-screen alerts, export <b>.ICS</b> from <b>Calendar</b> into Apple Calendar.</li>
                      </>
                    )}
                  </ol>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#fcfafb] border border-[#f0e5eb] space-y-1.5">
                  <div className="font-extrabold text-[#b34e77]">Android (Chrome)</div>
                  <ol className="list-decimal list-inside space-y-1 text-[11px] text-[#594253]">
                    {language === 'id' ? (
                      <>
                        <li>Buka alamat website menggunakan browser <b>Google Chrome</b>.</li>
                        <li>Ketuk menu titik tiga di pojok kanan atas browser.</li>
                        <li>Pilih <b>Tambahkan ke Layar Utama</b> (Add to Home Screen) atau <b>Instal Aplikasi</b>.</li>
                        <li>Buka aplikasi dari layar utama dan ketuk <b>Izinkan</b> saat diminta izin notifikasi.</li>
                        <li>Anda juga dapat mengekspor file <b>.ICS</b> dari menu <b>Kalender</b> ke Google Calendar.</li>
                      </>
                    ) : (
                      <>
                        <li>Open the website URL using <b>Google Chrome</b>.</li>
                        <li>Tap the three-dot menu in the top-right corner.</li>
                        <li>Select <b>Add to Home Screen</b> or <b>Install App</b>.</li>
                        <li>Launch from your home screen and tap <b>Allow</b> when prompted for notifications.</li>
                        <li>You can also export <b>.ICS</b> from <b>Calendar</b> into Google Calendar.</li>
                      </>
                    )}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

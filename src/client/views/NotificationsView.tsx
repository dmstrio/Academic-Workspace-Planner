import React from 'react';
import { useApp } from '../context/AppContext';

export const NotificationsView: React.FC = () => {
  const { state, markAllNotificationsRead, clearNotifications, language, t } = useApp();

  const handleRequestPush = async () => {
    if ('Notification' in window) {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        new Notification("Aulia's Academy", {
          body: language === 'id'
            ? 'Notifikasi browser diaktifkan! Pengingat jadwal kuliah akan muncul di sini.'
            : 'Browser notifications enabled! Academic reminders will appear here.',
          icon: '/icon-192.png',
        });
      } else {
        alert(language === 'id' ? 'Izin notifikasi tidak diberikan oleh browser.' : 'Notification permission was not granted.');
      }
    } else {
      alert(language === 'id' ? 'Browser ini belum mendukung Notification API.' : 'This browser does not support the Notification API.');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
            REMINDERS & UPDATES
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
            {t.notifications.title}
          </h1>
          <p className="text-xs text-[#8f7d8a] mt-1">
            {t.notifications.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={markAllNotificationsRead}
            className="px-3.5 py-2 rounded-xl bg-white border border-[#ead7e0] text-[#a65b78] text-xs font-bold hover:bg-[#fff4f8] transition-colors shadow-xs"
          >
            {t.notifications.markAllRead}
          </button>
          <button
            onClick={clearNotifications}
            className="px-3.5 py-2 rounded-xl border border-[#ffd2d9] text-[#c75f6a] bg-[#fff0f1] text-xs font-bold hover:bg-[#ffe6ea] transition-colors shadow-xs"
          >
            {t.common.delete}
          </button>
        </div>
      </div>

      {/* Push Notification Setup Card */}
      <div className="bg-gradient-to-r from-[#fae6ee] to-[#fff3f7] rounded-3xl p-6 border border-[#f1dce7] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-soft">
        <div className="space-y-1">
          <h3 className="text-sm font-extrabold text-[#433343]">Web Push Notifications (iPhone & Desktop)</h3>
          <p className="text-xs text-[#9b7085] leading-relaxed">
            {language === 'id'
              ? 'Dapatkan pengingat otomatis saat aplikasi ditutup (memerlukan izin browser & penambahan ke Home Screen di iOS).'
              : 'Receive timely reminders even when the app is closed (requires browser permission & Add to Home Screen on iOS).'}
          </p>
        </div>
        <button
          onClick={handleRequestPush}
          className="px-4 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm whitespace-nowrap self-start sm:self-auto"
        >
          {t.notifications.testPushBtn}
        </button>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-3xl border border-[#f0e5eb] shadow-card divide-y divide-[#f6edf1] overflow-hidden">
        {state.notifications.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#fae6ee] text-[#b34e77] flex items-center justify-center mx-auto mb-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 10h18c0-2-3-3-3-10M10 21h4" />
              </svg>
            </div>
            <div className="text-sm font-bold text-[#433343]">{t.notifications.noNotifications}</div>
            <p className="text-xs text-[#8f7d8a]">
              {language === 'id' ? 'Semua pengingat telah dibersihkan.' : 'All reminders have been cleared.'}
            </p>
          </div>
        ) : (
          state.notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 sm:p-5 flex items-start gap-4 transition-colors ${
                !n.read ? 'bg-[#fffafc]' : 'bg-white'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  !n.read ? 'bg-[#fbe6ef] text-[#b8537e]' : 'bg-[#f5f2f4] text-[#a4919d]'
                }`}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 10h18c0-2-3-3-3-10M10 21h4" />
                </svg>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-extrabold text-[#433343]">{n.title}</h4>
                  <span className="text-[10px] text-[#8f7d8a]">
                    {new Date(n.date).toLocaleTimeString(language === 'id' ? 'id-ID' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-[#8f7d8a] mt-1 leading-relaxed">{n.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

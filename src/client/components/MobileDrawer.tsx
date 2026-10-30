import React from 'react';
import { Brand } from './Brand';
import { useApp } from '../context/AppContext';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentTab: string;
  onSelectTab: (id: string) => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  currentTab,
  onSelectTab,
}) => {
  const { state, language, setLanguage, t } = useApp();
  const unreadCount = state.notifications.filter((n) => !n.read).length;

  if (!isOpen) return null;

  const navItems = [
    {
      id: 'dashboard',
      label: t.nav.dashboard,
      category: 'Workspace',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
        </svg>
      ),
    },
    {
      id: 'calendar',
      label: t.nav.calendar,
      category: 'Workspace',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      ),
    },
    {
      id: 'courses',
      label: t.nav.courses,
      category: 'Workspace',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 7c-2.4-1.8-5-2-9-1.6V19c4-.4 6.6-.2 9 1.6 2.4-1.8 5-2 9-1.6V5.4C17 5 14.4 5.2 12 7ZM12 7v13.6" />
        </svg>
      ),
    },
    {
      id: 'tasks',
      label: t.nav.tasks,
      category: 'Workspace',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 6h12M9 12h12M9 18h12M3.5 6l1.5 1.5L7 5M3.5 12l1.5 1.5L7 11M3.5 18l1.5 1.5L7 17" />
        </svg>
      ),
    },
    {
      id: 'presentations',
      label: t.nav.presentations,
      category: 'Workspace',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="13" rx="2" />
          <path d="M12 16v5m-5 0 5-5 5 5M7 12l3-3 3 2 4-5" />
        </svg>
      ),
    },
    {
      id: 'files',
      label: t.nav.files,
      category: 'Productivity',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2h8l5 5v15H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM14 2v5h5M8 12h8M8 16h8" />
        </svg>
      ),
    },
    {
      id: 'focus',
      label: t.nav.focus,
      category: 'Productivity',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="13" r="9" />
          <path d="M12 9v4l3 2M9 2h6M18.5 5l2-2" />
        </svg>
      ),
    },
    {
      id: 'insights',
      label: t.nav.insights,
      category: 'Productivity',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 3v18h18M7 17v-5M12 17V7M17 17v-9" />
        </svg>
      ),
    },
    {
      id: 'ai',
      label: t.nav.ai,
      category: 'Productivity',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
        </svg>
      ),
    },
    {
      id: 'notifications',
      label: t.nav.notifications,
      category: 'Preferences',
      badge: unreadCount,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 10h18c0-2-3-3-3-10M10 21h4" />
        </svg>
      ),
    },
    {
      id: 'settings',
      label: t.nav.settings,
      category: 'Preferences',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v2m0 14v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M3 12h2m14 0h2" />
        </svg>
      ),
    },
  ];

  const categoryLabels: Record<'Workspace' | 'Productivity' | 'Preferences', string> = {
    Workspace: t.nav.categories.academic,
    Productivity: t.nav.categories.productivity,
    Preferences: t.nav.categories.preferences,
  };

  const categories: Array<'Workspace' | 'Productivity' | 'Preferences'> = [
    'Workspace',
    'Productivity',
    'Preferences',
  ];

  const handleSelect = (id: string) => {
    onSelectTab(id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#32232e]/40 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer Content */}
      <div className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl flex flex-col p-5 overflow-y-auto z-10 animate-slide-right">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#f0e5eb]">
          <Brand />
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-[#faf5f8] hover:bg-[#f6e9f0] text-[#8f7d8a] flex items-center justify-center font-bold text-sm transition-colors"
            aria-label="Tutup Menu"
          >
            ✕
          </button>
        </div>

        {/* User Mini Profile */}
        <div className="my-4 p-3 rounded-2xl bg-[#fff5f9] border border-[#f5deea] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#d46e97] text-white font-extrabold flex items-center justify-center text-sm shadow-xs">
            {state.settings.userName.charAt(0) || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-extrabold text-[#433343] truncate">{state.settings.userName}</div>
            <div className="text-[10px] text-[#8f7d8a] truncate">{state.settings.semester}</div>
          </div>
        </div>

        {/* Menu Navigation Categories */}
        <nav className="flex-1 space-y-5 overflow-y-auto py-2">
          {categories.map((cat) => (
            <div key={cat}>
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#b5a7b0] px-3 mb-1.5">
                {categoryLabels[cat]}
              </div>
              <div className="space-y-1">
                {navItems
                  .filter((item) => item.category === cat)
                  .map((item) => {
                    const active = currentTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelect(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                          active
                            ? 'bg-[#fae8f0] text-[#ad436c] shadow-xs'
                            : 'text-[#6f5e6a] hover:bg-[#faf5f8] hover:text-[#433343]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={active ? 'text-[#ad436c]' : 'text-[#9c8594]'}>
                            {item.icon}
                          </span>
                          <span>{item.label}</span>
                        </div>
                        {item.badge && item.badge > 0 ? (
                          <span className="bg-[#f6d8e5] text-[#ac456e] text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Drawer Footer */}
        <div className="pt-4 border-t border-[#f0e5eb] space-y-3">
          {/* Language Toggle in Drawer */}
          <div className="flex items-center justify-between bg-[#faf5f8] p-1.5 rounded-xl border border-[#f0e2eb]">
            <span className="text-[11px] font-bold text-[#8f7d8a] pl-2">{t.common.language}:</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setLanguage('id')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  language === 'id'
                    ? 'bg-white text-[#b34e77] shadow-xs'
                    : 'text-[#8f7d8a] hover:text-[#b34e77]'
                }`}
              >
                🇮🇩 ID
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  language === 'en'
                    ? 'bg-white text-[#b34e77] shadow-xs'
                    : 'text-[#8f7d8a] hover:text-[#b34e77]'
                }`}
              >
                🇬🇧 EN
              </button>
            </div>
          </div>
          <div className="text-[10px] text-[#a4919d] text-center">
            {t.common.appName} ♡ · {t.common.appTagline}
          </div>
        </div>
      </div>
    </div>
  );
};

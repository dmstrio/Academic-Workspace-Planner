import React from 'react';
import { useApp } from '../context/AppContext';

interface BottomNavProps {
  currentTab: string;
  onSelectTab: (id: string) => void;
  onQuickAdd: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentTab,
  onSelectTab,
  onQuickAdd,
}) => {
  const { t } = useApp();

  const tabs = [
    {
      id: 'dashboard',
      label: t.nav.dashboard,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
        </svg>
      ),
    },
    {
      id: 'calendar',
      label: t.nav.calendar,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      ),
    },
    {
      id: 'tasks',
      label: t.nav.tasks,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 6h12M9 12h12M9 18h12M3.5 6l1.5 1.5L7 5M3.5 12l1.5 1.5L7 11M3.5 18l1.5 1.5L7 17" />
        </svg>
      ),
    },
    {
      id: 'presentations',
      label: t.nav.presentations,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="13" rx="2" />
          <path d="M12 16v5m-5 0 5-5 5 5M7 12l3-3 3 2 4-5" />
        </svg>
      ),
    },
    {
      id: 'settings',
      label: t.nav.settings,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Mobile Floating Action Button (FAB) */}
      <button
        onClick={onQuickAdd}
        aria-label="Add new item"
        className="lg:hidden fixed right-5 bottom-24 w-12 h-12 rounded-2xl bg-[#d46e97] text-white flex items-center justify-center shadow-lg hover:bg-[#aa456d] transition-transform active:scale-95 z-30"
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-[#f0e2e8] flex justify-around items-center pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] z-20">
        {tabs.map((tab) => {
          const active = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center gap-1 flex-1 py-1 transition-colors ${
                active ? 'text-[#bd5881] font-bold' : 'text-[#a18a98]'
              }`}
            >
              {tab.icon}
              <span className="text-[10px] tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

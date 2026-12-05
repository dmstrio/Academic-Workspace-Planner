import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { Brand } from './components/Brand';
import { QuickAddModal } from './components/QuickAddModal';
import { MobileDrawer } from './components/MobileDrawer';
import { LockScreen } from './components/LockScreen';

import { DashboardView } from './views/DashboardView';
import { CalendarView } from './views/CalendarView';
import { CoursesView } from './views/CoursesView';
import { TasksView } from './views/TasksView';
import { PresentationsView } from './views/PresentationsView';
import { FilesView } from './views/FilesView';
import { FocusTimerView } from './views/FocusTimerView';
import { StudyInsightsView } from './views/StudyInsightsView';
import { NotificationsView } from './views/NotificationsView';
import { SettingsView } from './views/SettingsView';

const MainWorkspace: React.FC = () => {
  const { state, language, setLanguage, t } = useApp();
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [quickAddOpen, setQuickAddOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);

  const tabTitles: Record<string, string> = {
    dashboard: t.nav.dashboard,
    calendar: t.nav.calendar,
    courses: t.nav.courses,
    tasks: t.nav.tasks,
    presentations: t.nav.presentations,
    files: t.nav.files,
    focus: t.nav.focus,
    insights: t.nav.insights,
    notifications: t.nav.notifications,
    settings: t.nav.settings,
  };

  const renderActiveView = () => {
    switch (currentTab) {
      case 'dashboard':
        return (
          <DashboardView
            onOpenQuickAdd={() => setQuickAddOpen(true)}
            onNavigateTab={setCurrentTab}
          />
        );
      case 'calendar':
        return <CalendarView />;
      case 'courses':
        return <CoursesView />;
      case 'tasks':
        return <TasksView />;
      case 'presentations':
        return <PresentationsView />;
      case 'files':
        return <FilesView />;
      case 'focus':
        return <FocusTimerView />;
      case 'insights':
        return <StudyInsightsView />;
      case 'notifications':
        return <NotificationsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return (
          <DashboardView
            onOpenQuickAdd={() => setQuickAddOpen(true)}
            onNavigateTab={setCurrentTab}
          />
        );
    }
  };

  if (state.settings.accessPin && state.settings.accessPin.length >= 4 && !isUnlocked) {
    return (
      <LockScreen
        expectedPin={state.settings.accessPin}
        onUnlock={() => setIsUnlocked(true)}
        language={language}
      />
    );
  }

  return (
    <div className="flex min-h-screen w-full max-w-full overflow-x-hidden bg-[#fcfafb] text-[#433343]">
      {/* Desktop Sidebar */}
      <Sidebar currentTab={currentTab} onSelectTab={setCurrentTab} />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0 w-full max-w-full lg:pl-64 overflow-x-hidden">
        {/* Topbar */}
        <header className="h-16 sm:h-20 bg-white/85 backdrop-blur-md border-b border-[#f0e5eb] px-4 sm:px-8 lg:px-10 flex items-center justify-between sticky top-0 z-20 w-full max-w-full">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-1 rounded-xl text-[#6a4f5f] hover:bg-[#faeff5] transition-colors flex items-center justify-center"
              aria-label="Buka Menu"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div className="lg:hidden flex-shrink-0">
              <Brand compact />
            </div>
            <div className="min-w-0">
              <div className="text-base sm:text-lg font-extrabold tracking-tight text-[#433343] flex items-center gap-1.5 truncate">
                <span>{tabTitles[currentTab] || t.nav.dashboard}</span>
              </div>
              <div className="text-[11px] text-[#8f7d8a] hidden sm:block truncate">
                {language === 'id' ? 'Jumat, 24 Oktober 2026' : 'Friday, October 24, 2026'} · {state.settings.semester}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Language Toggle Pill */}
            <div className="flex items-center bg-[#fdf2f7] border border-[#f0dce6] rounded-xl p-0.5 shadow-2xs">
              <button
                onClick={() => setLanguage('id')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                  language === 'id'
                    ? 'bg-white text-[#b34e77] shadow-xs'
                    : 'text-[#8f7d8a] hover:text-[#b34e77]'
                }`}
                title="Ganti ke Bahasa Indonesia"
              >
                ID
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                  language === 'en'
                    ? 'bg-white text-[#b34e77] shadow-xs'
                    : 'text-[#8f7d8a] hover:text-[#b34e77]'
                }`}
                title="Switch to English"
              >
                EN
              </button>
            </div>
          </div>
        </header>

        {/* Dynamic View Body */}
        <main className="flex-1 w-full max-w-full p-4 sm:p-6 lg:p-10 space-y-6 sm:space-y-8 pb-28 lg:pb-12 overflow-x-hidden">
          <div className="max-w-6xl w-full mx-auto space-y-6 sm:space-y-8">
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <BottomNav
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onQuickAdd={() => setQuickAddOpen(true)}
      />

      {/* Global Quick Add Modal */}
      <QuickAddModal isOpen={quickAddOpen} onClose={() => setQuickAddOpen(false)} />

      {/* Mobile Drawer (All menus accessible on mobile) */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <MainWorkspace />
    </AppProvider>
  );
};

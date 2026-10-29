import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { StatusBadge } from './components/StatusBadge';
import { Brand } from './components/Brand';
import { QuickAddModal } from './components/QuickAddModal';

import { DashboardView } from './views/DashboardView';
import { CalendarView } from './views/CalendarView';
import { CoursesView } from './views/CoursesView';
import { TasksView } from './views/TasksView';
import { PresentationsView } from './views/PresentationsView';
import { FilesView } from './views/FilesView';
import { FocusTimerView } from './views/FocusTimerView';
import { StudyInsightsView } from './views/StudyInsightsView';
import { AuliaAiView } from './views/AuliaAiView';
import { NotificationsView } from './views/NotificationsView';
import { SettingsView } from './views/SettingsView';

interface HealthData {
  status: string;
  app: string;
  version: string;
  environment: string;
  database: {
    provider: string;
    status: string;
  };
  limitsCompliance: {
    zeroCost: boolean;
    workerCpuBudget: string;
    authApproach?: string;
  };
}

const MainWorkspace: React.FC = () => {
  const { state, language, setLanguage, t } = useApp();
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [health, setHealth] = useState<HealthData | null>(null);
  const [healthLoading, setHealthLoading] = useState<boolean>(false);
  const [quickAddOpen, setQuickAddOpen] = useState<boolean>(false);

  const tabTitles: Record<string, string> = {
    dashboard: t.nav.dashboard,
    calendar: t.nav.calendar,
    courses: t.nav.courses,
    tasks: t.nav.tasks,
    presentations: t.nav.presentations,
    files: t.nav.files,
    focus: t.nav.focus,
    insights: t.nav.insights,
    ai: t.nav.ai,
    notifications: t.nav.notifications,
    settings: t.nav.settings,
  };

  useEffect(() => {
    let ignore = false;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!ignore && data) {
          setHealth(data as HealthData);
        }
      })
      .catch((err) => {
        console.warn('Health check not reachable in standalone client mode', err);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const handleManualHealthPing = async () => {
    setHealthLoading(true);
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        const data = (await res.json()) as HealthData;
        setHealth(data);
      }
    } catch (e) {
      console.warn('Health check error:', e);
    } finally {
      setHealthLoading(false);
    }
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
      case 'ai':
        return <AuliaAiView />;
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

  return (
    <div className="flex min-h-screen bg-[#fcfafb] text-[#433343]">
      {/* Desktop Sidebar */}
      <Sidebar currentTab={currentTab} onSelectTab={setCurrentTab} />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-[#f0e5eb] px-6 lg:px-10 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <Brand compact />
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight text-[#433343] flex items-center gap-2">
                <span>{tabTitles[currentTab] || t.nav.dashboard}</span>
                <span className="text-[#d8759b]">♡</span>
              </div>
              <div className="text-xs text-[#8f7d8a] hidden sm:block">
                {language === 'id' ? 'Jumat, 24 Oktober 2026' : 'Friday, October 24, 2026'} · {state.settings.semester}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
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

            <StatusBadge status="LOCAL" label="M2 · All Menus Interactive" />
            <button
              onClick={handleManualHealthPing}
              disabled={healthLoading}
              title="Ping Cloudflare Worker /api/health"
              className="px-3 py-1.5 rounded-xl border border-[#ead7e0] bg-white text-[#a65b78] text-xs font-bold hover:bg-[#fff4f8] transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <svg
                className={`w-3.5 h-3.5 ${healthLoading ? 'animate-spin' : ''}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 21h5v-5" />
              </svg>
              <span>{health ? 'Worker /api/health OK' : 'Ping /api/health'}</span>
            </button>
          </div>
        </header>

        {/* Dynamic View Body */}
        <main className="flex-1 max-w-6xl w-full mx-auto p-6 lg:p-10 space-y-8 pb-28 lg:pb-12">
          {renderActiveView()}

          {/* Backend Health Banner */}
          {health && currentTab === 'dashboard' && (
            <div className="p-4 rounded-2xl bg-[#fff6fa] border border-[#f0dbe5] text-xs text-[#946f81] space-y-1">
              <div className="font-bold text-[#b34e77] flex items-center gap-1.5">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>Cloudflare Worker & Zero-Cost Architecture Verified</span>
              </div>
              <div>
                Backend: <b>{health.app}</b> v{health.version} ({health.environment}) · Database: <b>{health.database.provider}</b> ({health.database.status})
              </div>
              <div>
                Worker CPU Budget: <b>{health.limitsCompliance.workerCpuBudget}</b> · Auth: <b>{health.limitsCompliance.authApproach}</b> · Zero-paid cost guaranteed.
              </div>
            </div>
          )}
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

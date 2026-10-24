import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { StatusBadge } from './components/StatusBadge';
import { Brand } from './components/Brand';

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

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [health, setHealth] = useState<HealthData | null>(null);
  const [healthLoading, setHealthLoading] = useState<boolean>(false);
  const [quickAddOpen, setQuickAddOpen] = useState<boolean>(false);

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
                <span>Dashboard</span>
                <span className="text-[#d8759b]">♡</span>
              </div>
              <div className="text-xs text-[#8f7d8a] hidden sm:block">
                Jumat, 24 Oktober 2026 · Semester Ganjil 2026/2027
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <StatusBadge status="LOCAL" label="Milestone M1 · Local" />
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

        {/* Content Area */}
        <main className="flex-1 max-w-6xl w-full mx-auto p-6 lg:p-10 space-y-8 pb-28 lg:pb-12">
          {/* Section Head */}
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
              MY ACADEMIC SPACE
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1 flex items-center gap-2">
              Hello, Aulia! <span className="text-[#d46e97]">♡</span>
            </h1>
            <p className="text-sm text-[#8f7d8a] mt-1">
              Here's everything you need to stay on track today.
            </p>
          </div>

          {/* Hero Banner */}
          <section className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-[#fae5ee] via-[#fff3f7] to-[#fffafc] border border-[#f1dce7] shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="relative z-10 max-w-lg">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#bb7593]">
                ONE LITTLE STEP AT A TIME
              </div>
              <h2 className="text-2xl font-extrabold text-[#433343] mt-1">
                Your goals look good on you ✨
              </h2>
              <p className="text-xs text-[#9b7085] mt-2 leading-relaxed">
                Organize your classes, deadlines, presentations, and focus time in one beautiful, private sanctuary.
              </p>
              <button
                onClick={() => setQuickAddOpen(true)}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm flex items-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                <span>Add something new</span>
              </button>
            </div>

            {/* Decorative Flower Icon */}
            <div className="w-24 h-24 rounded-full bg-white/60 text-[#c07897] flex items-center justify-center flex-shrink-0 shadow-xs">
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 21a9 9 0 0 0 9-9 9 9 0 0 0-9-9 9 9 0 0 0-9 9 9 9 0 0 0 9 9Z" />
                <path d="M12 7v5l3 2" />
              </svg>
            </div>
          </section>

          {/* Stat Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-[#f0e5eb] shadow-card flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold text-[#8f7d8a]">Kelas hari ini</div>
                <div className="text-2xl font-extrabold text-[#433343] mt-1">2</div>
                <div className="text-[10px] text-[#8f7d8a] mt-0.5">On your schedule</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#fcecf3] text-[#d06e94] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#f0e5eb] shadow-card flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold text-[#8f7d8a]">Tugas aktif</div>
                <div className="text-2xl font-extrabold text-[#433343] mt-1">3</div>
                <div className="text-[10px] text-[#8f7d8a] mt-0.5">Keep it moving</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#fcecf3] text-[#d06e94] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 6h12M9 12h12M9 18h12M3.5 6l1.5 1.5L7 5M3.5 12l1.5 1.5L7 11M3.5 18l1.5 1.5L7 17" />
                </svg>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#f0e5eb] shadow-card flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold text-[#8f7d8a]">Presentasi</div>
                <div className="text-2xl font-extrabold text-[#433343] mt-1">2</div>
                <div className="text-[10px] text-[#8f7d8a] mt-0.5">Be prepared</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#fcecf3] text-[#d06e94] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="13" rx="2" />
                  <path d="M12 16v5m-5 0 5-5 5 5" />
                </svg>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#f0e5eb] shadow-card flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold text-[#8f7d8a]">Tugas selesai</div>
                <div className="text-2xl font-extrabold text-[#433343] mt-1">25%</div>
                <div className="text-[10px] text-[#8f7d8a] mt-0.5">You got this!</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#fcecf3] text-[#d06e94] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3v18h18M7 17v-5M12 17V7M17 17v-9" />
                </svg>
              </div>
            </div>
          </div>

          {/* Backend & Architectural Details Banner */}
          {health && (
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

      {/* Quick Add Modal Placeholder */}
      {quickAddOpen && (
        <div className="fixed inset-0 bg-[#362331]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#433343]">Quick Add Kegiatan</h3>
              <button
                onClick={() => setQuickAddOpen(false)}
                className="w-8 h-8 rounded-xl border border-[#f0e5eb] flex items-center justify-center text-[#8f7d8a] hover:bg-[#fff4f8]"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-[#8f7d8a]">
              Scaffold Milestone M1 siap. Modul form lengkap dikonversi pada Milestone M2.
            </p>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setQuickAddOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

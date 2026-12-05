import React from 'react';
import { useApp } from '../context/AppContext';

export const DashboardView: React.FC<{
  onOpenQuickAdd: () => void;
  onNavigateTab: (tab: string) => void;
}> = ({ onOpenQuickAdd, onNavigateTab }) => {
  const { state, toggleTask, t } = useApp();

  const activeTasks = state.tasks.filter((t) => t.status !== 'Completed');
  const completedTasks = state.tasks.filter((t) => t.status === 'Completed');
  const completionPercentage =
    state.tasks.length > 0 ? Math.round((completedTasks.length / state.tasks.length) * 100) : 0;
  const upcomingPresentations = state.presentations.filter((p) => p.status !== 'Presented');
  const nextPresentation = upcomingPresentations[0];

  const getCourse = (courseId?: string) => state.courses.find((c) => c.id === courseId);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
          {t.dashboard.myAcademicSpace}
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1 flex items-center gap-2">
          {t.dashboard.hello.replace('{name}', state.settings.userName)}
        </h1>
        <p className="text-sm text-[#8f7d8a] mt-1">
          {t.dashboard.helloSub}
        </p>
      </div>

      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl p-5 sm:p-8 bg-gradient-to-r from-[#fae5ee] via-[#fff3f7] to-[#fffafc] border border-[#f1dce7] shadow-soft flex items-center justify-between gap-6">
        <div className="relative z-10 max-w-lg">
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#bb7593]">
            {t.dashboard.bannerTag}
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#433343] mt-1">
            {t.dashboard.bannerTitle}
          </h2>
          <p className="text-xs text-[#9b7085] mt-2 leading-relaxed">
            {t.dashboard.bannerDesc}
          </p>
          <button
            onClick={onOpenQuickAdd}
            className="mt-4 px-5 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span>{t.dashboard.addSomething}</span>
          </button>
        </div>

        <div className="hidden sm:flex w-24 h-24 rounded-full bg-white/60 text-[#c07897] items-center justify-center flex-shrink-0 shadow-xs">
          <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 21a9 9 0 0 0 9-9 9 9 0 0 0-9-9 9 9 0 0 0-9 9 9 9 0 0 0 9 9Z" />
            <path d="M12 7v5l3 2" />
          </svg>
        </div>
      </section>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          onClick={() => onNavigateTab('calendar')}
          className="bg-white rounded-2xl p-5 border border-[#f0e5eb] shadow-card flex items-center justify-between cursor-pointer hover:border-[#e8bad0] transition-colors"
        >
          <div>
            <div className="text-[11px] font-semibold text-[#8f7d8a]">{t.dashboard.statClasses}</div>
            <div className="text-2xl font-extrabold text-[#433343] mt-1">2</div>
            <div className="text-[10px] text-[#8f7d8a] mt-0.5">{t.dashboard.statClassesSub}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#fcecf3] text-[#d06e94] flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </div>
        </div>

        <div
          onClick={() => onNavigateTab('tasks')}
          className="bg-white rounded-2xl p-5 border border-[#f0e5eb] shadow-card flex items-center justify-between cursor-pointer hover:border-[#e8bad0] transition-colors"
        >
          <div>
            <div className="text-[11px] font-semibold text-[#8f7d8a]">{t.dashboard.statTasks}</div>
            <div className="text-2xl font-extrabold text-[#433343] mt-1">{activeTasks.length}</div>
            <div className="text-[10px] text-[#8f7d8a] mt-0.5">{t.dashboard.statTasksSub}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#fcecf3] text-[#d06e94] flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6h12M9 12h12M9 18h12M3.5 6l1.5 1.5L7 5M3.5 12l1.5 1.5L7 11M3.5 18l1.5 1.5L7 17" />
            </svg>
          </div>
        </div>

        <div
          onClick={() => onNavigateTab('presentations')}
          className="bg-white rounded-2xl p-5 border border-[#f0e5eb] shadow-card flex items-center justify-between cursor-pointer hover:border-[#e8bad0] transition-colors"
        >
          <div>
            <div className="text-[11px] font-semibold text-[#8f7d8a]">{t.dashboard.statPres}</div>
            <div className="text-2xl font-extrabold text-[#433343] mt-1">{upcomingPresentations.length}</div>
            <div className="text-[10px] text-[#8f7d8a] mt-0.5">{t.dashboard.statPresSub}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#fcecf3] text-[#d06e94] flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="13" rx="2" />
              <path d="M12 16v5m-5 0 5-5 5 5" />
            </svg>
          </div>
        </div>

        <div
          onClick={() => onNavigateTab('insights')}
          className="bg-white rounded-2xl p-5 border border-[#f0e5eb] shadow-card flex items-center justify-between cursor-pointer hover:border-[#e8bad0] transition-colors"
        >
          <div>
            <div className="text-[11px] font-semibold text-[#8f7d8a]">{t.dashboard.statCompleted}</div>
            <div className="text-2xl font-extrabold text-[#433343] mt-1">{completionPercentage}%</div>
            <div className="text-[10px] text-[#8f7d8a] mt-0.5">{t.dashboard.statCompletedSub}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#fcecf3] text-[#d06e94] flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18M7 17v-5M12 17V7M17 17v-9" />
            </svg>
          </div>
        </div>
      </div>

      {/* Mobile Quick Navigation Shortcuts */}
      <div className="lg:hidden bg-white rounded-2xl p-4 border border-[#f0e5eb] shadow-card space-y-2.5">
        <div className="text-[11px] font-extrabold text-[#755f6e] flex items-center justify-between">
          <span>{t.common.all} Menu</span>
          <span
            className="text-[10px] text-[#b34e77] font-semibold cursor-pointer hover:underline"
            onClick={() => onNavigateTab('settings')}
          >
            {t.nav.settings} →
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2 pt-1 text-center">
          <button
            onClick={() => onNavigateTab('courses')}
            className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-[#faf6f8] hover:bg-[#faeef4] border border-[#f5e4ec] transition-colors"
          >
            <span className="w-8 h-8 rounded-lg bg-[#fae5ef] text-[#bd5881] flex items-center justify-center shadow-2xs">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 7c-2.4-1.8-5-2-9-1.6V19c4-.4 6.6-.2 9 1.6 2.4-1.8 5-2 9-1.6V5.4C17 5 14.4 5.2 12 7ZM12 7v13.6" />
              </svg>
            </span>
            <span className="text-[10px] font-bold text-[#433343] truncate w-full">{t.nav.courses}</span>
          </button>
          <button
            onClick={() => onNavigateTab('focus')}
            className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-[#faf6f8] hover:bg-[#faeef4] border border-[#f5e4ec] transition-colors"
          >
            <span className="w-8 h-8 rounded-lg bg-[#fae5ef] text-[#bd5881] flex items-center justify-center shadow-2xs">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="13" r="9" />
                <path d="M12 9v4l3 2M9 2h6" />
              </svg>
            </span>
            <span className="text-[10px] font-bold text-[#433343] truncate w-full">{t.nav.focus}</span>
          </button>
          <button
            onClick={() => onNavigateTab('files')}
            className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-[#faf6f8] hover:bg-[#faeef4] border border-[#f5e4ec] transition-colors"
          >
            <span className="w-8 h-8 rounded-lg bg-[#fae5ef] text-[#bd5881] flex items-center justify-center shadow-2xs">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2h8l5 5v15H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM14 2v5h5" />
              </svg>
            </span>
            <span className="text-[10px] font-bold text-[#433343] truncate w-full">{t.nav.files}</span>
          </button>
          <button
            onClick={() => onNavigateTab('ai')}
            className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-[#faf6f8] hover:bg-[#faeef4] border border-[#f5e4ec] transition-colors"
          >
            <span className="w-8 h-8 rounded-lg bg-[#fae5ef] text-[#bd5881] flex items-center justify-center shadow-2xs">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
              </svg>
            </span>
            <span className="text-[10px] font-bold text-[#433343] truncate w-full">{t.nav.ai}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Agenda & Tasks / Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Agenda & Tasks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Schedule Card */}
          <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-[#433343]">{t.dashboard.agendaTitle}</h3>
                <p className="text-xs text-[#8f7d8a]">{t.dashboard.agendaSub}</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#faedf3] text-[#ad5278] text-[10px] font-extrabold">
                2 activities
              </span>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-[#fffafc] border border-[#f5edf1]">
                <div className="text-xs font-extrabold text-[#8f7d8a] pt-0.5 w-14">08:00</div>
                <div className="w-1.5 h-10 rounded-full bg-[#d8759b]" />
                <div className="flex-1">
                  <div className="text-xs font-extrabold text-[#433343]">Komunikasi Massa</div>
                  <div className="text-[11px] text-[#8f7d8a]">Gedung A · R204 · Dr. Maya Putri, M.I.Kom</div>
                </div>
                <button
                  onClick={() => onNavigateTab('calendar')}
                  className="text-xs font-bold text-[#b34e77] hover:underline"
                >
                  Detail →
                </button>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-[#fffafc] border border-[#f5edf1]">
                <div className="text-xs font-extrabold text-[#8f7d8a] pt-0.5 w-14">13:00</div>
                <div className="w-1.5 h-10 rounded-full bg-[#a789cf]" />
                <div className="flex-1">
                  <div className="text-xs font-extrabold text-[#433343]">Media dan Identitas</div>
                  <div className="text-[11px] text-[#8f7d8a]">Gedung B · R302 · Dr. Nabila</div>
                </div>
                <button
                  onClick={() => onNavigateTab('calendar')}
                  className="text-xs font-bold text-[#b34e77] hover:underline"
                >
                  Detail →
                </button>
              </div>
            </div>
          </div>

          {/* Upcoming Tasks Card */}
          <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-[#433343]">{t.dashboard.priorityTasksTitle}</h3>
                <p className="text-xs text-[#8f7d8a]">{t.tasks.subtitle}</p>
              </div>
              <button
                onClick={() => onNavigateTab('tasks')}
                className="text-xs font-bold text-[#b34e77] hover:underline"
              >
                {t.dashboard.viewAll} →
              </button>
            </div>

            <div className="divide-y divide-[#f6edf1]">
              {activeTasks.length === 0 ? (
                <div className="py-6 text-center text-xs text-[#8f7d8a]">
                  {t.dashboard.noTasks}
                </div>
              ) : (
                activeTasks.slice(0, 4).map((task) => {
                  const course = getCourse(task.courseId);
                  return (
                    <div key={task.id} className="py-3 flex items-start gap-3">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={`w-5 h-5 rounded-lg border flex items-center justify-center mt-0.5 transition-colors ${
                          task.status === 'Completed'
                            ? 'bg-[#3c9d80] border-[#3c9d80] text-white'
                            : 'border-[#e9b3c8] bg-white hover:border-[#d46e97]'
                        }`}
                      >
                        {task.status === 'Completed' && (
                          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <path d="m5 12 5 5L20 7" />
                          </svg>
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-xs font-bold truncate ${
                            task.status === 'Completed' ? 'line-through text-gray-400' : 'text-[#433343]'
                          }`}
                        >
                          {task.title}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          {course && (
                            <span
                              className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                              style={{ backgroundColor: course.color }}
                            >
                              {course.name}
                            </span>
                          )}
                          <span className="text-[10px] font-bold text-[#8f7d8a]">
                            Due: {task.due.slice(0, 10)}
                          </span>
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                              task.priority === 'High'
                                ? 'bg-rose-100 text-rose-700'
                                : task.priority === 'Medium'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {task.priority}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Next Presentation & Aulia AI Preview */}
        <div className="space-y-6">
          {/* Next Presentation Card */}
          {nextPresentation && (
            <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-3">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#bb7593]">
                {t.presentations.title}
              </div>
              <h4 className="text-sm font-extrabold text-[#433343]">{nextPresentation.title}</h4>
              <p className="text-xs text-[#8f7d8a]">{nextPresentation.topic}</p>
              <div className="text-[11px] font-bold text-[#b34e77] bg-[#fff5f9] p-2.5 rounded-xl border border-[#fae6ee]">
                {nextPresentation.startsAt.slice(0, 10)} · {nextPresentation.location}
              </div>
              <button
                onClick={() => onNavigateTab('presentations')}
                className="w-full py-2 rounded-xl border border-[#ead7e0] text-[#a65b78] text-xs font-bold hover:bg-[#fff4f8] transition-colors"
              >
                {t.dashboard.viewAll} →
              </button>
            </div>
          )}

          {/* Aulia AI Preview Box */}
          <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-extrabold text-[#433343] flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#d46e97]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
                </svg>
                <span>{t.ai.title}</span>
              </div>
              <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-[#fcecf3] text-[#ca7595]">
                Free Tier
              </span>
            </div>
            <p className="text-xs text-[#8f7d8a] leading-relaxed">
              {t.ai.subtitle}
            </p>
            <button
              onClick={() => onNavigateTab('ai')}
              className="w-full py-2.5 rounded-xl bg-[#faedf3] text-[#ad5278] text-xs font-bold hover:bg-[#f6dce7] transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
              </svg>
              <span>{t.ai.send} prompt →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

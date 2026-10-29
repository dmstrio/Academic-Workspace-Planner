import React from 'react';
import { useApp } from '../context/AppContext';

export const StudyInsightsView: React.FC = () => {
  const { state, language, t } = useApp();

  const completedCount = state.tasks.filter((tItem) => tItem.status === 'Completed').length;
  const totalTasks = state.tasks.length;
  const rate = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const totalFocusMinutes = state.focusLogs.reduce((acc, curr) => acc + curr.minutes, 0);

  // Group focus minutes by day of week for the bar chart
  const weekDays =
    language === 'id'
      ? ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
      : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dailyStudyMinutes = [45, 60, 25, 75, 50, 90, 30]; // Sample weekly trend

  const exportCSV = () => {
    let csv = language === 'id'
      ? 'Tanggal,Aktivitas,Durasi (Menit)\r\n'
      : 'Date,Activity,Duration (Minutes)\r\n';

    state.focusLogs.forEach((log) => {
      csv += `${log.date},Pomodoro Focus Session,${log.minutes}\r\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aulias-academy-study-insights.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
            PERFORMANCE & PRODUCTIVITY
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
            {t.insights.title}
          </h1>
          <p className="text-xs text-[#8f7d8a] mt-1">
            {t.insights.subtitle}
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="px-3.5 py-2 rounded-xl bg-white border border-[#ead7e0] text-[#a65b78] text-xs font-bold hover:bg-[#fff4f8] transition-colors flex items-center gap-1.5 shadow-xs self-start sm:self-auto"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          <span>{t.insights.exportCsv}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric 1 */}
        <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card">
          <div className="text-[11px] font-semibold text-[#8f7d8a]">{t.insights.statCompletion}</div>
          <div className="text-3xl font-extrabold text-[#433343] mt-2">{rate}%</div>
          <div className="text-xs text-[#3c9d80] font-bold mt-1">
            {language === 'id'
              ? `${completedCount} dari ${totalTasks} tugas selesai`
              : `${completedCount} of ${totalTasks} tasks completed`}
          </div>
          <div className="w-full h-2 rounded-full bg-[#f4eaf0] mt-4 overflow-hidden">
            <div className="h-full bg-[#d46e97] rounded-full" style={{ width: `${rate}%` }} />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card">
          <div className="text-[11px] font-semibold text-[#8f7d8a]">{t.insights.statFocusHours}</div>
          <div className="text-3xl font-extrabold text-[#433343] mt-2">
            {(totalFocusMinutes / 60).toFixed(1)} {language === 'id' ? 'jam' : 'hrs'}
          </div>
          <div className="text-xs text-[#b34e77] font-bold mt-1">
            {totalFocusMinutes} {t.insights.chartMinutes}
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card">
          <div className="text-[11px] font-semibold text-[#8f7d8a]">{t.courses.title}</div>
          <div className="text-3xl font-extrabold text-[#433343] mt-2">{state.courses.length}</div>
          <div className="text-xs text-[#678cc3] font-bold mt-1">
            {state.schedules.length} {t.courses.schedule}
          </div>
        </div>
      </div>

      {/* Weekly Study Trend Chart */}
      <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
        <h3 className="text-sm font-extrabold text-[#433343]">{t.insights.chartTitle}</h3>
        <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-[#f0e5eb]">
          {weekDays.map((day, idx) => {
            const minutes = dailyStudyMinutes[idx];
            const heightPercent = Math.min(100, Math.round((minutes / 100) * 100));
            return (
              <div key={day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[10px] font-bold text-[#8f7d8a]">{minutes}m</span>
                <div
                  className="w-full max-w-[36px] bg-gradient-to-t from-[#d46e97] to-[#e8aac1] rounded-t-lg transition-all"
                  style={{ height: `${heightPercent}%` }}
                />
                <span className="text-[10px] font-bold text-[#a48b9a]">{day}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

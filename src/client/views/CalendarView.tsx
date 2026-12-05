import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const CalendarView: React.FC = () => {
  const { state, addTask, addPresentation, language, t } = useApp();
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [activityType, setActivityType] = useState<'task' | 'presentation'>('task');
  const [activityTitle, setActivityTitle] = useState('');
  const [activityTime, setActivityTime] = useState('10:00');
  const [activityCourseId, setActivityCourseId] = useState('');

  const getCourse = (courseId?: string) => state.courses.find((c) => c.id === courseId);

  const exportICS = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Aulias Academy//Academic Planner//ID',
      'CALSCALE:GREGORIAN',
    ];

    state.tasks.forEach((t) => {
      const stamp = t.due.replace(/[-:]/g, '').replace('T', 'T') + '00Z';
      ics.push(
        'BEGIN:VEVENT',
        `UID:task-${t.id}@aulias-academy`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
        `DTSTART:${stamp}`,
        `SUMMARY:Deadline: ${t.title}`,
        `DESCRIPTION:${t.description || ''}`,
        'END:VEVENT'
      );
    });

    ics.push('END:VCALENDAR');
    const blob = new Blob([ics.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aulias-academy-calendar.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const daysOfWeek = t.calendar.daysShort;
  const monthName = currentDate.toLocaleString(language === 'id' ? 'id-ID' : 'en-US', {
    month: 'long',
    year: 'numeric',
  });

  // Dynamic month grid calculation (Monday-first)
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0=Sun..6=Sat
  const startOffset = (firstDayOfMonth + 6) % 7; // 0=Mon..6=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = startOffset + daysInMonth > 35 ? 42 : 35;
  const today = new Date();

  const monthDays = Array.from({ length: totalCells }, (_, i) => {
    const dayNum = i - startOffset + 1;
    return dayNum > 0 && dayNum <= daysInMonth ? dayNum : null;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
            TIMETABLE & DEADLINES
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
            {t.calendar.title}
          </h1>
          <p className="text-xs text-[#8f7d8a] mt-1">
            {t.calendar.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode Segmented Control */}
          <div className="flex p-1 bg-[#f7eff3] rounded-xl border border-[#eedfe5]">
            {(['month', 'week', 'day'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                  viewMode === mode
                    ? 'bg-white text-[#ab5176] shadow-xs'
                    : 'text-[#a28b98] hover:text-[#ab5176]'
                }`}
              >
                {mode === 'month' ? t.calendar.month : mode === 'week' ? t.calendar.week : t.calendar.day}
              </button>
            ))}
          </div>

          <button
            onClick={exportICS}
            className="px-3.5 py-2 rounded-xl bg-white border border-[#ead7e0] text-[#a65b78] text-xs font-bold hover:bg-[#fff4f8] transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            <span>{t.calendar.exportIcs}</span>
          </button>
        </div>
      </div>

      {/* Month Subheader */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white rounded-2xl p-4 border border-[#f0e5eb] shadow-card">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}
            className="w-8 h-8 rounded-lg border border-[#f0e5eb] flex items-center justify-center text-[#8f7d8a] hover:bg-[#fff5f9]"
          >
            ‹
          </button>
          <span className="text-sm font-extrabold text-[#433343] capitalize">{monthName}</span>
          <button
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}
            className="w-8 h-8 rounded-lg border border-[#f0e5eb] flex items-center justify-center text-[#8f7d8a] hover:bg-[#fff5f9]"
          >
            ›
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[11px] text-[#8f7d8a]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#d46e97]" /> {t.nav.courses}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#9773be]" /> {t.nav.tasks}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#629bca]" /> {t.nav.presentations}
          </span>
        </div>
      </div>

      {/* Month View Grid */}
      {viewMode === 'month' && (
        <div className="bg-white rounded-3xl border border-[#f0e5eb] overflow-hidden shadow-card">
          <div className="grid grid-cols-7 border-b border-[#f0e5eb] bg-[#fdfafd] text-center">
            {daysOfWeek.map((d) => (
              <div key={d} className="py-2.5 text-[10px] sm:text-[11px] font-bold text-[#a48b9a]">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 divide-x divide-y divide-[#f6edf1]">
            {monthDays.map((d, idx) => {
              const isToday =
                d !== null &&
                today.getFullYear() === year &&
                today.getMonth() === month &&
                today.getDate() === d;
              const dateStr = d
                ? `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
                : null;
              const dayTasks = dateStr ? state.tasks.filter((t) => t.due.startsWith(dateStr)) : [];
              const dayPresentations = dateStr
                ? state.presentations.filter((p) => p.startsAt.startsWith(dateStr))
                : [];
              const weekday = d ? new Date(year, month, d).getDay() : -1;
              const daySchedules = d ? state.schedules.filter((s) => s.weekday === weekday) : [];

              return (
                <div
                  key={idx}
                  onClick={() => {
                    if (dateStr) {
                      setSelectedDateStr(dateStr);
                      setShowAddForm(false);
                    }
                  }}
                  className={`min-h-[75px] sm:min-h-[110px] p-1 sm:p-2 flex flex-col transition-colors ${
                    !d ? 'bg-[#faf7f9]/50' : 'bg-white hover:bg-[#fff5f9] cursor-pointer'
                  }`}
                >
                  {d && (
                    <div className="flex justify-between items-center mb-1">
                      <span
                        className={`w-5 h-5 sm:w-6 sm:h-6 rounded-lg text-[10px] sm:text-xs font-bold flex items-center justify-center ${
                          isToday ? 'bg-[#d46e97] text-white shadow-xs' : 'text-[#594253]'
                        }`}
                      >
                        {d}
                      </span>
                    </div>
                  )}

                  {/* Day Events preview */}
                  <div className="space-y-1 overflow-hidden">
                    {dayTasks.map((t) => (
                      <div
                        key={t.id}
                        className="text-[8px] sm:text-[9px] font-bold px-1 sm:px-1.5 py-0.5 rounded bg-[#f4effc] text-[#8062ab] truncate"
                        title={t.title}
                      >
                        {t.title}
                      </div>
                    ))}
                    {dayPresentations.map((p) => (
                      <div
                        key={p.id}
                        className="text-[8px] sm:text-[9px] font-bold px-1 sm:px-1.5 py-0.5 rounded bg-[#fff0df] text-[#a87739] truncate"
                        title={p.title}
                      >
                        {p.title}
                      </div>
                    ))}
                    {daySchedules.slice(0, 2).map((s) => {
                      const course = getCourse(s.courseId);
                      return (
                        <div
                          key={s.id}
                          className="text-[8px] sm:text-[9px] font-bold px-1 sm:px-1.5 py-0.5 rounded bg-[#fae6ee] text-[#b34e77] truncate"
                          title={`${course?.name || 'Kelas'} (${s.start})`}
                        >
                          {course?.name || 'Kelas'} ({s.start})
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Week / Day View Fallback representation */}
      {viewMode !== 'month' && (
        <div className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card space-y-4">
          <h3 className="text-sm font-extrabold text-[#433343]">
            {viewMode === 'week' ? 'Jadwal Mingguan Terstruktur' : 'Agenda Harian'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.schedules.map((s) => {
              const course = getCourse(s.courseId);
              const dayName = daysOfWeek[s.weekday] || 'Hari';
              return (
                <div
                  key={s.id}
                  className="p-4 rounded-2xl border border-[#f0e5eb] bg-[#fcfafb] flex items-start gap-3"
                >
                  <div
                    className="w-3 h-12 rounded-full"
                    style={{ backgroundColor: course?.color || '#d46e97' }}
                  />
                  <div>
                    <div className="text-xs font-extrabold text-[#433343]">{course?.name}</div>
                    <div className="text-[11px] text-[#8f7d8a]">
                      {dayName}, {s.start} - {s.end}
                    </div>
                    <div className="text-[10px] text-[#b34e77] font-semibold mt-1">{s.room}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Day Detail & Quick Add Modal */}
      {selectedDateStr && (() => {
        const selTasks = state.tasks.filter((item) => item.due.startsWith(selectedDateStr));
        const selPres = state.presentations.filter((item) => item.startsAt.startsWith(selectedDateStr));
        const selWeekday = new Date(`${selectedDateStr}T00:00:00`).getDay();
        const selSchedules = state.schedules.filter((s) => s.weekday === selWeekday);

        const handleAddActivity = (e: React.FormEvent) => {
          e.preventDefault();
          if (!activityTitle.trim()) return;
          if (activityType === 'task') {
            addTask({
              title: activityTitle.trim(),
              courseId: activityCourseId || undefined,
              due: `${selectedDateStr}T${activityTime || '23:59'}`,
              priority: 'Medium',
              status: 'To Do',
              reminderOffsetMinutes: 1440,
            });
          } else {
            addPresentation({
              title: activityTitle.trim(),
              courseId: activityCourseId || undefined,
              startsAt: `${selectedDateStr}T${activityTime || '10:00'}`,
              endsAt: `${selectedDateStr}T11:00`,
              location: 'Ruang Kelas',
              members: state.settings.userName,
              status: 'Upcoming',
              checklist: [
                { id: `chk-${Date.now()}-1`, title: 'Siapkan materi', done: false },
                { id: `chk-${Date.now()}-2`, title: 'Latihan presentasi', done: false },
              ],
            });
          }
          setActivityTitle('');
          setActivityCourseId('');
          setShowAddForm(false);
        };

        return (
          <div className="fixed inset-0 bg-[#362331]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#bb7593]">
                    {language === 'id' ? 'Agenda Tanggal' : 'Date Agenda'}
                  </div>
                  <h3 className="text-base font-extrabold text-[#433343]">{selectedDateStr}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDateStr(null)}
                  className="w-8 h-8 rounded-xl border border-[#f0e5eb] flex items-center justify-center text-[#8f7d8a] hover:bg-[#fff4f8]"
                >
                  ✕
                </button>
              </div>

              {/* Existing Activities on this Date */}
              <div className="space-y-2">
                {selSchedules.map((s) => {
                  const course = getCourse(s.courseId);
                  return (
                    <div key={s.id} className="p-3 rounded-2xl bg-[#fae6ee]/50 border border-[#f5d5e3] text-xs">
                      <div className="font-extrabold text-[#b34e77]">{course?.name || t.nav.courses}</div>
                      <div className="text-[11px] text-[#8f7d8a]">{s.start} - {s.end} · {s.room}</div>
                    </div>
                  );
                })}
                {selTasks.map((item) => (
                  <div key={item.id} className="p-3 rounded-2xl bg-[#f4effc] border border-[#e6dcf8] text-xs">
                    <div className="font-extrabold text-[#6c4f99]">{item.title}</div>
                    <div className="text-[11px] text-[#8f7d8a]">{t.nav.tasks} · {item.due.slice(11, 16)}</div>
                  </div>
                ))}
                {selPres.map((item) => (
                  <div key={item.id} className="p-3 rounded-2xl bg-[#fff0df] border border-[#fae0c3] text-xs">
                    <div className="font-extrabold text-[#a87739]">{item.title}</div>
                    <div className="text-[11px] text-[#8f7d8a]">{t.nav.presentations} · {item.startsAt.slice(11, 16)}</div>
                  </div>
                ))}
                {selSchedules.length === 0 && selTasks.length === 0 && selPres.length === 0 && (
                  <div className="p-4 rounded-2xl bg-[#fcfafb] border border-[#f0e5eb] text-center text-xs text-[#8f7d8a]">
                    {language === 'id' ? 'Belum ada kegiatan di tanggal ini.' : 'No activities scheduled for this date.'}
                  </div>
                )}
              </div>

              {/* Toggle / Quick Add Form */}
              {!showAddForm ? (
                <button
                  type="button"
                  onClick={() => setShowAddForm(true)}
                  className="w-full py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-colors shadow-sm"
                >
                  + {language === 'id' ? 'Tambah Kegiatan di Tanggal Ini' : 'Add Activity on This Date'}
                </button>
              ) : (
                <form onSubmit={handleAddActivity} className="pt-3 border-t border-[#f0e5eb] space-y-3">
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#faf5f8] rounded-xl border border-[#f0e5eb]">
                    <button
                      type="button"
                      onClick={() => setActivityType('task')}
                      className={`py-1.5 rounded-lg text-xs font-bold ${
                        activityType === 'task' ? 'bg-white text-[#b34e77] shadow-xs' : 'text-[#8f7d8a]'
                      }`}
                    >
                      {t.quickAdd.tabTask}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivityType('presentation')}
                      className={`py-1.5 rounded-lg text-xs font-bold ${
                        activityType === 'presentation' ? 'bg-white text-[#b34e77] shadow-xs' : 'text-[#8f7d8a]'
                      }`}
                    >
                      {t.quickAdd.tabPres}
                    </button>
                  </div>

                  <input
                    type="text"
                    required
                    value={activityTitle}
                    onChange={(e) => setActivityTitle(e.target.value)}
                    placeholder={language === 'id' ? 'Judul kegiatan / tugas...' : 'Activity / task title...'}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#e9dfe5] text-xs"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="time"
                      value={activityTime}
                      onChange={(e) => setActivityTime(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-[#e9dfe5] text-xs"
                    />
                    <select
                      value={activityCourseId}
                      onChange={(e) => setActivityCourseId(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-[#e9dfe5] text-xs bg-white"
                    >
                      <option value="">-</option>
                      {state.courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 rounded-xl border border-[#ead7e0] text-[#a65b78] text-xs font-bold"
                    >
                      {t.common.cancel}
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d]"
                    >
                      {t.common.save}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
};

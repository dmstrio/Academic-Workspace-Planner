import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const CoursesView: React.FC = () => {
  const { state, addCourse, updateCourse, deleteCourse, addSchedule, deleteSchedule, language, t } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [lecturer, setLecturer] = useState('');
  const [room, setRoom] = useState('');
  const [color, setColor] = useState('#d8759b');
  const [schedWeekday, setSchedWeekday] = useState(1);
  const [schedStart, setSchedStart] = useState('08:00');
  const [schedEnd, setSchedEnd] = useState('09:40');

  const openEditModal = (course: typeof state.courses[number]) => {
    setEditingId(course.id);
    setName(course.name);
    setCode(course.code);
    setLecturer(course.lecturer);
    setRoom(course.room || '');
    setColor(course.color);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const payload = {
      name: name.trim(),
      code: code.trim().toUpperCase(),
      lecturer: lecturer.trim(),
      room: room.trim(),
      color,
    };
    if (editingId) {
      updateCourse(editingId, payload);
    } else {
      addCourse(payload);
    }
    setEditingId(null);
    setName('');
    setCode('');
    setLecturer('');
    setRoom('');
    setModalOpen(false);
  };

  const colorPalette = ['#d8759b', '#a789cf', '#7d9ec4', '#8cbcaa', '#e6a7bd', '#d4a16b'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
            {state.settings.semester.toUpperCase()}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
            {t.courses.title}
          </h1>
          <p className="text-xs text-[#8f7d8a] mt-1">
            {t.courses.subtitle}
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>{t.courses.addBtn}</span>
        </button>
      </div>

      {/* Courses Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {state.courses.map((course) => {
          const courseSchedules = state.schedules.filter((s) => s.courseId === course.id);
          const courseTasks = state.tasks.filter((t) => t.courseId === course.id);

          return (
            <div
              key={course.id}
              className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card flex flex-col justify-between hover:border-[#e9ccd9] transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-extrabold text-sm shadow-xs"
                      style={{ backgroundColor: course.color }}
                    >
                      {course.code ? course.code.slice(0, 2) : 'MK'}
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#433343] leading-snug">
                        {course.name}
                      </h3>
                      <div className="text-[10px] font-bold text-[#8f7d8a]">{course.code}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => openEditModal(course)}
                      className="w-7 h-7 rounded-lg border border-[#f0e5eb] flex items-center justify-center text-[#8f7d8a] hover:text-[#b34e77] hover:bg-[#fff4f8] transition-colors"
                      title={t.common.edit}
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(t.courses.deleteConfirm)) {
                          deleteCourse(course.id);
                        }
                      }}
                      className="w-7 h-7 rounded-lg border border-[#f0e5eb] flex items-center justify-center text-[#ca7595] hover:bg-[#fff0f1] transition-colors"
                      title={t.common.delete}
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-[#8f7d8a] pt-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#6f5e6a]">{t.courses.lecturer}:</span>
                    <span className="truncate">{course.lecturer || t.courses.lecturer}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#6f5e6a]">{t.courses.room}:</span>
                    <span className="truncate">{course.room || t.courses.room}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#6f5e6a]">{t.courses.schedule}:</span>
                    <span>{courseSchedules.length} {t.courses.schedule}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#f6edf1] mt-4 flex items-center justify-between text-[11px]">
                <span className="font-bold text-[#b34e77]">
                  {courseTasks.length} {t.nav.tasks}
                </span>
                <span className="text-[10px] text-[#8f7d8a]">{state.settings.semester}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Course Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-[#362331]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#433343]">
                {editingId ? t.common.edit : t.courses.modalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-xl border border-[#f0e5eb] flex items-center justify-center text-[#8f7d8a] hover:bg-[#fff4f8]"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  {t.courses.courseName} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Manajemen Strategik"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#433343] mb-1">
                    {t.courses.courseCode}
                  </label>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="MN501"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#433343] mb-1">
                    {t.courses.room}
                  </label>
                  <input
                    type="text"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    placeholder="Gedung B · R201"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  {t.courses.lecturer}
                </label>
                <input
                  type="text"
                  value={lecturer}
                  onChange={(e) => setLecturer(e.target.value)}
                  placeholder="Dr. Nama Dosen"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1.5">
                  {t.courses.selectColor}
                </label>
                <div className="flex items-center gap-2">
                  {colorPalette.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-7 h-7 rounded-full transition-transform ${
                        color === c ? 'scale-110 ring-2 ring-offset-2 ring-[#d8759b]' : ''
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              {editingId && (
                <div className="pt-2 border-t border-[#f6edf1] space-y-2">
                  <label className="block text-[11px] font-bold text-[#433343]">
                    {t.courses.schedule}
                  </label>
                  <div className="space-y-1.5 max-h-28 overflow-y-auto">
                    {state.schedules
                      .filter((s) => s.courseId === editingId)
                      .map((s) => (
                        <div
                          key={s.id}
                          className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#faf7f9] text-[11px]"
                        >
                          <span className="font-semibold text-[#433343]">
                            {t.calendar.daysShort[(s.weekday + 6) % 7]} · {s.start} - {s.end}
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteSchedule(s.id)}
                            className="text-[#c75f6a] font-bold hover:underline"
                          >
                            {t.common.delete}
                          </button>
                        </div>
                      ))}
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    <select
                      value={schedWeekday}
                      onChange={(e) => setSchedWeekday(Number(e.target.value))}
                      className="col-span-2 px-2 py-1.5 rounded-lg border border-[#e9dfe5] text-[11px] bg-white"
                    >
                      <option value={1}>{language === 'id' ? 'Senin' : 'Monday'}</option>
                      <option value={2}>{language === 'id' ? 'Selasa' : 'Tuesday'}</option>
                      <option value={3}>{language === 'id' ? 'Rabu' : 'Wednesday'}</option>
                      <option value={4}>{language === 'id' ? 'Kamis' : 'Thursday'}</option>
                      <option value={5}>{language === 'id' ? 'Jumat' : 'Friday'}</option>
                      <option value={6}>{language === 'id' ? 'Sabtu' : 'Saturday'}</option>
                      <option value={0}>{language === 'id' ? 'Minggu' : 'Sunday'}</option>
                    </select>
                    <input
                      type="time"
                      value={schedStart}
                      onChange={(e) => setSchedStart(e.target.value)}
                      className="px-1.5 py-1.5 rounded-lg border border-[#e9dfe5] text-[11px]"
                    />
                    <input
                      type="time"
                      value={schedEnd}
                      onChange={(e) => setSchedEnd(e.target.value)}
                      className="px-1.5 py-1.5 rounded-lg border border-[#e9dfe5] text-[11px]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addSchedule({
                        courseId: editingId,
                        weekday: schedWeekday,
                        start: schedStart,
                        end: schedEnd,
                        room: room || 'Ruang Kelas',
                      });
                    }}
                    className="w-full py-1.5 rounded-xl bg-[#faedf3] text-[#ad5278] text-[11px] font-bold hover:bg-[#f6dce7] transition-colors"
                  >
                    + {language === 'id' ? 'Tambah Jam Kuliah' : 'Add Class Time'}
                  </button>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#ead7e0] text-[#a65b78] text-xs font-bold hover:bg-[#fff4f8]"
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
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const PresentationsView: React.FC = () => {
  const { state, addPresentation, updatePresentation, togglePresentationChecklist, deletePresentation, t } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [courseId, setCourseId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00');
  const [location, setLocation] = useState('Ruang Kelas');
  const [members, setMembers] = useState('Aulia');
  const [description, setDescription] = useState('');

  const getCourse = (id?: string) => state.courses.find((c) => c.id === id);

  const openEditModal = (pres: typeof state.presentations[number]) => {
    setEditingId(pres.id);
    setTitle(pres.title);
    setTopic(pres.topic || '');
    setCourseId(pres.courseId || '');
    setDate(pres.startsAt.slice(0, 10));
    setTime(pres.startsAt.slice(11, 16) || '10:00');
    setLocation(pres.location || 'Ruang Kelas');
    setMembers(pres.members || 'Aulia');
    setDescription(pres.description || '');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    const payload = {
      title: title.trim(),
      topic: topic.trim() || undefined,
      courseId: courseId || undefined,
      startsAt: `${date}T${time || '10:00'}`,
      endsAt: `${date}T11:00`,
      location: location.trim(),
      members: members.trim(),
      description: description.trim() || undefined,
    };

    if (editingId) {
      updatePresentation(editingId, payload);
    } else {
      addPresentation({
        ...payload,
        status: 'Upcoming',
        checklist: [
          { id: `chk-${Date.now()}-1`, title: 'Kumpulkan referensi materi', done: true },
          { id: `chk-${Date.now()}-2`, title: 'Susun outline slide presentasi', done: false },
          { id: `chk-${Date.now()}-3`, title: 'Finalisasi slide & latihan', done: false },
        ],
      });
    }

    setEditingId(null);
    setTitle('');
    setTopic('');
    setDate('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
            SPEECH & GROUP WORK
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
            {t.presentations.title}
          </h1>
          <p className="text-xs text-[#8f7d8a] mt-1">
            {t.presentations.subtitle}
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>{t.presentations.addBtn}</span>
        </button>
      </div>

      {/* Presentations Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {state.presentations.map((pres) => {
          const course = getCourse(pres.courseId);
          const completedChecks = pres.checklist.filter((c) => c.done).length;
          const progressPercent =
            pres.checklist.length > 0 ? Math.round((completedChecks / pres.checklist.length) * 100) : 0;

          return (
            <div
              key={pres.id}
              className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card flex flex-col justify-between space-y-4 hover:border-[#e9ccd9] transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    {course && (
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white inline-block mb-1.5"
                        style={{ backgroundColor: course.color }}
                      >
                        {course.name}
                      </span>
                    )}
                    <h3 className="text-base font-extrabold text-[#433343] leading-snug">
                      {pres.title}
                    </h3>
                    {pres.topic && (
                      <div className="text-xs text-[#8f7d8a] font-medium mt-0.5">{pres.topic}</div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => openEditModal(pres)}
                      className="w-7 h-7 rounded-lg border border-[#f0e5eb] flex items-center justify-center text-[#8f7d8a] hover:text-[#b34e77] hover:bg-[#fff4f8] transition-colors"
                      title={t.common.edit}
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => deletePresentation(pres.id)}
                      className="w-7 h-7 rounded-lg border border-[#f0e5eb] flex items-center justify-center text-[#ca7595] hover:bg-[#fff0f1] transition-colors"
                      title={t.common.delete}
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-[#713f55] bg-[#fffafc] p-3 rounded-2xl border border-[#f5edf1]">
                  <div>{pres.startsAt.slice(0, 10)} ({pres.startsAt.slice(11, 16)})</div>
                  <div>{pres.location || t.presentations.location}</div>
                  <div className="col-span-2">{pres.members || t.presentations.members}</div>
                </div>

                {/* Preparation Checklist */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#433343]">
                    <span>{t.presentations.checklistTitle}</span>
                    <span className="text-[#b34e77]">{progressPercent}%</span>
                  </div>

                  <div className="w-full bg-[#f6edf1] rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-[#d46e97] h-full rounded-full transition-all"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {pres.checklist.map((chk) => (
                      <label
                        key={chk.id}
                        className="flex items-center gap-2.5 text-xs text-[#433343] cursor-pointer hover:bg-[#fff7fa] p-1.5 rounded-xl transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={chk.done}
                          onChange={() => togglePresentationChecklist(pres.id, chk.id)}
                          className="rounded border-[#e9b3c8] text-[#d46e97] focus:ring-[#f6dce7]"
                        />
                        <span className={chk.done ? 'line-through text-gray-400' : ''}>
                          {chk.title}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Presentation Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-[#362331]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#433343]">{t.presentations.modalTitle}</h3>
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
                  {t.presentations.topicLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Analisis Portofolio Saham"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  Topik / Fokus Bahasan
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Model CAPM dan Efisiensi Pasar"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  {t.tasks.courseSelect}
                </label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee] bg-white"
                >
                  <option value="">-</option>
                  {state.courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#433343] mb-1">
                    {t.presentations.dateLabel} *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#433343] mb-1">
                    Time (24h)
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  {t.presentations.membersLabel}
                </label>
                <input
                  type="text"
                  value={members}
                  onChange={(e) => setMembers(e.target.value)}
                  placeholder="Aulia, Sarah, Rian"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  {t.presentations.location}
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Gedung A · R204"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  Notes
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Notes..."
                  rows={2}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee] resize-none"
                />
              </div>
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

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const PresentationsView: React.FC = () => {
  const { state, addPresentation, togglePresentationChecklist, deletePresentation } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    addPresentation({
      title: title.trim(),
      topic: topic.trim() || undefined,
      courseId: courseId || undefined,
      startsAt: `${date}T${time || '10:00'}`,
      endsAt: `${date}T11:00`,
      location: location.trim(),
      members: members.trim(),
      description: description.trim() || undefined,
      status: 'Upcoming',
      checklist: [
        { id: `chk-${Date.now()}-1`, title: 'Kumpulkan referensi materi', done: true },
        { id: `chk-${Date.now()}-2`, title: 'Susun outline slide presentasi', done: false },
        { id: `chk-${Date.now()}-3`, title: 'Finalisasi slide & latihan', done: false },
      ],
    });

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
            Presentations
          </h1>
          <p className="text-xs text-[#8f7d8a] mt-1">
            Persiapan materi presentasi individu & kelompok, checklist slide, dan jadwal ruangan.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>Jadwalkan Presentasi</span>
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

                  <button
                    onClick={() => deletePresentation(pres.id)}
                    className="w-7 h-7 rounded-lg border border-[#f0e5eb] flex items-center justify-center text-[#ca7595] hover:bg-[#fff0f1] transition-colors flex-shrink-0"
                    title="Hapus presentasi"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-[#713f55] bg-[#fffafc] p-3 rounded-2xl border border-[#f5edf1]">
                  <div>📅 {pres.startsAt.slice(0, 10)} ({pres.startsAt.slice(11, 16)} WIB)</div>
                  <div>📍 {pres.location || 'Ruang Kelas'}</div>
                  <div className="col-span-2">👥 {pres.members || 'Anggota Mandiri'}</div>
                </div>

                {/* Checklist Section */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs font-extrabold text-[#433343]">
                    <span>Persiapan Presentasi</span>
                    <span className="text-[11px] text-[#b34e77] font-bold">
                      {completedChecks} / {pres.checklist.length} ({progressPercent}%)
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-2 rounded-full bg-[#faedf3] overflow-hidden">
                    <div
                      className="h-full bg-[#d46e97] rounded-full transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {pres.checklist.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => togglePresentationChecklist(pres.id, item.id)}
                        className="w-full flex items-center gap-2.5 p-2 rounded-xl text-left hover:bg-[#fff7fa] transition-colors text-xs text-[#433343]"
                      >
                        <span
                          className={`w-4 h-4 rounded-md border flex items-center justify-center text-[10px] ${
                            item.done
                              ? 'bg-[#d46e97] border-[#d46e97] text-white'
                              : 'border-[#e0ccd6] bg-white'
                          }`}
                        >
                          {item.done ? '✓' : ''}
                        </span>
                        <span className={item.done ? 'line-through text-gray-400' : 'font-medium'}>
                          {item.title}
                        </span>
                      </button>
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
              <h3 className="text-base font-extrabold text-[#433343]">Jadwalkan Presentasi</h3>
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
                  Judul Presentasi *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Analisis Tren FinTech"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  Mata Kuliah Terkait
                </label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee] bg-white"
                >
                  <option value="">Pilih Mata Kuliah</option>
                  {state.courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#433343] mb-1">
                    Tanggal *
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
                    Jam Mulai
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#433343] mb-1">
                    Lokasi / Ruangan
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ruang 302"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#433343] mb-1">
                    Anggota Kelompok
                  </label>
                  <input
                    type="text"
                    value={members}
                    onChange={(e) => setMembers(e.target.value)}
                    placeholder="Aulia, Budi, Siti"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  Deskripsi / Catatan Materi
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Catatan topik atau pembagian tugas kelompok..."
                  rows={2}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee] resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#ead7e0] text-[#a65b78] text-xs font-bold hover:bg-[#fff4f8]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d]"
              >
                Jadwalkan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

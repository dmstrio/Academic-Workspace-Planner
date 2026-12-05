import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const TasksView: React.FC = () => {
  const { state, toggleTask, addTask, updateTask, deleteTask, t } = useApp();
  const [filter, setFilter] = useState<'All' | 'To Do' | 'Completed'>('All');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [courseId, setCourseId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('23:59');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [description, setDescription] = useState('');

  const getCourse = (id?: string) => state.courses.find((c) => c.id === id);

  const filteredTasks = state.tasks
    .filter((tItem) => {
      if (filter === 'To Do') return tItem.status !== 'Completed';
      if (filter === 'Completed') return tItem.status === 'Completed';
      return true;
    })
    .filter((tItem) => tItem.title.toLowerCase().includes(search.toLowerCase()));

  const openEditTask = (task: typeof state.tasks[number]) => {
    setEditingId(task.id);
    setTitle(task.title);
    setCourseId(task.courseId || '');
    setDueDate(task.due.slice(0, 10));
    setDueTime(task.due.slice(11, 16) || '23:59');
    setPriority(task.priority);
    setDescription(task.description || '');
    setModalOpen(true);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dueDate) return;

    const payload = {
      title: title.trim(),
      courseId: courseId || undefined,
      description: description.trim() || undefined,
      due: `${dueDate}T${dueTime || '23:59'}`,
      priority,
    };

    if (editingId) {
      updateTask(editingId, payload);
    } else {
      addTask({
        ...payload,
        status: 'To Do',
        reminderOffsetMinutes: 1440,
      });
    }

    setEditingId(null);
    setTitle('');
    setDescription('');
    setDueDate('');
    setModalOpen(false);
  };

  const filterLabels: Record<'All' | 'To Do' | 'Completed', string> = {
    All: t.tasks.filterAll,
    'To Do': t.tasks.filterTodo,
    Completed: t.tasks.filterCompleted,
  };

  const priorityLabels: Record<'High' | 'Medium' | 'Low', string> = {
    High: t.tasks.priorityHigh,
    Medium: t.tasks.priorityMed,
    Low: t.tasks.priorityLow,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
            ACADEMIC ASSIGNMENTS
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
            {t.tasks.title}
          </h1>
          <p className="text-xs text-[#8f7d8a] mt-1">
            {t.tasks.subtitle}
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>{t.tasks.addBtn}</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#f0e5eb] shadow-card">
        {/* Status Filters */}
        <div className="flex p-1 bg-[#f7eff3] rounded-xl border border-[#eedfe5] self-start sm:self-auto">
          {(['All', 'To Do', 'Completed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filter === status
                  ? 'bg-white text-[#ab5176] shadow-xs'
                  : 'text-[#a28b98] hover:text-[#ab5176]'
              }`}
            >
              {filterLabels[status]}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[220px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.tasks.searchPlaceholder}
            className="w-full pl-9 pr-3.5 py-1.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
          />
          <svg
            className="w-4 h-4 text-[#b697a7] absolute left-3 top-2.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
      </div>

      {/* Tasks List */}
      <div className="bg-white rounded-3xl border border-[#f0e5eb] shadow-card divide-y divide-[#f6edf1] overflow-hidden">
        {filteredTasks.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#fae6ee] text-[#b34e77] flex items-center justify-center mx-auto mb-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <div className="text-sm font-bold text-[#433343]">{t.tasks.noTasks}</div>
            <p className="text-xs text-[#8f7d8a]">
              {t.dashboard.noTasks}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const course = getCourse(task.courseId);
            const isDone = task.status === 'Completed';

            return (
              <div key={task.id} className="p-4 sm:p-5 flex items-start gap-4 hover:bg-[#fffbfd] transition-colors">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center mt-0.5 transition-colors flex-shrink-0 ${
                    isDone
                      ? 'bg-[#3c9d80] border-[#3c9d80] text-white shadow-xs'
                      : 'border-[#e9b3c8] bg-white hover:border-[#d46e97]'
                  }`}
                >
                  {isDone && (
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className={`text-sm font-extrabold ${
                        isDone ? 'line-through text-gray-400' : 'text-[#433343]'
                      }`}
                    >
                      {task.title}
                    </h3>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-[#ca7595] hover:text-[#aa456d] p-1"
                      title={t.common.delete}
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>

                  {task.description && (
                    <p className="text-xs text-[#8f7d8a] mt-1 leading-relaxed">
                      {task.description}
                    </p>
                  )}

                  {/* Checklist Sub-items if any */}
                  {task.checklist && task.checklist.length > 0 && (
                    <div className="mt-3 space-y-1.5 pl-2 border-l-2 border-[#f6dce7]">
                      {task.checklist.map((chk) => (
                        <div key={chk.id} className="text-[11px] flex items-center gap-2 text-[#713f55]">
                          <span>{chk.done ? '☑' : '☐'}</span>
                          <span className={chk.done ? 'line-through text-gray-400' : ''}>{chk.title}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Meta Chips */}
                  <div className="flex items-center gap-2 mt-3 flex-wrap">
                    {course && (
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: course.color }}
                      >
                        {course.name}
                      </span>
                    )}

                    <span className="text-[10px] font-bold text-[#8f7d8a] bg-[#f5edf2] px-2 py-0.5 rounded-md">
                      {t.tasks.due}: {task.due.replace('T', ' ')}
                    </span>

                    <span
                      className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wide ${
                        task.priority === 'High'
                          ? 'bg-rose-100 text-rose-700'
                          : task.priority === 'Medium'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {priorityLabels[task.priority]}
                    </span>

                    <button
                      onClick={() => openEditTask(task)}
                      className="ml-auto text-[10px] font-bold text-[#8f7d8a] hover:text-[#b34e77]"
                    >
                      {t.common.edit}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Task Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-[#362331]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleCreateTask}
            className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#433343]">
                {editingId ? t.common.edit : t.tasks.modalTitle}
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
                  {t.tasks.taskTitle} *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Analisis Laporan Keuangan"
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
                    {t.tasks.dueDateLabel} *
                  </label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#433343] mb-1">
                    Time (24h)
                  </label>
                  <input
                    type="time"
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  {t.tasks.priorityLabel}
                </label>
                <div className="flex gap-2">
                  {(['High', 'Medium', 'Low'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors ${
                        priority === p
                          ? 'bg-[#faedf3] border-[#d8759b] text-[#ac456e]'
                          : 'border-[#e9dfe5] text-[#8f7d8a] hover:bg-[#fff9fc]'
                      }`}
                    >
                      {priorityLabels[p]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  Notes
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Notes or instructions..."
                  rows={3}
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

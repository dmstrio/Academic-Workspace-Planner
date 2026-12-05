import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';

export const QuickAddModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const { state, addTask, addCourse, addPresentation, addFileReference, t } = useApp();
  const [activeTab, setActiveTab] = useState<'task' | 'course' | 'presentation' | 'file'>('task');

  // Task form
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCourseId, setTaskCourseId] = useState('');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskPriority, setTaskPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');

  // Course form
  const [courseName, setCourseName] = useState('');
  const [courseCode, setCourseCode] = useState('');

  // Presentation form
  const [presTitle, setPresTitle] = useState('');
  const [presDate, setPresDate] = useState('');

  // File form
  const [fileTitle, setFileTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  if (!isOpen) return null;

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim() || !taskDueDate) return;
    addTask({
      title: taskTitle.trim(),
      courseId: taskCourseId || undefined,
      due: `${taskDueDate}T23:59`,
      priority: taskPriority,
      status: 'To Do',
      reminderOffsetMinutes: 1440,
    });
    setTaskTitle('');
    setTaskDueDate('');
    onClose();
  };

  const handleCourseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseName.trim()) return;
    addCourse({
      name: courseName.trim(),
      code: courseCode.trim().toUpperCase(),
      lecturer: 'Dosen Pengampu',
      color: '#d8759b',
    });
    setCourseName('');
    setCourseCode('');
    onClose();
  };

  const handlePresSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!presTitle.trim() || !presDate) return;
    addPresentation({
      title: presTitle.trim(),
      startsAt: `${presDate}T10:00`,
      endsAt: `${presDate}T11:00`,
      status: 'Upcoming',
      checklist: [
        { id: `c-${Date.now()}-1`, title: 'Preparation Slides', done: false },
        { id: `c-${Date.now()}-2`, title: 'Rehearsal', done: false },
      ],
    });
    setPresTitle('');
    setPresDate('');
    onClose();
  };

  const handleFileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileTitle.trim() || !selectedFile) return;
    if (!supabase) {
      alert('Supabase belum terhubung.');
      return;
    }

    setUploading(true);
    try {
      const ext = selectedFile.name.split('.').pop() || 'bin';
      const filePath = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from('academic-files')
        .upload(filePath, selectedFile);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('academic-files')
        .getPublicUrl(filePath);

      addFileReference({
        title: fileTitle.trim(),
        driveUrl: urlData.publicUrl,
        source: 'LINK',
        mimeType: selectedFile.type || 'application/octet-stream',
      });
      setFileTitle('');
      setSelectedFile(null);
      onClose();
    } catch (err) {
      console.error('Supabase upload failed:', err);
      alert('Gagal mengunggah berkas ke Supabase Storage.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#362331]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
        {/* Modal Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-[#433343]">{t.quickAdd.modalTitle}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl border border-[#f0e5eb] flex items-center justify-center text-[#8f7d8a] hover:bg-[#fff4f8]"
          >
            ✕
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex p-1 bg-[#f7eff3] rounded-2xl border border-[#eedfe5] gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('task')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'task' ? 'bg-white text-[#ab5176] shadow-xs' : 'text-[#a28b98]'
            }`}
          >
            {t.quickAdd.tabTask}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('course')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'course' ? 'bg-white text-[#ab5176] shadow-xs' : 'text-[#a28b98]'
            }`}
          >
            {t.quickAdd.tabCourse}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('presentation')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'presentation' ? 'bg-white text-[#ab5176] shadow-xs' : 'text-[#a28b98]'
            }`}
          >
            {t.quickAdd.tabPres}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('file')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'file' ? 'bg-white text-[#ab5176] shadow-xs' : 'text-[#a28b98]'
            }`}
          >
            {t.quickAdd.tabDrive}
          </button>
        </div>

        {/* Form Body */}
        {activeTab === 'task' && (
          <form onSubmit={handleTaskSubmit} className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-[#433343] mb-1">
                {t.quickAdd.titleLabel} *
              </label>
              <input
                type="text"
                required
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Title..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#433343] mb-1">
                {t.quickAdd.courseLabel}
              </label>
              <select
                value={taskCourseId}
                onChange={(e) => setTaskCourseId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#e9dfe5] text-xs bg-white"
              >
                <option value="">-</option>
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
                  {t.quickAdd.dueDateLabel} *
                </label>
                <input
                  type="date"
                  required
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#e9dfe5] text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  {t.quickAdd.priorityLabel}
                </label>
                <select
                  value={taskPriority}
                  onChange={(e) => setTaskPriority(e.target.value as 'High' | 'Medium' | 'Low')}
                  className="w-full px-3 py-2 rounded-xl border border-[#e9dfe5] text-xs bg-white"
                >
                  <option value="High">{t.tasks.priorityHigh}</option>
                  <option value="Medium">{t.tasks.priorityMed}</option>
                  <option value="Low">{t.tasks.priorityLow}</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-[#ead7e0] text-[#a65b78] text-xs font-bold"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d]"
              >
                {t.quickAdd.saveBtn}
              </button>
            </div>
          </form>
        )}

        {activeTab === 'course' && (
          <form onSubmit={handleCourseSubmit} className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-[#433343] mb-1">
                {t.courses.courseName} *
              </label>
              <input
                type="text"
                required
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                placeholder="Contoh: Metodologi Penelitian"
                className="w-full px-3.5 py-2 rounded-xl border border-[#e9dfe5] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#433343] mb-1">
                {t.courses.courseCode}
              </label>
              <input
                type="text"
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value)}
                placeholder="MP201"
                className="w-full px-3.5 py-2 rounded-xl border border-[#e9dfe5] text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-[#ead7e0] text-[#a65b78] text-xs font-bold"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d]"
              >
                {t.quickAdd.saveBtn}
              </button>
            </div>
          </form>
        )}

        {activeTab === 'presentation' && (
          <form onSubmit={handlePresSubmit} className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-[#433343] mb-1">
                {t.presentations.topicLabel} *
              </label>
              <input
                type="text"
                required
                value={presTitle}
                onChange={(e) => setPresTitle(e.target.value)}
                placeholder="Judul topik presentasi..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#e9dfe5] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#433343] mb-1">
                {t.presentations.dateLabel} *
              </label>
              <input
                type="date"
                required
                value={presDate}
                onChange={(e) => setPresDate(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#e9dfe5] text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-[#ead7e0] text-[#a65b78] text-xs font-bold"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d]"
              >
                {t.quickAdd.saveBtn}
              </button>
            </div>
          </form>
        )}

        {activeTab === 'file' && (
          <form onSubmit={handleFileSubmit} className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-[#433343] mb-1">
                {t.files.fileTitle} *
              </label>
              <input
                type="text"
                required
                value={fileTitle}
                onChange={(e) => setFileTitle(e.target.value)}
                placeholder="Contoh: Modul 01 Kuliah"
                className="w-full px-3.5 py-2 rounded-xl border border-[#e9dfe5] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#433343] mb-1">
                {t.files.addBtn} *
              </label>
              <input
                type="file"
                required
                onChange={(e) => {
                  const f = e.target.files?.[0] || null;
                  setSelectedFile(f);
                  if (f && !fileTitle) {
                    setFileTitle(f.name.replace(/\.[^/.]+$/, ''));
                  }
                }}
                className="w-full px-3 py-2 rounded-xl border border-[#e9dfe5] text-xs bg-[#fcfafb] file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#faedf3] file:text-[#b34e77]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-[#ead7e0] text-[#a65b78] text-xs font-bold"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                disabled={uploading}
                className="px-5 py-2 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] disabled:opacity-50"
              >
                {uploading ? '...' : t.quickAdd.saveBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

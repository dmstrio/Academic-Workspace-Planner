import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';

export const FilesView: React.FC = () => {
  const { state, addFileReference, deleteFileReference, language, t } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [uploadMode, setUploadMode] = useState<'upload' | 'link'>('upload');
  const [title, setTitle] = useState('');
  const [driveUrl, setDriveUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [courseId, setCourseId] = useState('');

  const getCourse = (id?: string) => state.courses.find((c) => c.id === id);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (uploadMode === 'upload') {
      if (!selectedFile) return;
      if (!supabase) {
        alert(language === 'id' ? 'Supabase belum terhubung.' : 'Supabase is not connected.');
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
          title: title.trim(),
          driveUrl: urlData.publicUrl,
          courseId: courseId || undefined,
          source: 'LINK',
          mimeType: selectedFile.type || 'application/octet-stream',
        });

        setTitle('');
        setSelectedFile(null);
        setCourseId('');
        setModalOpen(false);
      } catch (err) {
        console.error('Supabase upload failed:', err);
        alert(
          language === 'id'
            ? 'Gagal mengunggah berkas ke Supabase Storage. Pastikan bucket academic-files sudah dibuat.'
            : 'Failed to upload file to Supabase Storage. Ensure the academic-files bucket exists.'
        );
      } finally {
        setUploading(false);
      }
      return;
    }

    const cleanUrl = driveUrl.trim();
    if (!cleanUrl) return;

    if (!cleanUrl.startsWith('https://')) {
      alert(
        language === 'id'
          ? 'Demi keamanan privasi, tautan berkas harus menggunakan protokol HTTPS aman (https://).'
          : 'For privacy security, links must use a secure HTTPS protocol (https://).'
      );
      return;
    }

    addFileReference({
      title: title.trim(),
      driveUrl: cleanUrl,
      courseId: courseId || undefined,
      source: 'LINK',
      mimeType: cleanUrl.includes('presentation')
        ? 'application/vnd.google-apps.presentation'
        : 'application/pdf',
    });

    setTitle('');
    setDriveUrl('');
    setCourseId('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#bb7593]">
            SUPABASE CLOUD STORAGE
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
            {t.files.title}
          </h1>
          <p className="text-xs text-[#8f7d8a] mt-1">
            {t.files.subtitle}
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>{t.files.addBtn}</span>
        </button>
      </div>

      {/* Zero Cost & Privacy Notice */}
      <div className="bg-gradient-to-r from-[#fae5ee] via-[#fff4f8] to-white rounded-3xl p-6 border border-[#f0dce6] shadow-card flex items-start gap-4">
        <div className="w-10 h-10 rounded-2xl bg-[#f8dbe7] text-[#b34e77] flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
          </svg>
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-extrabold text-[#433343]">
            {t.files.privacyCardTitle}
          </h3>
          <p className="text-xs text-[#8f7d8a] leading-relaxed">
            {t.files.privacyCardDesc}
          </p>
        </div>
      </div>

      {/* File Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {state.files.length === 0 ? (
          <div className="col-span-full bg-white rounded-3xl p-10 text-center border border-[#f0e5eb] shadow-card space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#fae6ee] text-[#b34e77] flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          </svg>
        </div>
            <div className="text-sm font-bold text-[#433343]">{t.files.noFiles}</div>
            <p className="text-xs text-[#8f7d8a]">
              {t.files.privacyCardDesc}
            </p>
          </div>
        ) : (
          state.files.map((file) => {
            const course = getCourse(file.courseId);
            const isSlide = file.mimeType?.includes('presentation') || file.driveUrl.includes('presentation');

            return (
              <div
                key={file.id}
                className="bg-white rounded-3xl p-6 border border-[#f0e5eb] shadow-card flex flex-col justify-between space-y-4 hover:border-[#e9ccd9] transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#fff2f7] text-[#d46e97] flex items-center justify-center text-lg border border-[#fae4ed] flex-shrink-0">
                        <span className="text-[10px] font-extrabold text-[#b34e77]">{isSlide ? 'SLIDE' : 'DOC'}</span>
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-extrabold text-[#433343] truncate">
                          {file.title}
                        </h4>
                        <div className="text-[10px] text-[#8f7d8a]">Google Drive Link</div>
                      </div>
                    </div>

                    <button
                      onClick={() => deleteFileReference(file.id)}
                      className="w-7 h-7 rounded-lg border border-[#f0e5eb] flex items-center justify-center text-[#ca7595] hover:bg-[#fff0f1] transition-colors flex-shrink-0"
                      title={t.common.delete}
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>

                  {course && (
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white inline-block"
                      style={{ backgroundColor: course.color }}
                    >
                      {course.name}
                    </span>
                  )}
                </div>

                <div className="pt-3 border-t border-[#f6edf1] flex items-center justify-between">
                  <span className="text-[10px] text-[#8f7d8a]">
                    {file.createdAt.slice(0, 10)}
                  </span>
                  <a
                    href={file.driveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-xs font-bold text-[#b34e77] hover:underline flex items-center gap-1"
                  >
                    <span>{t.files.openInDrive}</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add File Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-[#362331]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#433343]">{t.files.modalTitle}</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-xl border border-[#f0e5eb] flex items-center justify-center text-[#8f7d8a] hover:bg-[#fff4f8]"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              {/* Mode Switcher: Upload File vs URL Link */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#faf5f8] rounded-xl border border-[#f0e5eb]">
                <button
                  type="button"
                  onClick={() => setUploadMode('upload')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    uploadMode === 'upload'
                      ? 'bg-white text-[#b34e77] shadow-xs'
                      : 'text-[#8f7d8a] hover:text-[#b34e77]'
                  }`}
                >
                  {language === 'id' ? 'Unggah File' : 'Upload File'}
                </button>
                <button
                  type="button"
                  onClick={() => setUploadMode('link')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    uploadMode === 'link'
                      ? 'bg-white text-[#b34e77] shadow-xs'
                      : 'text-[#8f7d8a] hover:text-[#b34e77]'
                  }`}
                >
                  {language === 'id' ? 'Tautan URL' : 'URL Link'}
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  {t.files.fileTitle} *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Slide Presentasi Komunikasi Massa"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                />
              </div>

              {uploadMode === 'upload' ? (
                <div>
                  <label className="block text-[11px] font-bold text-[#433343] mb-1">
                    {language === 'id' ? 'Pilih Berkas (PDF, PPT, DOC, Gambar)' : 'Choose File (PDF, PPT, DOC, Image)'} *
                  </label>
                  <input
                    type="file"
                    required
                    onChange={(e) => {
                      const f = e.target.files?.[0] || null;
                      setSelectedFile(f);
                      if (f && !title) {
                        setTitle(f.name.replace(/\.[^/.]+$/, ''));
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-[#e9dfe5] text-xs bg-[#fcfafb] file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#faedf3] file:text-[#b34e77]"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-[11px] font-bold text-[#433343] mb-1">
                    {t.files.urlLabel} *
                  </label>
                  <input
                    type="url"
                    required
                    value={driveUrl}
                    onChange={(e) => setDriveUrl(e.target.value)}
                    placeholder="https://drive.google.com/file/d/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                  />
                  <span className="text-[10px] text-[#8f7d8a] mt-1 block">
                    {t.files.urlHint}
                  </span>
                </div>
              )}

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
                disabled={uploading}
                className="px-5 py-2 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] disabled:opacity-50"
              >
                {uploading ? (language === 'id' ? 'Mengunggah...' : 'Uploading...') : t.common.save}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

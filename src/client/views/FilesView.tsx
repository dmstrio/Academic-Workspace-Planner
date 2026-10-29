import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const FilesView: React.FC = () => {
  const { state, addFileReference, deleteFileReference } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [driveUrl, setDriveUrl] = useState('');
  const [courseId, setCourseId] = useState('');

  const getCourse = (id?: string) => state.courses.find((c) => c.id === id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !driveUrl.trim()) return;

    addFileReference({
      title: title.trim(),
      driveUrl: driveUrl.trim(),
      courseId: courseId || undefined,
      source: 'LINK',
      mimeType: driveUrl.includes('presentation')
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
            PERSONAL CLOUD STORAGE (GOOGLE DRIVE)
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#433343] mt-1">
            My Files
          </h1>
          <p className="text-xs text-[#8f7d8a] mt-1">
            Referensi berkas materi kuliah dan slide dari Google Drive pribadimu tanpa biaya server.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#d46e97] text-white text-xs font-bold hover:bg-[#aa456d] transition-transform active:scale-95 shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>Tautkan Berkas Drive</span>
        </button>
      </div>

      {/* Zero Cost & Privacy Notice */}
      <div className="p-4 rounded-2xl bg-[#f6f9ff] border border-[#e3ebf8] text-xs text-[#526f94] flex items-start gap-3">
        <span className="text-base">🛡️</span>
        <div className="leading-relaxed">
          <b>Privasi & Kebijakan Nol Biaya:</b> Aplikasi tidak menyimpan file mentah atau PDF pada database Cloudflare.
          Semua file tetap tersimpan di akun Google Drive pribadimu dan dibuka menggunakan hak akses akun Google milikmu secara aman.
        </div>
      </div>

      {/* Files List */}
      <div className="bg-white rounded-3xl border border-[#f0e5eb] shadow-card divide-y divide-[#f6edf1] overflow-hidden">
        {state.files.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <div className="text-2xl">📁</div>
            <div className="text-sm font-bold text-[#433343]">Belum ada tautan berkas</div>
            <p className="text-xs text-[#8f7d8a]">
              Tautkan link dokumen atau slide dari Google Drive untuk akses cepat saat kuliah.
            </p>
          </div>
        ) : (
          state.files.map((file) => {
            const course = getCourse(file.courseId);
            return (
              <div
                key={file.id}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#fffbfd] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#f9edf4] text-[#ca7595] flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-[#433343] truncate">{file.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      {course && (
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                          style={{ backgroundColor: course.color }}
                        >
                          {course.name}
                        </span>
                      )}
                      <span className="text-[10px] text-[#8f7d8a]">
                        Google Drive · {file.source}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={file.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl border border-[#ead7e0] text-[#a65b78] text-xs font-bold hover:bg-[#fff4f8] transition-colors flex items-center gap-1.5"
                  >
                    <span>Buka</span>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                  <button
                    onClick={() => deleteFileReference(file.id)}
                    className="w-8 h-8 rounded-xl border border-[#f0e5eb] flex items-center justify-center text-[#ca7595] hover:bg-[#fff0f1] transition-colors"
                    title="Hapus referensi tautan"
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add File Link Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-[#362331]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#433343]">Tautkan Berkas Google Drive</h3>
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
                  Nama Dokumen / Slide *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Modul 04 - Regresi Linier"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  URL Google Drive *
                </label>
                <input
                  type="url"
                  required
                  value={driveUrl}
                  onChange={(e) => setDriveUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/.../view"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e9dfe5] text-xs focus:outline-hidden focus:border-[#d98fad] focus:ring-2 focus:ring-[#f8e6ee]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#433343] mb-1">
                  Mata Kuliah Terkait (Opsional)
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
                Simpan Tautan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

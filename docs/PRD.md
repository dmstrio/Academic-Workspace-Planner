# PRD — Aulia's academy v1.0

## Ringkasan
Personal academic planner installable PWA (satu pengguna utama, kesiapan multi-user via kepemilikan data) untuk iPhone 16 iOS 26.6, Android, desktop. Bahasa default Indonesia; gaya minimalis elegan, pink pastel. Seluruh 13 fitur **ditargetkan** untuk v1.0; integrasi eksternal tetap memerlukan izin/API/kuota.

## Keberhasilan
1. Jadwal kuliah tidak terlupakan dan dapat ditampilkan per hari/minggu/bulan.
2. Tugas dan presentasi memiliki deadline, status, pengingat, dan relasi mata kuliah.
3. Data tersimpan di D1 dan terbaca lintas perangkat setelah login.
4. Push pengingat diterima di iPhone PWA Home Screen saat UI ditutup (dengan izin & koneksi).
5. File pribadi tersimpan di Google Drive, bukan di D1/Workers; referensi file terlihat dari semua perangkat dengan akun berizin.
6. Biaya infrastruktur target Rp0; saat limit/eligibility tidak tersedia, fitur gagal dengan anggun tanpa menagih otomatis.

## 13 Fitur & acceptance
1. **Login & Cloud Sync:** masuk/keluar aman, sesi persist, data spesifik per akun; update desktop terlihat di iPhone setelah refresh/revalidation. Login Google opsional bila konfigurasi OAuth dapat dipenuhi gratis.
2. **Dashboard:** agenda hari ini/berikutnya, task deadline, kelas terdekat, presentasi terdekat, indikator progres berdasarkan database nyata.
3. **Recurring Class Schedule:** weekly weekday/start/end/timezone; exceptions per tanggal (`moved`, `canceled`, `online`); pilih ubah satu occurrence/semua; no duplicate.
4. **Course Management:** semester aktif, mata kuliah, dosen, ruangan, kode, warna; soft-delete/confirmation saat ada dependencies.
5. **Task Manager:** title, course, details, due_at/timezone, priority, status, checklist, completion, filter/search/sort; completion cancels future reminders.
6. **Presentation Planner:** individual/group, members (nama saja), topic, starts_at, duration, location, checklist, status, link files; konflik jadwal memberi warning, bukan autodelete.
7. **Push Notification:** subscribe per device, reminder offsets user-configurable, retry/backoff bounded, change/cancel retract jobs, logs and clear permission errors.
8. **Academic Calendar:** day/week/month combined class occurrences, task deadlines, presentations, filters, click opens correct detail.
9. **Google Calendar Sync:** OAuth + event mapping + incremental sync, handling deleted events, avoiding duplicates, clear direction & conflict rules; if OAuth approval blocked, **ICS export/import only as fallback and show PENDING**; do not claim live sync.
10. **Files via Google Drive:** start with paste/private file link + metadata, open in Drive securely. Then OAuth with Google Picker/`drive.file` for select/upload (only after feasible auth); do not expose all Drive files. Deleting reference does not delete Drive file without explicit opt-in.
11. **Focus Timer:** user selects 25/5 etc; accurate wall-clock end_time, survives tab throttling, session save with idempotency; no fake background alarms.
12. **Study Analytics:** counts/ratios derived from actual tasks, focus sessions, due dates; charts time ranges; explain exclusions and denominators.
13. **Aulia AI (Gemini Free Tier):** daily planner suggestions, priority ranking, course-specific Q&A, approved file summaries where content was selected; AI cannot edit database without confirmation; on rate limits (429) graceful error; disclose Gemini Free Tier data treatment, request consent before sharing private documents.

## Additional flows
- Onboarding: optional display name, timezone (default Asia/Jakarta), current semester, create first course, notification setup after explicit user gesture.
- Quick Add: task/class/presentation with keyboard focus, save/cancel/errors.
- Notifications center, settings, devices, log out, backup and restore.
- Mobile bottom nav, desktop sidebar, responsive forms and dialogs.
- Offline: previously cached shell/selected read-only views where reliable; **no guarantee offline edits sync** until queue/conflict implementation tested.

## Acceptance gates
- Zero-cost policy and security audit green.
- No placeholder endpoints/mocked responses presented as live.
- Every mutation validated server-side and user scoped.
- Navigation/test cases from QA_RELEASE pass on actual iPhone and desktop.

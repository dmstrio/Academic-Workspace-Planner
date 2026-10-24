# Aulia's academy ♡ — Prototype Interaktif

Prototype UX/UI **full-feature showcase** untuk iPhone, Android, dan desktop. Bahasa antarmuka merupakan campuran Indonesia–Inggris sesuai konsep desain.

## Cara mencoba

**Cara tercepat di desktop:** buka `Aulias_Academy_Interactive_Prototype.html` (file terpisah yang disertakan dalam tautan unduhan) di Chrome, Edge, atau browser modern.

**Untuk melihat di iPhone 16, Android, dan desktop dengan satu alamat:** unggah seluruh isi folder ini (bukan hanya satu berkas) ke hosting statis HTTPS, misalnya Netlify Drop atau GitHub Pages. Buka URL hosting dari Safari iPhone, Chrome Android, maupun browser laptop. Penginstalan sebagai PWA dapat dilakukan apabila browser memberikan opsi Add to Home Screen atau Install App. Jangan mengakses server ini menggunakan koneksi HTTP publik tanpa HTTPS.

**Untuk pengembangan lokal:** jalankan `python -m http.server 8000` dari folder ini dan buka `http://localhost:8000` di laptop. Ini tidak otomatis membuat aplikasi bisa diakses dari iPhone yang berbeda perangkat. Untuk pengujian mobile gunakan hosting HTTPS.

## Halaman yang dapat dicoba

Dashboard, Calendar (day/week/month), Mata Kuliah, Assignments, Presentations, My Files, Focus Timer, Study Insights, Aulia AI, Notifications, Settings, dan layar login demo.

## Interaksi yang sudah berfungsi di prototype

- Tambah, edit, hapus mata kuliah dan jadwal berulang; ubah/batalkan satu pertemuan.
- Tambah, edit, ubah status, hapus tugas; tambah/edit presentasi, checklist, dan status selesai.
- Kalender otomatis menggabungkan jadwal rutin, deadline, dan presentasi.
- Focus Timer berjalan saat halaman tetap terbuka, dengan opsi mencatat sesi demo dan melihat pembaruan statistik.
- Upload dan download berkas melalui IndexedDB browser pada lingkungan yang mendukungnya.
- Chat Aulia AI **simulasi lokal** dengan respons aturan sederhana berdasarkan data yang ada.
- Riwayat notifikasi dalam aplikasi, percobaan Notification API saat browser mengizinkan.
- Ekspor `.ics` untuk impor manual kalender, ekspor statistik `.csv`, serta ekspor/impor data contoh `.json`.
- Beralih navigasi mobile/desktop secara responsif.

## Belum terhubung ke layanan nyata

- Login adalah **simulasi tanpa autentikasi**.
- `localStorage` menyimpan data pada browser/perangkat yang dipakai, **tidak melakukan cloud sync ke iPhone, desktop, dan Android**.
- Google Calendar API dan sinkronisasi dua arah memerlukan OAuth, backend, serta penanganan konflik event. Ekspor `.ics` hanya snapshot manual.
- Web Push terjadwal saat browser ditutup membutuhkan service push, subscription browser, dan backend scheduler. Prototype hanya menyediakan demo notifikasi ketika aplikasi/browser mendukungnya.
- Aulia AI belum menggunakan model AI atau memproses berkas dengan AI. Jawaban AI berbasis aturan sederhana.
- Statistik berasal dari aktivitas yang dicatat di prototype, bukan data nyata perangkat.

**Privasi:** Jangan masukkan data sensitif atau kata sandi sungguhan pada prototype ini. File dan data disimpan secara lokal di browser; jika data browser dihapus, data bisa hilang. Backup JSON tidak mencakup isi file unggahan.

## File utama

- `index.html` — entry point prototype web
- `styles.css` — desain responsif pastel pink
- `app.js` — seluruh interaksi UI dan data contoh
- `manifest.webmanifest`, `sw.js`, `icon-*.png` — kemampuan PWA saat di-host melalui HTTPS
- `preview_desktop.png`, `preview_iphone.png` — tangkapan layar contoh

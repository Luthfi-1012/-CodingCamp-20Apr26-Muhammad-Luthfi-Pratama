# 🚀 Dasbor Produktivitas (Productivity Dashboard)

Sebuah aplikasi web *dashboard* produktivitas minimalis yang berjalan sepenuhnya di sisi klien (*client-side*). Proyek ini dibangun sebagai bagian dari tugas Mini Project Coding Camp, dirancang dengan antarmuka yang bersih (Modern Neumorphic UI) dan fungsionalitas praktis untuk menemani waktu kerja atau belajar.

🌐 **[Lihat Live Demo di sini!](https://luthfi-1012.github.io/-CodingCamp-20Apr26-Muhammad-Luthfi-Pratama/)**

---

## ✨ Fitur Utama (MVP & Challenges)

Proyek ini telah memenuhi semua syarat Minimum Viable Product (MVP) beserta beberapa tantangan tambahan (*challenges*):

- **🕒 Waktu & Sapaan Dinamis:** Menampilkan jam secara *real-time* dan memberikan sapaan (Pagi/Siang/Sore/Malam) sesuai dengan waktu lokal pengguna.
- **✏️ Personalisasi Nama (Challenge):** Pengguna dapat mengubah nama pada sapaan dengan mengkliknya secara langsung. Nama akan tersimpan secara otomatis.
- **🍅 Fokus Pomodoro:** Timer 25 menit yang dilengkapi dengan kontrol presisi (Mulai, Berhenti, Ulang) untuk menjaga fokus kerja.
- **📋 Daftar Tugas (To-Do List):** - Tambah, Edit, Hapus, dan Tandai Selesai.
  - **Anti Duplikat (Challenge):** Sistem otomatis menolak input tugas jika nama tugas sudah ada di dalam daftar.
- **🔗 Pintasan Web (Quick Links):** Simpan dan kelola tautan website favorit Anda untuk akses cepat.
- **🌓 Mode Gelap / Terang (Challenge):** Tombol *toggle* untuk beralih antara tema gelap dan terang sesuai kenyamanan mata pengguna.
- **💾 Penyimpanan Lokal (Local Storage):** Seluruh data (Tema, Nama, Tugas, dan Tautan) disimpan secara aman di dalam *cache browser* (Local Storage API). Data tidak akan hilang saat halaman dimuat ulang.

---

## 🛠️ Teknologi yang Digunakan

Aplikasi ini dikembangkan dengan mematuhi batasan teknis (Technical Constraints) tanpa menggunakan *framework* atau *backend server*:

- **HTML5:** Struktur semantik halaman.
- **CSS3:** Menggunakan CSS murni dengan pendekatan antarmuka *Neumorphic-lite*, variabel CSS untuk sistem tema (gelap/terang), dan animasi CSS (*keyframes* & *transitions*). Tipografi menggunakan Google Fonts (`Poppins` dan `Inter`).
- **Vanilla JavaScript:** Logika DOM manipulation, pengelolaan state, logika waktu, interaksi UI, dan manipulasi Web Storage API.

---

## 💻 Cara Menjalankan Proyek Secara Lokal

Karena proyek ini tidak memerlukan *backend server* atau proses *build*, Anda dapat menjalankannya dengan sangat mudah:

1. *Clone repository* ini ke komputer Anda:
   ```bash
   git clone [https://github.com/Luthfi-1012/-CodingCamp-20Apr26-Muhammad-Luthfi-Pratama.git](https://github.com/Luthfi-1012/-CodingCamp-20Apr26-Muhammad-Luthfi-Pratama.git)

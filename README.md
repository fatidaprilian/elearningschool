# SINAU

Prototipe frontend Web Application untuk sistem terpadu Learning Management System (LMS) SMK Negeri 1 Kota Depok.

Repositori ini dibangun menggunakan React dan Vite. Fokus utama dari proyek ini adalah implementasi **UI/UX Prototipe Interaktif** menggunakan data *mock* yang disimpan melalui `localStorage` di sisi klien. Proyek ini bertujuan untuk menyajikan antarmuka *To-Be* sesuai arsitektur aplikasi (Tahap C) yang diidentifikasi menggunakan framework TOGAF ADM.

## Setup

```bash
# Instal dependensi
npm install

# Jalankan server pengembangan lokal (Vite)
npm run dev

# Bangun untuk produksi
npm run build
```

Seluruh dokumentasi teknis, mulai dari arsitektur sistem, keputusan perancangan, hingga panduan desain UI, tersimpan dalam direktori `docs/`.

Untuk menavigasi keseluruhan dokumen proyek, silakan merujuk pada:
**[Indeks Dokumentasi](file:///home/ryuen/Project/elearningsmk/docs/doc-index.md)**.

## Fitur Utama

- **Otentikasi Akun Multi-Aktor:** Pengguna dapat masuk sebagai Siswa (Budi), Guru (Pak Anton), atau Admin.
- **Sistem Absensi Digital Harian:** Siswa melakukan absensi mandiri, Guru dapat mengelola/mengedit kehadiran harian kelas yang diampu, dan Admin memantau rekap absensi sekolah secara global.
- **Manajemen Materi & Tugas:** Guru dapat mengunggah dokumen pembelajaran, mendistribusikan tugas kelas, serta memberikan nilai pengumpulan siswa.
- **Pembuat Kuis Interaktif:** Guru dapat merancang pertanyaan kuis digital dan siswa dapat mengerjakan kuis dengan penghitung waktu langsung.

## Catatan Rilis

- Versi ini bersifat *Frontend Only* (Tanpa integrasi API/Backend sungguhan).
- Semua pengguna diotentikasi melalui simulasi logika di sisi klien.
- Pembersihan atau pengembalian data dapat dilakukan melalui menu "Pengaturan" pada dasbor akun masing-masing.

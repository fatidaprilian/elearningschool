# Architecture Decision Record (ADR)

## Konteks

Laporan TOGAF Fase D (Technology Architecture) mengusulkan arsitektur berbasis cloud menggunakan Ubuntu Server, Nginx, Moodle (sebagai LMS Backend/Frontend utama), dan basis data MySQL.
Namun, untuk tahap pengembangan saat ini, kebutuhan utamanya adalah **mendemonstrasikan antarmuka interaktif dan alur kerja (To-Be)** tanpa harus mengerahkan infrastruktur server dan backend sungguhan terlebih dahulu.

## Keputusan

1. **Prototipe Frontend Only (Client-Side)**
   - Menggunakan kerangka kerja **React JS + Vite** untuk membangun prototipe yang sangat cepat, interaktif, dan modern.
2. **Manajemen Status Tersimulasi (Local Storage)**
   - Semua modul fungsional (Kuis, Penilaian, Forum, Materi) menggunakan penyimpanan sementara `localStorage` via React Context API (`useAppStore.jsx`). Hal ini memungkinkan demonstrasi "Jalur Sukses" (*Happy Path*) yang persisten selama komputer tidak di-restart atau browser di-clear.
3. **Penyelarasan Desain UI/UX**
   - Menggunakan estetika Figma (skema warna solid, komponen berjarak rapat, dan ukuran *font* tebal) untuk menghilangkan kesan membosankan pada template LMS generik.

## Konsekuensi

- **Positif**: Demontrasi sidang/skripsi bisa dilakukan dengan sangat cepat dan mulus (semua transisi berada di sisi klien). Antarmuka sangat menjanjikan untuk presentasi pimpinan.
- **Negatif**: Data akan hilang jika klien berpindah komputer. Prototipe ini murni frontend dan TIDAK BISA disebarkan untuk operasional sebenarnya sebelum backend dan basis data relasional (sesuai spesifikasi TOGAF Fase C/D) dibangun.

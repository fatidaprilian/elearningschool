# Alur Aplikasi (Flow Overview)

Diagram alur (*Flowchart*) dari interaksi sistem `SINAU` yang mendemonstrasikan proses *To-Be*.

## 1. Alur Interaksi Pengguna (Authentication)

```mermaid
flowchart TD
    Start[Akses Portal] --> Login[Form Login]
    Login --> Auth{Cek Kredensial}
    Auth -- Budi Santoso --> SD[Student Dashboard]
    Auth -- Pak Anton --> TD[Teacher Dashboard]
    Auth -- Admin Utama --> AD[Admin Dashboard]
```

## 2. Alur Pembelajaran Siswa (Siklus Tugas & Kuis)

```mermaid
flowchart TD
    SD[Student Dashboard] --> CD[Pilih Mata Pelajaran]
    
    CD --> M[Akses & Unduh Materi]
    
    CD --> AS[Halaman Tugas]
    AS --> U[Unggah Berkas Tugas]
    U --> STS[Status Berubah: 'Dikumpulkan']
    
    CD --> Q[Halaman Evaluasi / Kuis]
    Q --> QZ[Kerjakan & Kirim Jawaban]
    QZ --> GR[Sistem Menghitung Nilai Otomatis]
```

## 3. Alur Pengelolaan Guru

```mermaid
flowchart TD
    TD[Teacher Dashboard] --> MM[Manajemen Materi]
    MM --> AMM[Unggah PDF/Video Baru]
    
    TD --> AM[Manajemen Tugas]
    AM --> CAM[Buat Tugas Baru]
    AM --> GAM[Beri Nilai pada Status 'Dikumpulkan']
    
    TD --> QB[Quiz Builder]
    QB --> CQ[Rancang Soal dan Kunci Jawaban]
    
    TD --> GM[Manajemen Nilai]
    GM --> RM[Sistem Mengakumulasi Nilai (60% Tugas, 40% Kuis)]
    RM --> EXP[Ekspor CSV Laporan Nilai]
```

## 4. Alur Administrator

```mermaid
flowchart TD
    AD[Admin Dashboard] --> UM[Manajemen Pengguna]
    UM --> AUM[Sinkronisasi Data NISN & NIP]
    AD --> SET[Pengaturan Sistem]
    SET --> DB[Reset Data Simulasi]
```

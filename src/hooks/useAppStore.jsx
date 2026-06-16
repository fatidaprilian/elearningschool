import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const INITIAL_DATA = {
  users: [
    { id: "u1", name: "Budi Santoso", role: "student", email: "budi@smk.edu", password: "password", xp: 120 },
    { id: "u2", name: "Siti Rahma", role: "student", email: "siti@smk.edu", password: "password", xp: 80 },
    { id: "t1", name: "Helzi, S.Kom.", role: "teacher", email: "helzi@smk.edu", password: "password" },
    { id: "t2", name: "Cicih Sri Rahayu, S.Kom.", role: "teacher", email: "cicih@smk.edu", password: "password" },
    { id: "t3", name: "Muchammad Erkham, S.Kom.", role: "teacher", email: "erkham@smk.edu", password: "password" },
    { id: "t4", name: "Ahmad Syaefi Hidayat, S.Kom.", role: "teacher", email: "ahmad@smk.edu", password: "password" },
    { id: "t5", name: "Erni Widayati, S.Si., M.Pd.", role: "teacher", email: "erni@smk.edu", password: "password" },
    { id: "t6", name: "Farida Wahyuni, S.Pd., M.Pd.", role: "teacher", email: "farida@smk.edu", password: "password" },
    { id: "u5", name: "Admin Utama", role: "admin", email: "admin@smk.edu", password: "password" },
  ],
  courses: [
    { id: "c1", title: "Pemrograman Web", teacherId: "t4", description: "Materi produktif RPL: HTML, CSS, JavaScript, dan framework web modern.", studentsCount: 36, schedule: [{ day: "Senin", time: "13.00–15.15", room: "Lab RPL 1" }, { day: "Kamis", time: "07.00–09.15", room: "Lab RPL 1" }] },
    { id: "c2", title: "Basis Data", teacherId: "t2", description: "Konsep database relasional, DDL, DML, SQL dasar hingga lanjutan.", studentsCount: 36, schedule: [{ day: "Senin", time: "10.15–12.30", room: "Lab RPL 1" }, { day: "Jumat", time: "07.00–09.15", room: "Lab RPL 1" }] },
    { id: "c3", title: "Pemrograman Berbasis Teks", teacherId: "t3", description: "Logika pemrograman, algoritma, struktur data, dan OOP.", studentsCount: 36, schedule: [{ day: "Selasa", time: "10.15–12.30", room: "Lab Komputer" }] },
    { id: "c4", title: "Dasar-dasar PPLG", teacherId: "t1", description: "Pengenalan proses bisnis perangkat lunak, K3LH, dan profesi developer.", studentsCount: 36, schedule: [{ day: "Rabu", time: "10.15–12.30", room: "Lab RPL 2" }] },
    { id: "c5", title: "Matematika", teacherId: "t5", description: "Matematika adaptif untuk mendukung logika komputasi dan algoritma.", studentsCount: 36, schedule: [{ day: "Selasa", time: "07.00–08.30", room: "R. XI RPL 1" }] },
    { id: "c6", title: "Bahasa Indonesia", teacherId: "t6", description: "Mata pelajaran umum bahasa dan sastra.", studentsCount: 36, schedule: [{ day: "Senin", time: "08.30–10.00", room: "R. XI RPL 1" }] },
  ],
  materials: [
    // ── Pemrograman Web (c1) ──
    {
      id: "m1", courseId: "c1", title: "Pengantar HTML", type: "text", date: "2026-06-01",
      content: `# Pengantar HTML

HTML (HyperText Markup Language) adalah bahasa standar untuk membuat halaman web. HTML mendeskripsikan struktur dari sebuah halaman web menggunakan serangkaian elemen.

## Struktur Dasar HTML

Setiap dokumen HTML memiliki struktur dasar sebagai berikut:

\`\`\`html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Halaman Pertama</title>
</head>
<body>
  <h1>Halo Dunia!</h1>
  <p>Ini adalah paragraf pertama saya.</p>
</body>
</html>
\`\`\`

## Elemen-Elemen Penting

- **Heading**: \`<h1>\` sampai \`<h6>\` untuk judul dan sub-judul
- **Paragraf**: \`<p>\` untuk teks paragraf
- **Link**: \`<a href="url">\` untuk hyperlink
- **Gambar**: \`<img src="url" alt="deskripsi">\` untuk menampilkan gambar
- **List**: \`<ul>\`, \`<ol>\`, \`<li>\` untuk daftar

## Atribut HTML

Atribut memberikan informasi tambahan tentang elemen HTML. Atribut selalu ditulis di tag pembuka.

Contoh atribut yang umum:
- \`id\` -- identifikasi unik elemen
- \`class\` -- mengelompokkan elemen untuk styling
- \`style\` -- inline CSS styling
- \`src\` -- sumber file (untuk gambar, video, dll)
- \`href\` -- alamat hyperlink

## Semantic HTML

HTML5 memperkenalkan elemen semantik yang memberikan makna pada struktur halaman:
- \`<header>\` -- bagian atas halaman
- \`<nav>\` -- navigasi
- \`<main>\` -- konten utama
- \`<section>\` -- bagian konten
- \`<article>\` -- konten mandiri
- \`<footer>\` -- bagian bawah halaman

Menggunakan elemen semantik membuat kode lebih mudah dibaca dan meningkatkan aksesibilitas web.`
    },
    {
      id: "m2", courseId: "c1", title: "Tutorial CSS Flexbox", type: "video", date: "2026-06-02",
      videoUrl: "https://www.youtube.com/embed/JJSoEo8JSnc",
      description: "Video tutorial lengkap tentang CSS Flexbox untuk layout modern. Pelajari konsep flex container, flex items, dan properti-properti penting seperti justify-content, align-items, dan flex-direction."
    },
    {
      id: "m3", courseId: "c1", title: "Dasar JavaScript", type: "text", date: "2026-06-05",
      content: `# Dasar-Dasar JavaScript

JavaScript adalah bahasa pemrograman yang membuat halaman web menjadi interaktif. JavaScript berjalan di browser pengguna dan dapat memanipulasi konten HTML secara dinamis.

## Variabel

JavaScript memiliki tiga cara untuk mendeklarasikan variabel:

\`\`\`javascript
let nama = "Budi";        // bisa diubah nilainya
const umur = 17;           // tidak bisa diubah (konstanta)
var sekolah = "SMK";       // cara lama, hindari penggunaan
\`\`\`

## Tipe Data

- **String**: teks, diapit tanda kutip \`"Halo"\`
- **Number**: angka \`42\`, \`3.14\`
- **Boolean**: \`true\` atau \`false\`
- **Array**: kumpulan data \`[1, 2, 3]\`
- **Object**: data terstruktur \`{ nama: "Budi", umur: 17 }\`

## Fungsi

Fungsi adalah blok kode yang bisa dipanggil berulang kali:

\`\`\`javascript
function sapa(nama) {
  return "Halo, " + nama + "!";
}

// Arrow function (ES6)
const sapaPendek = (nama) => \`Halo, \${nama}!\`;
\`\`\`

## DOM Manipulation

JavaScript dapat mengubah elemen HTML secara langsung:

\`\`\`javascript
// Mengambil elemen
const judul = document.getElementById("judul-utama");

// Mengubah konten
judul.textContent = "Judul Baru";

// Mengubah style
judul.style.color = "blue";

// Menambah event listener
judul.addEventListener("click", () => {
  alert("Judul diklik!");
});
\`\`\`

## Kondisi dan Perulangan

\`\`\`javascript
// Kondisi
if (nilai >= 75) {
  console.log("Lulus!");
} else {
  console.log("Belum lulus.");
}

// Perulangan
for (let i = 0; i < 5; i++) {
  console.log("Perulangan ke-" + i);
}
\`\`\`

JavaScript adalah fondasi dari pengembangan web modern dan digunakan di hampir semua website yang ada saat ini.`
    },
    {
      id: "m4", courseId: "c1", title: "Responsive Web Design", type: "video", date: "2026-06-08",
      videoUrl: "https://www.youtube.com/embed/srvUrASNj0s",
      description: "Pelajari bagaimana membuat website yang responsif dan tampil baik di semua ukuran layar. Tutorial mencakup media queries, flexible grids, dan pendekatan mobile-first."
    },

    // ── Sistem Basis Data (c2) ──
    {
      id: "m5", courseId: "c2", title: "Pengenalan Database Relasional", type: "text", date: "2026-06-01",
      content: `# Pengenalan Database Relasional

Database relasional adalah sistem penyimpanan data yang mengorganisasi data dalam bentuk tabel-tabel yang saling berhubungan.

## Konsep Dasar

### Tabel
Tabel adalah kumpulan data yang terorganisir dalam baris dan kolom. Setiap tabel merepresentasikan satu entitas.

Contoh tabel \`siswa\`:
| id | nama | kelas | jurusan |
|----|------|-------|---------|
| 1  | Budi | XII   | RPL     |
| 2  | Siti | XI    | TKJ     |

### Primary Key
Primary Key adalah kolom yang secara unik mengidentifikasi setiap baris dalam tabel. Biasanya berupa kolom \`id\`.

### Foreign Key
Foreign Key adalah kolom yang mereferensikan Primary Key di tabel lain, menciptakan hubungan antar tabel.

## Jenis Relasi

1. **One-to-One (1:1)** -- Satu record di tabel A terhubung dengan tepat satu record di tabel B
2. **One-to-Many (1:N)** -- Satu record di tabel A terhubung dengan banyak record di tabel B
3. **Many-to-Many (M:N)** -- Banyak record di tabel A terhubung dengan banyak record di tabel B (memerlukan tabel penghubung)

## DBMS Populer

- **MySQL** -- open source, banyak digunakan untuk web
- **PostgreSQL** -- fitur advanced, mendukung JSON
- **SQLite** -- ringan, cocok untuk aplikasi mobile
- **Microsoft SQL Server** -- enterprise, terintegrasi dengan ekosistem Microsoft

## Normalisasi

Normalisasi adalah proses mengorganisasi data untuk mengurangi redundansi:
- **1NF**: Setiap kolom berisi nilai atomik
- **2NF**: Memenuhi 1NF + tidak ada ketergantungan parsial
- **3NF**: Memenuhi 2NF + tidak ada ketergantungan transitif`
    },
    {
      id: "m6", courseId: "c2", title: "Belajar SQL Dasar", type: "video", date: "2026-06-03",
      videoUrl: "https://www.youtube.com/embed/7S_tz1z_5bA",
      description: "Tutorial lengkap SQL untuk pemula. Belajar perintah SELECT, INSERT, UPDATE, DELETE, JOIN, dan masih banyak lagi. Cocok untuk yang baru mulai belajar database."
    },
    {
      id: "m7", courseId: "c2", title: "Query SQL Lanjutan", type: "text", date: "2026-06-06",
      content: `# Query SQL Lanjutan

Setelah memahami dasar SQL, kita perlu mempelajari teknik query yang lebih kompleks untuk mengelola data secara efisien.

## JOIN -- Menggabungkan Tabel

### INNER JOIN
Menampilkan data yang cocok di kedua tabel:
\`\`\`sql
SELECT siswa.nama, kelas.nama_kelas
FROM siswa
INNER JOIN kelas ON siswa.kelas_id = kelas.id;
\`\`\`

### LEFT JOIN
Menampilkan semua data dari tabel kiri, meskipun tidak ada pasangan di tabel kanan:
\`\`\`sql
SELECT siswa.nama, nilai.skor
FROM siswa
LEFT JOIN nilai ON siswa.id = nilai.siswa_id;
\`\`\`

## Subquery

Query di dalam query lain:
\`\`\`sql
SELECT nama FROM siswa
WHERE kelas_id IN (
  SELECT id FROM kelas WHERE jurusan = 'RPL'
);
\`\`\`

## Aggregate Functions

- \`COUNT()\` -- menghitung jumlah baris
- \`SUM()\` -- menjumlahkan nilai
- \`AVG()\` -- rata-rata
- \`MAX()\` / \`MIN()\` -- nilai maksimum/minimum

\`\`\`sql
SELECT kelas_id, AVG(skor) as rata_rata
FROM nilai
GROUP BY kelas_id
HAVING AVG(skor) > 75;
\`\`\`

## Index

Index mempercepat pencarian data:
\`\`\`sql
CREATE INDEX idx_nama ON siswa(nama);
\`\`\`

Gunakan index pada kolom yang sering digunakan di WHERE dan JOIN.`
    },

    // ── Jaringan Komputer (c3) ──
    {
      id: "m8", courseId: "c3", title: "Dasar Jaringan Komputer", type: "text", date: "2026-06-01",
      content: `# Dasar Jaringan Komputer

Jaringan komputer adalah kumpulan dua atau lebih perangkat yang saling terhubung untuk berbagi sumber daya dan informasi.

## Jenis Jaringan

### Berdasarkan Cakupan
- **LAN (Local Area Network)** -- jaringan lokal (sekolah, kantor)
- **MAN (Metropolitan Area Network)** -- jaringan antar gedung dalam satu kota
- **WAN (Wide Area Network)** -- jaringan antar kota/negara (internet)

### Berdasarkan Topologi
- **Star** -- semua node terhubung ke switch/hub pusat
- **Bus** -- semua node terhubung ke satu kabel utama
- **Ring** -- setiap node terhubung membentuk lingkaran
- **Mesh** -- setiap node saling terhubung langsung

## Model OSI Layer

Model referensi 7 lapisan untuk komunikasi jaringan:

1. **Physical** -- kabel, sinyal listrik
2. **Data Link** -- MAC address, frame
3. **Network** -- IP address, routing
4. **Transport** -- TCP/UDP, port
5. **Session** -- mengelola koneksi
6. **Presentation** -- enkripsi, kompresi
7. **Application** -- HTTP, FTP, SMTP

## Perangkat Jaringan

- **Router** -- menghubungkan jaringan berbeda, routing paket
- **Switch** -- menghubungkan perangkat dalam satu jaringan LAN
- **Access Point** -- menyediakan koneksi wireless
- **Firewall** -- keamanan jaringan, filter lalu lintas

## IP Address

IPv4 terdiri dari 4 oktet (contoh: 192.168.1.1). Dibagi menjadi:
- **Network ID** -- mengidentifikasi jaringan
- **Host ID** -- mengidentifikasi perangkat dalam jaringan

Subnet mask menentukan pembagian antara network dan host ID.`
    },
    {
      id: "m9", courseId: "c3", title: "Cara Kerja TCP/IP", type: "video", date: "2026-06-04",
      videoUrl: "https://www.youtube.com/embed/CRdL1PVpWTI",
      description: "Penjelasan visual tentang bagaimana protokol TCP/IP bekerja dalam mengirimkan data melalui jaringan internet. Memahami konsep packets, routing, dan handshake."
    },

    // ── Rekayasa Perangkat Lunak (c4) ──
    {
      id: "m10", courseId: "c4", title: "Software Development Life Cycle", type: "text", date: "2026-06-01",
      content: `# Software Development Life Cycle (SDLC)

SDLC adalah proses terstruktur yang digunakan untuk merancang, mengembangkan, dan menguji perangkat lunak berkualitas tinggi.

## Tahapan SDLC

### 1. Perencanaan (Planning)
- Analisis kelayakan proyek
- Estimasi biaya dan waktu
- Penentuan ruang lingkup

### 2. Analisis Kebutuhan (Requirements Analysis)
- Mengumpulkan kebutuhan dari stakeholder
- Dokumentasi kebutuhan fungsional dan non-fungsional
- Membuat SRS (Software Requirements Specification)

### 3. Desain (Design)
- Arsitektur sistem
- Desain database
- Desain antarmuka (UI/UX)
- Desain komponen dan modul

### 4. Implementasi (Coding)
- Menulis kode berdasarkan desain
- Code review dan pair programming
- Version control (Git)

### 5. Pengujian (Testing)
- Unit testing -- menguji komponen individual
- Integration testing -- menguji interaksi antar komponen
- System testing -- menguji sistem keseluruhan
- UAT (User Acceptance Testing) -- pengujian oleh pengguna

### 6. Deployment
- Rilis ke lingkungan produksi
- Monitoring dan feedback

### 7. Pemeliharaan (Maintenance)
- Bug fixing
- Update fitur
- Optimasi performa

## Model SDLC

- **Waterfall** -- berurutan, cocok untuk proyek dengan kebutuhan jelas
- **Agile** -- iteratif, fleksibel, cocok untuk proyek yang berubah-ubah
- **Spiral** -- menggabungkan iterasi dengan analisis risiko
- **V-Model** -- setiap tahap development punya tahap testing pasangannya`
    },
    {
      id: "m11", courseId: "c4", title: "Pengenalan Metodologi Agile", type: "video", date: "2026-06-05",
      videoUrl: "https://www.youtube.com/embed/502ILHjX9EE",
      description: "Video pengenalan metodologi Agile dan framework Scrum. Pelajari konsep sprint, daily standup, sprint review, dan bagaimana tim pengembang bekerja secara iteratif."
    },

    // ── Kewirausahaan (c5) ──
    {
      id: "m12", courseId: "c5", title: "Business Model Canvas", type: "text", date: "2026-06-01",
      content: `# Business Model Canvas

Business Model Canvas (BMC) adalah alat visual untuk merancang dan mengevaluasi model bisnis. Dikembangkan oleh Alexander Osterwalder.

## 9 Komponen BMC

### 1. Customer Segments
Siapa pelanggan utama Anda?
- Mass market -- semua orang
- Niche market -- segmen spesifik
- Segmented -- beberapa segmen berbeda

### 2. Value Propositions
Masalah apa yang Anda pecahkan? Nilai apa yang Anda tawarkan?
- Kebaruan (innovation)
- Performa lebih baik
- Customization
- Harga lebih terjangkau

### 3. Channels
Bagaimana Anda menjangkau pelanggan?
- Website / aplikasi
- Toko fisik
- Marketplace
- Social media

### 4. Customer Relationships
Bagaimana Anda berinteraksi dengan pelanggan?
- Personal assistance
- Self-service
- Community building
- Co-creation

### 5. Revenue Streams
Dari mana pendapatan berasal?
- Penjualan produk
- Langganan (subscription)
- Iklan
- Freemium

### 6. Key Resources
Aset apa yang dibutuhkan?
- Sumber daya manusia
- Teknologi / IP
- Modal finansial
- Fisik (gudang, peralatan)

### 7. Key Activities
Aktivitas utama untuk menjalankan bisnis?
- Produksi
- Pengembangan platform
- Marketing dan sales

### 8. Key Partnerships
Siapa partner strategis?
- Supplier
- Investor
- Distributor

### 9. Cost Structure
Biaya utama dalam menjalankan bisnis?
- Fixed costs (gaji, sewa)
- Variable costs (bahan baku, pengiriman)

## Tips Mengisi BMC
1. Mulai dari Customer Segments -- pahami dulu siapa pelanggan Anda
2. Lanjut ke Value Propositions -- tentukan solusi untuk masalah pelanggan
3. Validasi dengan riset pasar sebelum implementasi`
    },
    {
      id: "m13", courseId: "c5", title: "Cara Membuat Business Plan", type: "video", date: "2026-06-04",
      videoUrl: "https://www.youtube.com/embed/Fqch5OrUPvA",
      description: "Panduan langkah demi langkah membuat business plan yang efektif. Cocok untuk siswa SMK yang ingin memulai usaha atau mengikuti kompetisi kewirausahaan."
    },
  ],
  assignments: [
    { id: "a1", courseId: "c1", title: "Buat Halaman Login", deadline: "2026-06-15", description: "Buat halaman login responsif. Kumpulkan dalam format ZIP.", status: "tertunda", grade: null, studentId: "u1" },
    { id: "a2", courseId: "c2", title: "Desain ERD Perpustakaan", deadline: "2026-06-20", description: "Buat Entity Relationship Diagram untuk sistem perpustakaan sekolah.", status: "tertunda", grade: null, studentId: "u1" },
    { id: "a3", courseId: "c3", title: "Konfigurasi Jaringan LAN", deadline: "2026-06-22", description: "Simulasikan konfigurasi jaringan LAN dengan 10 PC menggunakan Packet Tracer.", status: "tertunda", grade: null, studentId: "u1" },
  ],
  quizzes: [
    { 
      id: "q1", 
      courseId: "c1", 
      title: "Kuis Konsep Web Dasar", 
      duration: 30, 
      questions: [
        { id: 1, text: "Apa kepanjangan dari HTML?", options: ["Hyper Text Preprocessor", "Hyper Text Markup Language", "Hyper Tool Multi Language"], correct: 1 },
        { id: 2, text: "Properti CSS mana yang digunakan untuk mengubah warna latar belakang?", options: ["color", "bgcolor", "background-color"], correct: 2 }
      ],
      dueDate: "2026-06-12" 
    },
    { 
      id: "q2", 
      courseId: "c2", 
      title: "Kuis SQL Dasar", 
      duration: 20, 
      questions: [
        { id: 1, text: "Perintah SQL untuk mengambil data dari tabel?", options: ["GET", "FETCH", "SELECT"], correct: 2 },
        { id: 2, text: "Perintah untuk menambah data baru?", options: ["INSERT INTO", "ADD INTO", "PUT INTO"], correct: 0 }
      ],
      dueDate: "2026-06-18" 
    }
  ],
  quizScores: [],
  threads: [
    { id: "t1", title: "Bagaimana cara membuat form HTML yang valid?", author: "Budi Santoso", courseId: "c1", replies: 3, date: "2026-06-10", content: "Saya masih bingung dengan validasi form di HTML5. Apakah ada atribut khusus yang harus dipakai?" },
    { id: "t2", title: "Perbedaan INNER JOIN dan LEFT JOIN?", author: "Siti Rahma", courseId: "c2", replies: 5, date: "2026-06-09", content: "Tolong jelaskan perbedaan antara INNER JOIN dan LEFT JOIN di SQL beserta contohnya." },
    { id: "t3", title: "Rekomendasi tools untuk belajar jaringan", author: "Budi Santoso", courseId: "c3", replies: 2, date: "2026-06-08", content: "Teman-teman, ada rekomendasi tools atau simulator gratis untuk belajar konfigurasi jaringan?" },
    { id: "t4", title: "Tips presentasi business plan yang menarik", author: "Siti Rahma", courseId: "c5", replies: 4, date: "2026-06-07", content: "Minggu depan ada presentasi business plan. Ada tips supaya presentasi kita lebih meyakinkan?" },
  ],
  announcements: [
    { id: "an1", title: "Selamat datang di LMS baru!", date: "2026-06-01", author: "Admin Utama" },
    { id: "an2", title: "Jadwal UTS semester genap telah dirilis", date: "2026-06-10", author: "Admin Utama" },
  ],
  progress: {
    overall: 65,
    courses: [
      { courseId: "c1", completed: 80 },
      { courseId: "c2", completed: 50 },
      { courseId: "c3", completed: 30 },
    ]
  },
  completedMaterials: [],
  attendance: [
    { id: "att1", courseId: "c1", studentId: "u1", status: "hadir", date: "2026-06-05" },
    { id: "att2", courseId: "c1", studentId: "u2", status: "hadir", date: "2026-06-05" },
    { id: "att3", courseId: "c2", studentId: "u1", status: "izin", date: "2026-06-05" }
  ],
  journals: [
    { id: "j1", studentId: "u1", date: "2026-06-15", activity: "Membuat struktur database MySQL untuk proyek E-Commerce", reflection: "Belajar tentang normalisasi tabel dan pembuatan relasi Foreign Key yang benar.", status: "dinilai", feedback: "Sangat baik, struktur relasinya sudah memenuhi standar." },
    { id: "j2", studentId: "u1", date: "2026-06-16", activity: "Mendesain UI aplikasi menggunakan Figma", reflection: "Mencoba menerapkan konsep flexbox di Figma auto-layout ternyata cukup mudah.", status: "menunggu", feedback: null }
  ],
  portfolios: [
    { id: "p1", studentId: "u1", title: "Aplikasi E-Commerce MERN", description: "Membangun aplikasi toko online lengkap dengan fitur keranjang belanja dan checkout menggunakan MongoDB, Express, React, dan Node.js.", imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80", link: "https://github.com/budi/mern-ecommerce", tags: ["React", "Node.js", "MongoDB"], date: "2026-05-20" },
    { id: "p2", studentId: "u1", title: "Topologi Jaringan Warnet", description: "Desain dan konfigurasi jaringan LAN untuk warnet dengan 20 PC client menggunakan MikroTik RouterOS.", imageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80", link: "", tags: ["MikroTik", "Networking", "LAN"], date: "2026-06-05" }
  ]
};

const SCHEMA_VERSION = 6;

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem('elearningsmk_db');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Force full reset if schema version doesn't match
        if (parsed._schemaVersion !== SCHEMA_VERSION) {
          localStorage.setItem('elearningsmk_db', JSON.stringify({ ...INITIAL_DATA, _schemaVersion: SCHEMA_VERSION }));
          return { ...INITIAL_DATA, _schemaVersion: SCHEMA_VERSION };
        }
        return parsed;
      }
    } catch {
      // If localStorage is corrupted, start fresh
    }
    const fresh = { ...INITIAL_DATA, _schemaVersion: SCHEMA_VERSION };
    localStorage.setItem('elearningsmk_db', JSON.stringify(fresh));
    return fresh;
  });

  // Toast notification state
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const clearToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    localStorage.setItem('elearningsmk_db', JSON.stringify(data));
  }, [data]);

  const updateAssignmentStatus = (id, newStatus) => {
    setData(prev => ({
      ...prev,
      assignments: prev.assignments.map(a => 
        a.id === id ? { ...a, status: newStatus } : a
      )
    }));
    showToast("Tugas berhasil dikumpulkan!");
  };

  const gradeAssignment = (id, grade) => {
    setData(prev => ({
      ...prev,
      assignments: prev.assignments.map(a => 
        a.id === id ? { ...a, status: "dinilai", grade: grade } : a
      )
    }));
    showToast("Nilai berhasil disimpan!");
  };

  const addMaterial = (material) => {
    setData(prev => ({
      ...prev,
      materials: [{ ...material, id: `m${Date.now()}`, date: new Date().toISOString().split('T')[0] }, ...prev.materials]
    }));
    showToast("Materi berhasil ditambahkan!");
  };

  const addAssignment = (assignment) => {
    setData(prev => ({
      ...prev,
      assignments: [{ ...assignment, id: `a${Date.now()}`, status: "tertunda", grade: null, studentId: "u1" }, ...prev.assignments]
    }));
    showToast("Tugas berhasil dibuat!");
  };

  const addQuiz = (quiz) => {
    setData(prev => ({
      ...prev,
      quizzes: [{ ...quiz, id: `q${Date.now()}` }, ...prev.quizzes]
    }));
    showToast("Kuis berhasil dibuat!");
  };

  const submitQuiz = (quizId, score, studentId) => {
    setData(prev => ({
      ...prev,
      quizScores: [...prev.quizScores, { quizId, score, studentId, date: new Date().toISOString() }]
    }));
    showToast(`Kuis selesai! Skor: ${score}%`);
  };

  const addThread = (thread) => {
    setData(prev => ({
      ...prev,
      threads: [{ ...thread, id: `t${Date.now()}`, replies: 0, date: new Date().toISOString().split('T')[0] }, ...prev.threads]
    }));
    showToast("Diskusi berhasil dibuat!");
  };

  const submitAttendance = (courseId, studentId, status) => {
    setData(prev => {
      const today = new Date().toISOString().split('T')[0];
      const alreadyAttended = (prev.attendance || []).some(
        a => a.courseId === courseId && a.studentId === studentId && a.date === today
      );
      if (alreadyAttended) {
        return {
          ...prev,
          attendance: (prev.attendance || []).map(a => 
            a.courseId === courseId && a.studentId === studentId && a.date === today
              ? { ...a, status }
              : a
          )
        };
      }
      return {
        ...prev,
        attendance: [...(prev.attendance || []), { id: `att-${Date.now()}`, courseId, studentId, status, date: today }]
      };
    });
    showToast("Absensi berhasil dicatat!");
  };

  const updateAttendance = (attendanceId, status) => {
    setData(prev => ({
      ...prev,
      attendance: (prev.attendance || []).map(a => 
        a.id === attendanceId ? { ...a, status } : a
      )
    }));
  };

  const addManualAttendance = (courseId, studentId, status, date) => {
    setData(prev => {
      const exists = (prev.attendance || []).find(a => a.courseId === courseId && a.studentId === studentId && a.date === date);
      if (exists) {
        return {
          ...prev,
          attendance: (prev.attendance || []).map(a => a.id === exists.id ? { ...a, status } : a)
        };
      }
      return {
        ...prev,
        attendance: [...(prev.attendance || []), { id: `att-${Date.now()}`, courseId, studentId, status, date }]
      };
    });
  };

  const markMaterialComplete = (materialId) => {
    setData(prev => {
      const already = (prev.completedMaterials || []).includes(materialId);
      if (already) return prev;
      return {
        ...prev,
        completedMaterials: [...(prev.completedMaterials || []), materialId]
      };
    });
    showToast("Materi ditandai selesai!");
  };

  const isMaterialCompleted = (materialId) => {
    return (data.completedMaterials || []).includes(materialId);
  };

  // Gamification Functions
  const addXP = (studentId, amount, reason) => {
    setData(prev => ({
      ...prev,
      users: prev.users.map(u => 
        u.id === studentId && u.role === "student"
          ? { ...u, xp: (u.xp || 0) + amount }
          : u
      )
    }));
    showToast(`+${amount} XP: ${reason}`, "success");
  };

  // Journal Functions
  const addJournal = (journal) => {
    setData(prev => ({
      ...prev,
      journals: [{ ...journal, id: `j${Date.now()}`, status: "menunggu", feedback: null }, ...prev.journals]
    }));
    showToast("Jurnal berhasil disimpan!");
  };

  const updateJournalStatus = (id, newStatus, feedback) => {
    setData(prev => ({
      ...prev,
      journals: prev.journals.map(j => 
        j.id === id ? { ...j, status: newStatus, feedback: feedback !== undefined ? feedback : j.feedback } : j
      )
    }));
    showToast(`Status jurnal berhasil diubah menjadi ${newStatus}`);
  };

  const addPortfolio = (portfolio) => {
    setData(prev => ({
      ...prev,
      portfolios: [{ ...portfolio, id: `p${Date.now()}`, date: new Date().toISOString().split('T')[0] }, ...prev.portfolios]
    }));
    showToast("Portofolio berhasil ditambahkan!");
  };

  return (
    <AppContext.Provider value={{ 
      data, 
      toast,
      showToast,
      clearToast,
      updateAssignmentStatus, 
      gradeAssignment,
      addMaterial, 
      addAssignment, 
      addQuiz,
      submitQuiz,
      addThread,
      submitAttendance,
      updateAttendance,
      addManualAttendance,
      markMaterialComplete,
      isMaterialCompleted,
      addXP,
      addJournal,
      updateJournalStatus,
      addPortfolio,
      resetDb: () => {
        localStorage.removeItem('elearningsmk_db');
        setData(INITIAL_DATA);
        showToast("Database berhasil direset!");
      }
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppStore = () => useContext(AppContext);

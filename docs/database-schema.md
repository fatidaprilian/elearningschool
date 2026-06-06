# Database Schema (Fase C: Data Architecture)

Meskipun sistem ini masih berwujud prototipe *frontend-only*, basis data lokal (`localStorage`) dibentuk mengikuti usulan skema logis dari hasil analisis TOGAF SMKN 1 Kota Depok.

## Entitas Logis

### 1. Data Pengguna (Siswa & Guru)
```json
{
  "id": "u1",
  "name": "Budi Santoso",
  "role": "student | teacher | admin",
  "email": "budi@smk.edu",
  "password": "password"
}
```

### 2. Data Kelas / Mata Pelajaran (Courses)
```json
{
  "id": "c1",
  "title": "Pemrograman Web",
  "teacherId": "u3",
  "description": "Belajar pengembangan web modern",
  "studentsCount": 32
}
```

### 3. Data Materi (Materials)
Repositori materi terpusat untuk distribusi, menggantikan Google Drive per-guru.
```json
{
  "id": "m1",
  "courseId": "c1",
  "title": "Pengantar HTML",
  "type": "pdf",
  "url": "#",
  "date": "2026-06-01"
}
```

### 4. Data Tugas (Assignments)
Menggantikan instruksi dari WhatsApp dan Google Classroom.
```json
{
  "id": "a1",
  "courseId": "c1",
  "title": "Buat Halaman Login",
  "deadline": "2026-06-15",
  "description": "Kumpulkan format zip.",
  "status": "tertunda | dikumpulkan | dinilai",
  "grade": 85,
  "studentId": "u1"
}
```

### 5. Data Evaluasi (Kuis)
Menggantikan Google Forms yang manual.
```json
{
  "id": "q1",
  "courseId": "c1",
  "title": "Kuis Konsep Dasar",
  "duration": 30,
  "dueDate": "2026-06-12",
  "questions": [
    {
      "id": 1,
      "text": "Pertanyaan?",
      "options": ["A", "B", "C"],
      "correct": 1
    }
  ]
}
```

### 6. Data Forum (Threads)
Ruang komunikasi terpusat antara guru dan siswa.
```json
{
  "id": "t1",
  "courseId": "c1",
  "title": "Topik diskusi",
  "authorId": "u1",
  "replies": 3,
  "date": "2026-06-05"
}
```

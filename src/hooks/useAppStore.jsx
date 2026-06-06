import { createContext, useContext, useState, useEffect } from 'react';

const INITIAL_DATA = {
  users: [
    { id: "u1", name: "Budi Santoso", role: "student", email: "budi@smk.edu", password: "password" },
    { id: "u2", name: "Siti Rahma", role: "student", email: "siti@smk.edu", password: "password" },
    { id: "u3", name: "Pak Anton", role: "teacher", email: "anton@smk.edu", password: "password" },
    { id: "u4", name: "Ibu Ratna", role: "teacher", email: "ratna@smk.edu", password: "password" },
    { id: "u5", name: "Admin Utama", role: "admin", email: "admin@smk.edu", password: "password" },
  ],
  courses: [
    { id: "c1", title: "Pemrograman Web", teacherId: "u3", description: "Belajar pengembangan web modern menggunakan HTML, CSS, dan JS.", studentsCount: 32 },
    { id: "c2", title: "Sistem Basis Data", teacherId: "u4", description: "Konsep database relasional, SQL, dan normalisasi.", studentsCount: 28 },
    { id: "c3", title: "Jaringan Komputer", teacherId: "u3", description: "Dasar jaringan, TCP/IP, dan konfigurasi router.", studentsCount: 30 },
    { id: "c4", title: "Rekayasa Perangkat Lunak", teacherId: "u4", description: "SDLC, metodologi agile, dan manajemen proyek.", studentsCount: 35 },
    { id: "c5", title: "Kewirausahaan", teacherId: "u3", description: "Membangun model bisnis dan strategi startup.", studentsCount: 40 },
  ],
  materials: [
    { id: "m1", courseId: "c1", title: "Pengantar HTML", type: "pdf", url: "#", date: "2026-06-01" },
    { id: "m2", courseId: "c1", title: "Panduan CSS Flexbox", type: "pdf", url: "#", date: "2026-06-02" },
  ],
  assignments: [
    { id: "a1", courseId: "c1", title: "Buat Halaman Login", deadline: "2026-06-15", description: "Buat halaman login responsif. Kumpulkan dalam format ZIP.", status: "tertunda", grade: null, studentId: "u1" },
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
    }
  ],
  quizScores: [],
  threads: [],
  announcements: [
    { id: "an1", title: "Selamat datang di LMS baru!", date: "2026-06-01", author: "Admin Utama" },
  ],
  progress: {
    overall: 65,
    courses: [
      { courseId: "c1", completed: 80 },
    ]
  },
  attendance: [
    { id: "att1", courseId: "c1", studentId: "u1", status: "hadir", date: "2026-06-05" },
    { id: "att2", courseId: "c1", studentId: "u2", status: "hadir", date: "2026-06-05" },
    { id: "att3", courseId: "c2", studentId: "u1", status: "izin", date: "2026-06-05" }
  ]
};

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('elearningsmk_db');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Automatically migrate missing collections to prevent crashes
      if (!parsed.attendance) {
        parsed.attendance = INITIAL_DATA.attendance;
      }
      return parsed;
    }
    localStorage.setItem('elearningsmk_db', JSON.stringify(INITIAL_DATA));
    return INITIAL_DATA;
  });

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
  };

  const gradeAssignment = (id, grade) => {
    setData(prev => ({
      ...prev,
      assignments: prev.assignments.map(a => 
        a.id === id ? { ...a, status: "dinilai", grade: grade } : a
      )
    }));
  };

  const addMaterial = (material) => {
    setData(prev => ({
      ...prev,
      materials: [{ ...material, id: `m${Date.now()}`, date: new Date().toISOString().split('T')[0] }, ...prev.materials]
    }));
  };

  const addAssignment = (assignment) => {
    setData(prev => ({
      ...prev,
      assignments: [{ ...assignment, id: `a${Date.now()}`, status: "tertunda", grade: null, studentId: "u1" }, ...prev.assignments]
    }));
  };

  const addQuiz = (quiz) => {
    setData(prev => ({
      ...prev,
      quizzes: [{ ...quiz, id: `q${Date.now()}` }, ...prev.quizzes]
    }));
  };

  const submitQuiz = (quizId, score, studentId) => {
    setData(prev => ({
      ...prev,
      quizScores: [...prev.quizScores, { quizId, score, studentId, date: new Date().toISOString() }]
    }));
  };

  const addThread = (thread) => {
    setData(prev => ({
      ...prev,
      threads: [{ ...thread, id: `t${Date.now()}`, replies: 0, date: new Date().toISOString().split('T')[0] }, ...prev.threads]
    }));
  };

  const submitAttendance = (courseId, studentId, status) => {
    setData(prev => {
      const today = new Date().toISOString().split('T')[0];
      // Check if already attended today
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
      // Find if already exists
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

  return (
    <AppContext.Provider value={{ 
      data, 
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
      resetDb: () => setData(INITIAL_DATA) 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppStore = () => useContext(AppContext);

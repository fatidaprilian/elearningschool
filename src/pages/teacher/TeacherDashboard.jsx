import { Link } from "react-router-dom";
import { useAppStore } from "../../hooks/useAppStore";
import { Users, BookOpen, FileEdit, Bell } from "lucide-react";

const TeacherDashboard = () => {
  const { data } = useAppStore();
  
  // Dynamically get the logged in teacher ID
  const currentUser = data.users.find(u => u.role === (localStorage.getItem("role") || "teacher"));
  const teacherId = currentUser?.id || "u3"; 
  const myCourses = data.courses.filter(c => c.teacherId === teacherId);
  const totalStudents = myCourses.reduce((acc, curr) => acc + curr.studentsCount, 0);

  // Get assignments for these courses that are "dikumpulkan" (submitted)
  const pendingGrading = data.assignments.filter(a => myCourses.some(c => c.id === a.courseId) && a.status === "dikumpulkan").length;

  return (
    <div className="flex-col gap-xl">
      <div className="flex justify-between items-center color-block bg-pink" style={{ padding: "var(--space-xl)" }}>
        <div>
          <h2 style={{ margin: 0 }}>Beranda Pengajar</h2>
          <p style={{ marginTop: "var(--space-xs)", fontSize: "20px" }}>Kelola kelas, materi, dan evaluasi nilai siswa.</p>
        </div>
        <button className="btn-primary flex items-center gap-xs"><Bell size={20} /> Buat Pengumuman</button>
      </div>

      <div className="flex gap-lg" style={{ flexWrap: "wrap" }}>
        {/* Quick Stats in Figma style (Dense, monochrome tools) */}
        <div className="tool-panel flex items-center justify-between" style={{ flex: 1, minWidth: "200px" }}>
          <div className="flex-col">
            <span className="eyebrow" style={{ color: "gray" }}>Total Siswa</span>
            <h1 style={{ margin: 0, fontSize: "48px" }}>{totalStudents}</h1>
          </div>
          <Users color="var(--primary)" size={48} opacity={0.2} />
        </div>

        <div className="tool-panel flex items-center justify-between" style={{ flex: 1, minWidth: "200px" }}>
          <div className="flex-col">
            <span className="eyebrow" style={{ color: "gray" }}>Kelas Aktif</span>
            <h1 style={{ margin: 0, fontSize: "48px" }}>{myCourses.length}</h1>
          </div>
          <BookOpen color="var(--primary)" size={48} opacity={0.2} />
        </div>

        <div className="tool-panel flex items-center justify-between" style={{ flex: 1, minWidth: "200px", backgroundColor: pendingGrading > 0 ? "var(--block-lime)" : "var(--canvas)" }}>
          <div className="flex-col">
            <span className="eyebrow" style={{ color: pendingGrading > 0 ? "var(--ink)" : "gray" }}>Perlu Dinilai</span>
            <h1 style={{ margin: 0, fontSize: "48px" }}>{pendingGrading}</h1>
          </div>
          <FileEdit color="var(--primary)" size={48} opacity={0.2} />
        </div>
      </div>

      <div className="flex gap-xl" style={{ flexWrap: "wrap", alignItems: "flex-start" }}>
        {/* Assigned Courses */}
        <div className="flex-col gap-sm" style={{ flex: 2, minWidth: "400px" }}>
          <h3 style={{ margin: 0 }}>Kelas yang Diampu</h3>
          <div className="tool-panel" style={{ padding: 0, overflow: "hidden" }}>
            <table>
              <thead>
                <tr>
                  <th>Nama Kelas</th>
                  <th>Jumlah Siswa</th>
                  <th style={{ textAlign: "right" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {myCourses.map(c => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 500 }}>{c.title}</td>
                    <td style={{ color: "gray" }}>{c.studentsCount} Siswa</td>
                    <td style={{ textAlign: "right" }}>
                      <Link to={`/courses/${c.id}`}><button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }}>Kelola</button></Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions (Figma list style) */}
        <div className="flex-col gap-sm" style={{ flex: 1, minWidth: "300px" }}>
          <h3 style={{ margin: 0 }}>Aksi Cepat</h3>
          <div className="tool-panel flex-col gap-md">
            <Link to="/teacher/attendance/c1"><button className="btn-secondary flex justify-between" style={{ width: "100%", backgroundColor: "var(--block-lime)", color: "var(--ink)", fontWeight: 700, border: "2px solid var(--ink)" }}><span>Kelola Absensi Harian</span> &rarr;</button></Link>
            <Link to="/teacher/journal-review"><button className="btn-secondary flex justify-between" style={{ width: "100%", backgroundColor: "var(--block-pink)", color: "var(--ink)", fontWeight: 700, border: "2px solid var(--ink)" }}><span>Review Jurnal PKL</span> &rarr;</button></Link>
            <Link to="/teacher/materials"><button className="btn-secondary flex justify-between" style={{ width: "100%" }}><span>Unggah Materi</span> &rarr;</button></Link>
            <Link to="/teacher/assignments"><button className="btn-secondary flex justify-between" style={{ width: "100%" }}><span>Buat Tugas Baru</span> &rarr;</button></Link>
            <Link to="/teacher/quiz-builder"><button className="btn-secondary flex justify-between" style={{ width: "100%" }}><span>Pembuat Kuis</span> &rarr;</button></Link>
            <Link to="/teacher/grades"><button className="btn-secondary flex justify-between" style={{ width: "100%" }}><span>Buku Nilai</span> &rarr;</button></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;

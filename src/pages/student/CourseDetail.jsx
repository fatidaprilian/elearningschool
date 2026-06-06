import { useParams, Link, useNavigate } from "react-router-dom";
import { useAppStore } from "../../hooks/useAppStore";
import { FileText, Edit, ArrowLeft } from "lucide-react";

const CourseDetail = () => {
  const { courseId } = useParams();
  const { data, submitAttendance } = useAppStore();
  const navigate = useNavigate();
  
  const id = courseId || data.courses[0].id;
  const course = data.courses.find(c => c.id === id);
  const materials = data.materials.filter(m => m.courseId === id);
  const assignments = data.assignments.filter(a => a.courseId === id);
  const teacher = data.users.find(u => u.id === course?.teacherId);

  const role = localStorage.getItem("role") || "student";
  const today = new Date().toISOString().split('T')[0];
  const currentStudentId = "u1"; // Default demo student (Budi)
  const todayAttendance = (data.attendance || []).find(
    a => a.courseId === id && a.studentId === currentStudentId && a.date === today
  );

  if (!course) return <div>Kelas tidak ditemukan.</div>;

  return (
    <div className="flex-col gap-xl">
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>

      <div className="color-block bg-navy flex-col justify-center" style={{ padding: "var(--space-xl)" }}>
        <h1 style={{ marginBottom: "var(--space-xs)", marginTop: 0 }}>{course.title}</h1>
        <p style={{ fontSize: "20px", maxWidth: "600px", margin: 0 }}>{course.description}</p>
        <div className="flex gap-md mt-md eyebrow" style={{ opacity: 0.7 }}>
          <span>Pengajar: {teacher ? teacher.name : course.teacherId}</span>
          <span>•</span>
          <span>Siswa: {course.studentsCount} Aktif</span>
          {role === "teacher" && (
            <>
              <span>•</span>
              <span style={{ color: "var(--block-lime)" }}>Mode Pengajar</span>
            </>
          )}
        </div>
      </div>

      {/* Attendance Widget */}
      <div className="tool-panel flex justify-between items-center bg-canvas" style={{ border: "2px solid var(--ink)", boxShadow: "var(--shadow-crisp)" }}>
        <div className="flex-col gap-xxs">
          <h3 style={{ margin: 0 }}>Absensi Hari Ini ({today})</h3>
          <p style={{ color: "gray", margin: 0 }}>Silakan isi kehadiran Anda untuk mengikuti sesi belajar hari ini.</p>
        </div>
        
        {role === "teacher" ? (
          <Link to={`/teacher/attendance/${course.id}`}>
            <button className="btn-primary">Kelola Kehadiran Kelas &rarr;</button>
          </Link>
        ) : todayAttendance ? (
          <div className="flex items-center gap-sm">
            <span className="caption" style={{ 
              backgroundColor: todayAttendance.status === "hadir" ? "var(--block-mint)" : todayAttendance.status === "izin" ? "var(--block-cream)" : "var(--block-pink)", 
              border: "2px solid var(--ink)", 
              boxShadow: "2px 2px 0px rgba(0,0,0,1)",
              padding: "8px 16px", 
              borderRadius: "var(--radius-pill)",
              fontWeight: 700,
              textTransform: "uppercase"
            }}>
              {todayAttendance.status}
            </span>
          </div>
        ) : (
          <div className="flex gap-sm">
            <button className="btn-secondary" style={{ backgroundColor: "var(--block-lime)", color: "var(--ink)", border: "2px solid var(--ink)", boxShadow: "2px 2px 0px rgba(0,0,0,1)", cursor: "pointer" }} onClick={() => submitAttendance(course.id, currentStudentId, "hadir")}>Hadir</button>
            <button className="btn-secondary" style={{ backgroundColor: "var(--block-cream)", color: "var(--ink)", border: "2px solid var(--ink)", boxShadow: "2px 2px 0px rgba(0,0,0,1)", cursor: "pointer" }} onClick={() => submitAttendance(course.id, currentStudentId, "izin")}>Izin</button>
            <button className="btn-secondary" style={{ backgroundColor: "var(--block-pink)", color: "var(--ink)", border: "2px solid var(--ink)", boxShadow: "2px 2px 0px rgba(0,0,0,1)", cursor: "pointer" }} onClick={() => submitAttendance(course.id, currentStudentId, "sakit")}>Sakit</button>
          </div>
        )}
      </div>

      <div className="flex gap-xl" style={{ flexWrap: "wrap", alignItems: "flex-start" }}>
        {/* Materials */}
        <div className="flex-col gap-md" style={{ flex: 1, minWidth: "300px" }}>
          <div className="flex justify-between items-center">
            <h3 style={{ margin: 0 }}>Materi Pembelajaran</h3>
            {role === "teacher" && (
              <Link to="/teacher/materials">
                <button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }}>+ Unggah</button>
              </Link>
            )}
          </div>
          {materials.map(mat => (
            <div key={mat.id} className="tool-panel flex items-center justify-between">
              <div className="flex items-center gap-md">
                <div className="btn-icon"><FileText size={20} /></div>
                <div>
                  <div style={{ fontWeight: 500 }}>{mat.title}</div>
                  <div className="caption" style={{ color: "gray", marginTop: "4px" }}>{mat.type} • Ditambahkan {mat.date}</div>
                </div>
              </div>
              <button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }}>Unduh</button>
            </div>
          ))}
          {materials.length === 0 && <p style={{ color: "gray" }}>Belum ada materi tersedia.</p>}
        </div>

        {/* Assignments */}
        <div className="flex-col gap-md" style={{ flex: 1, minWidth: "300px" }}>
          <div className="flex justify-between items-center">
            <h3 style={{ margin: 0 }}>Tugas & Kuis</h3>
            {role === "teacher" && (
              <Link to="/teacher/assignments">
                <button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }}>+ Buat Tugas</button>
              </Link>
            )}
          </div>
          {assignments.map(ass => (
            <div key={ass.id} className="tool-panel flex items-center justify-between">
              <div className="flex items-center gap-md">
                <div className="btn-icon"><Edit size={20} /></div>
                <div>
                  <div style={{ fontWeight: 500 }}>{ass.title}</div>
                  <div className="caption" style={{ color: "var(--accent-magenta)", marginTop: "4px" }}>Tenggat: {ass.deadline}</div>
                </div>
              </div>
              {role === "teacher" ? (
                <Link to="/teacher/assignments">
                  <button className="btn-primary" style={{ padding: "6px 16px", fontSize: "16px" }}>
                    Kelola & Nilai
                  </button>
                </Link>
              ) : (
                <Link to={`/assignments/${ass.id}`}>
                  <button className={ass.status === "dikumpulkan" || ass.status === "dinilai" ? "btn-secondary" : "btn-primary"} style={{ padding: "6px 16px", fontSize: "16px" }}>
                    {ass.status === "dikumpulkan" || ass.status === "dinilai" ? "Lihat" : "Kerjakan"}
                  </button>
                </Link>
              )}
            </div>
          ))}
          {assignments.length === 0 && <p style={{ color: "gray" }}>Tidak ada tugas saat ini.</p>}
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

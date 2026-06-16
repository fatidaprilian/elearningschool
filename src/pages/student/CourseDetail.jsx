import { useParams, Link, useNavigate } from "react-router-dom";
import { useAppStore } from "../../hooks/useAppStore";
import { Play, BookOpen, Edit, ArrowLeft, CheckCircle, ChevronRight } from "lucide-react";

const CourseDetail = () => {
  const { courseId } = useParams();
  const { data, submitAttendance, isMaterialCompleted } = useAppStore();
  const navigate = useNavigate();
  
  const id = courseId || (data.courses && data.courses[0] ? data.courses[0].id : "c1");
  const course = (data.courses || []).find(c => c.id === id);
  const materials = (data.materials || []).filter(m => m.courseId === id);
  const assignments = (data.assignments || []).filter(a => a.courseId === id);
  const teacher = (data.users || []).find(u => u.id === course?.teacherId);

  const role = localStorage.getItem("role") || "student";
  const today = new Date().toISOString().split('T')[0];
  const currentStudentId = "u1"; // Default demo student (Budi)
  const todayAttendance = (data.attendance || []).find(
    a => a.courseId === id && a.studentId === currentStudentId && a.date === today
  );

  // Safe wrapper for isMaterialCompleted
  const checkCompleted = (materialId) => {
    try { return isMaterialCompleted ? isMaterialCompleted(materialId) : false; }
    catch { return false; }
  };

  // Calculate material progress
  const completedCount = materials.filter(m => checkCompleted(m.id)).length;
  const progressPercent = materials.length > 0 ? Math.round((completedCount / materials.length) * 100) : 0;

  if (!course) return <div>Kelas tidak ditemukan.</div>;

  return (
    <div className="flex-col gap-xl">
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>

      <div className="color-block bg-navy flex-col justify-center" style={{ padding: "var(--space-xl)" }}>
        <h1 style={{ marginBottom: "var(--space-xs)", marginTop: 0 }}>{course.title}</h1>
        <p style={{ fontSize: "18px", maxWidth: "600px", margin: 0, opacity: 0.85 }}>{course.description}</p>
        <div className="flex gap-md mt-md eyebrow" style={{ opacity: 0.65, flexWrap: "wrap" }}>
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

        {/* Schedule pills */}
        {(course.schedule || []).length > 0 && (
          <div className="flex gap-sm mt-md" style={{ flexWrap: "wrap" }}>
            {(course.schedule || []).map((s, i) => (
              <div key={i} style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "var(--radius-pill)",
                padding: "6px 14px",
                fontSize: "13px",
                fontWeight: 500,
                color: "#ffffff",
              }}>
                <span style={{ fontWeight: 700, color: "var(--block-lime)" }}>{s.day}</span>
                <span style={{ opacity: 0.5 }}>·</span>
                <span>{s.time}</span>
                <span style={{ opacity: 0.5 }}>·</span>
                <span style={{ opacity: 0.75 }}>{s.room}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Progress bar */}
      {materials.length > 0 && (
        <div className="tool-panel flex-col gap-sm">
          <div className="flex justify-between items-center">
            <h4 className="flex items-center gap-sm" style={{ margin: 0 }}>
              <CheckCircle size={20} color="var(--primary)" />
              Progres Pembelajaran
            </h4>
            <span style={{ fontWeight: 700, fontSize: "18px", color: progressPercent === 100 ? "var(--semantic-success)" : "var(--ink)" }}>
              {completedCount}/{materials.length} materi
            </span>
          </div>
          <div style={{ width: "100%", height: "8px", backgroundColor: "var(--hairline)", borderRadius: "var(--radius-pill)", overflow: "hidden" }}>
            <div style={{
              width: `${progressPercent}%`,
              height: "100%",
              backgroundColor: progressPercent === 100 ? "var(--semantic-success)" : "var(--primary)",
              transition: "width 0.4s ease",
              borderRadius: "var(--radius-pill)",
            }} />
          </div>
        </div>
      )}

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
                <button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }}>+ Tambah</button>
              </Link>
            )}
          </div>
          {materials.map((mat, idx) => {
            const completed = checkCompleted(mat.id);
            return (
              <Link key={mat.id} to={`/courses/${id}/lesson/${mat.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <div className="tool-panel flex items-center justify-between" style={{
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  border: completed ? "1px solid var(--semantic-success)" : "1px solid var(--hairline)",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <div className="flex items-center gap-md">
                    <div className="btn-icon" style={{
                      backgroundColor: mat.type === "video" ? "var(--block-lilac)" : "var(--block-mint)",
                      border: "2px solid var(--ink)",
                      boxShadow: "2px 2px 0px rgba(0,0,0,1)",
                    }}>
                      {mat.type === "video" ? <Play size={20} /> : <BookOpen size={20} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-sm">
                        <span style={{ fontWeight: 600 }}>{mat.title}</span>
                        {completed && <CheckCircle size={16} color="var(--semantic-success)" />}
                      </div>
                      <div className="caption flex items-center gap-xs" style={{ color: "gray", marginTop: "4px" }}>
                        <span style={{
                          backgroundColor: mat.type === "video" ? "var(--block-lilac)" : "var(--block-mint)",
                          padding: "2px 8px",
                          borderRadius: "var(--radius-pill)",
                          fontSize: "11px",
                          fontWeight: 700,
                          textTransform: "uppercase",
                        }}>
                          {mat.type === "video" ? "Video" : "Teks"}
                        </span>
                        <span>•</span>
                        <span>{mat.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-xs" style={{ color: "var(--primary)" }}>
                    <span style={{ fontSize: "14px", fontWeight: 600 }}>Pelajari</span>
                    <ChevronRight size={18} />
                  </div>
                </div>
              </Link>
            );
          })}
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

          {/* Quizzes for this course */}
          {(data.quizzes || []).filter(q => q.courseId === id).length > 0 && (
            <div className="flex-col gap-md mt-md">
              <h4 style={{ margin: 0, color: "var(--ink-secondary)" }}>Kuis Tersedia</h4>
              {(data.quizzes || []).filter(q => q.courseId === id).map(quiz => {
                const hasScore = (data.quizScores || []).find(s => s.quizId === quiz.id && s.studentId === "u1");
                return (
                  <div key={quiz.id} className="tool-panel flex items-center justify-between">
                    <div className="flex items-center gap-md">
                      <div className="btn-icon" style={{ backgroundColor: "var(--block-cream)", border: "2px solid var(--ink)", boxShadow: "2px 2px 0 rgba(0,0,0,1)" }}>
                        <Edit size={20} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 500 }}>{quiz.title}</div>
                        <div className="caption" style={{ color: "var(--ink-muted)", marginTop: "4px" }}>
                          {quiz.duration} menit • {quiz.questions.length} soal
                        </div>
                      </div>
                    </div>
                    {role === "teacher" ? (
                      <Link to="/teacher/quiz-builder">
                        <button className="btn-secondary" style={{ padding: "6px 16px", fontSize: "14px" }}>Kelola</button>
                      </Link>
                    ) : hasScore ? (
                      <span className="caption" style={{
                        backgroundColor: "var(--block-mint)",
                        border: "2px solid var(--ink)",
                        boxShadow: "2px 2px 0 rgba(0,0,0,1)",
                        padding: "6px 14px",
                        borderRadius: "var(--radius-pill)",
                        fontWeight: 700,
                      }}>
                        Skor: {hasScore.score}%
                      </span>
                    ) : (
                      <Link to={`/quiz/${quiz.id}`}>
                        <button className="btn-primary" style={{ padding: "6px 16px", fontSize: "16px" }}>Kerjakan</button>
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

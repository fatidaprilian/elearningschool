import { useParams, useNavigate } from "react-router-dom";
import { useAppStore } from "../../hooks/useAppStore";
import { ArrowLeft, CheckCircle, AlertCircle, HelpCircle } from "lucide-react";

const AttendanceManagement = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { data, addManualAttendance } = useAppStore();

  const id = courseId || data.courses[0].id;
  const course = data.courses.find(c => c.id === id);
  const students = data.users.filter(u => u.role === "student");
  
  const today = new Date().toISOString().split('T')[0];
  const courseAttendance = (data.attendance || []).filter(a => a.courseId === id && a.date === today);

  if (!course) return <div style={{ padding: "var(--space-xl)" }}>Kelas tidak ditemukan.</div>;

  // Calculate statistics
  const totalStudents = students.length;
  const presentCount = courseAttendance.filter(a => a.status === "hadir").length;
  const permitCount = courseAttendance.filter(a => a.status === "izin").length;
  const sickCount = courseAttendance.filter(a => a.status === "sakit").length;
  const absentCount = totalStudents - courseAttendance.length;

  const attendanceRate = totalStudents > 0 
    ? Math.round((presentCount / totalStudents) * 100) 
    : 0;

  const handleStatusChange = (studentId, status) => {
    addManualAttendance(id, studentId, status, today);
  };

  return (
    <div className="flex-col gap-xl">
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Kembali ke Kelas
      </button>

      <div className="flex justify-between items-center color-block bg-lime" style={{ padding: "var(--space-xl)" }}>
        <div>
          <h2 style={{ margin: 0 }}>Kelola Kehadiran: {course.title}</h2>
          <p style={{ marginTop: "var(--space-xs)", fontSize: "20px" }}>Rekapitulasi dan kelola absensi harian siswa ({today}).</p>
        </div>
      </div>

      {/* Grid Statistik */}
      <div className="flex gap-lg" style={{ flexWrap: "wrap" }}>
        <div className="tool-panel flex items-center justify-between" style={{ flex: 1, minWidth: "180px" }}>
          <div className="flex-col">
            <span className="eyebrow" style={{ color: "gray" }}>Tingkat Kehadiran</span>
            <h1 style={{ margin: 0, fontSize: "40px", color: attendanceRate >= 75 ? "var(--semantic-success)" : "var(--accent-magenta)" }}>{attendanceRate}%</h1>
          </div>
          <CheckCircle size={40} color="var(--primary)" opacity={0.2} />
        </div>
        
        <div className="tool-panel flex items-center justify-between" style={{ flex: 1, minWidth: "150px" }}>
          <div className="flex-col">
            <span className="eyebrow" style={{ color: "gray" }}>Hadir</span>
            <h1 style={{ margin: 0, fontSize: "40px" }}>{presentCount} <span style={{ fontSize: "16px", color: "gray" }}>/ {totalStudents}</span></h1>
          </div>
        </div>

        <div className="tool-panel flex items-center justify-between" style={{ flex: 1, minWidth: "150px" }}>
          <div className="flex-col">
            <span className="eyebrow" style={{ color: "gray" }}>Izin / Sakit</span>
            <h1 style={{ margin: 0, fontSize: "40px" }}>{permitCount + sickCount}</h1>
          </div>
        </div>

        <div className="tool-panel flex items-center justify-between" style={{ flex: 1, minWidth: "150px", backgroundColor: absentCount > 0 ? "var(--block-pink)" : "var(--canvas)" }}>
          <div className="flex-col">
            <span className="eyebrow" style={{ color: absentCount > 0 ? "var(--ink)" : "gray" }}>Belum Absen</span>
            <h1 style={{ margin: 0, fontSize: "40px" }}>{absentCount}</h1>
          </div>
          <AlertCircle size={40} color="var(--accent-magenta)" opacity={absentCount > 0 ? 0.3 : 0.1} />
        </div>
      </div>

      {/* Daftar Siswa */}
      <div className="tool-panel" style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead>
            <tr>
              <th>Nama Siswa</th>
              <th>Status Absensi Harian</th>
              <th style={{ textAlign: "right" }}>Aksi Cepat Absen</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => {
              const record = courseAttendance.find(a => a.studentId === s.id);
              const currentStatus = record ? record.status : "Belum Absen";

              return (
                <tr key={s.id}>
                  <td style={{ fontWeight: 500 }}>{s.name}</td>
                  <td>
                    <span className="caption" style={{ 
                      backgroundColor: currentStatus === "hadir" 
                        ? "var(--block-mint)" 
                        : currentStatus === "izin" 
                        ? "var(--block-cream)" 
                        : currentStatus === "sakit" 
                        ? "var(--block-pink)" 
                        : "var(--surface-soft)",
                      border: "1px solid var(--hairline)",
                      padding: "6px 12px",
                      borderRadius: "var(--radius-pill)",
                      fontWeight: 700,
                      textTransform: "uppercase"
                    }}>
                      {currentStatus}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <div className="flex gap-xs" style={{ justifyContent: "flex-end" }}>
                      <button 
                        className="btn-secondary" 
                        style={{ padding: "4px 10px", fontSize: "13px", backgroundColor: currentStatus === "hadir" ? "var(--block-mint)" : "transparent" }}
                        onClick={() => handleStatusChange(s.id, "hadir")}
                      >
                        Hadir
                      </button>
                      <button 
                        className="btn-secondary" 
                        style={{ padding: "4px 10px", fontSize: "13px", backgroundColor: currentStatus === "izin" ? "var(--block-cream)" : "transparent" }}
                        onClick={() => handleStatusChange(s.id, "izin")}
                      >
                        Izin
                      </button>
                      <button 
                        className="btn-secondary" 
                        style={{ padding: "4px 10px", fontSize: "13px", backgroundColor: currentStatus === "sakit" ? "var(--block-pink)" : "transparent" }}
                        onClick={() => handleStatusChange(s.id, "sakit")}
                      >
                        Sakit
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceManagement;

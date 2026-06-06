import { useAppStore } from "../../hooks/useAppStore";
import { Download, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const GradeManagement = () => {
  const { data } = useAppStore();
  const navigate = useNavigate();
  const students = data.users.filter(u => u.role === "student");

  const calculateGrade = (studentId) => {
    // Get Assignments
    const studentAssignments = data.assignments.filter(a => a.studentId === studentId && a.grade !== null);
    const avgAss = studentAssignments.length > 0 ? Math.round(studentAssignments.reduce((a, b) => a + b.grade, 0) / studentAssignments.length) : 0;
    
    // Get Quizzes
    const studentQuizzes = data.quizScores.filter(q => q.studentId === studentId);
    const avgQuiz = studentQuizzes.length > 0 ? Math.round(studentQuizzes.reduce((a, b) => a + b.score, 0) / studentQuizzes.length) : 0;

    const final = Math.round((avgAss * 0.6) + (avgQuiz * 0.4));
    let letter = "E";
    if (final >= 90) letter = "A";
    else if (final >= 80) letter = "B";
    else if (final >= 70) letter = "C";
    else if (final >= 60) letter = "D";

    return { avgAss, avgQuiz, final, letter };
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Nama Siswa,Rata-rata Tugas,Rata-rata Kuis,Nilai Akhir\n"
      + students.map(s => {
          const g = calculateGrade(s.id);
          return `${s.name},${g.avgAss},${g.avgQuiz},${g.letter} (${g.final})`;
        }).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "laporan_nilai_siswa.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="flex-col gap-xl">
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>

      <div className="flex justify-between items-center">
        <div>
          <h1 style={{ margin: 0 }}>Manajemen Nilai</h1>
          <p style={{ color: "gray", marginTop: "var(--space-xs)", fontSize: "20px" }}>Tinjau dan ekspor nilai akhir siswa.</p>
        </div>
        <button className="btn-secondary flex items-center gap-xs" onClick={handleExport}><Download size={20} /> Ekspor CSV</button>
      </div>

      <div className="tool-panel" style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead>
            <tr>
              <th>Nama Siswa</th>
              <th>Rata-rata Tugas (60%)</th>
              <th>Rata-rata Kuis (40%)</th>
              <th>Nilai Akhir</th>
              <th style={{ textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => {
              const g = calculateGrade(s.id);
              return (
                <tr key={s.id}>
                  <td style={{ fontWeight: 500 }}>{s.name}</td>
                  <td style={{ color: "gray" }}>{g.avgAss > 0 ? g.avgAss : "-"}</td>
                  <td style={{ color: "gray" }}>{g.avgQuiz > 0 ? g.avgQuiz : "-"}</td>
                  <td style={{ fontWeight: 700, color: g.final >= 70 ? "var(--semantic-success)" : "var(--ink)" }}>{g.letter} {g.final > 0 ? `(${g.final})` : ""}</td>
                  <td style={{ textAlign: "right" }}>
                    <button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }}>Rincian</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GradeManagement;

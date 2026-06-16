import { useParams, useNavigate } from "react-router-dom";
import { useAppStore } from "../../hooks/useAppStore";
import { UploadCloud, CheckCircle } from "lucide-react";

const AssignmentSubmission = () => {
  const { assignmentId } = useParams();
  const navigate = useNavigate();
  const { data, updateAssignmentStatus, addXP } = useAppStore();
  
  const id = assignmentId || data.assignments[0]?.id;
  const assignment = data.assignments.find(a => a.id === id);

  if (!assignment) return <div>Tugas tidak ditemukan</div>;

  const handleSimulateUpload = () => {
    // Simulate real interactivity by updating localStorage
    updateAssignmentStatus(id, "dikumpulkan");
    
    // Gamification Reward
    const studentId = data.users.find(u => u.role === (localStorage.getItem("role") || "student"))?.id || "u1";
    addXP(studentId, 50, `Tugas Dikumpulkan: ${assignment.title}`);
  };

  return (
    <div className="flex-col gap-lg" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        &larr; Kembali ke Kelas
      </button>

      <div className="tool-panel-soft">
        <h1 style={{ marginBottom: "var(--space-xs)" }}>{assignment.title}</h1>
        <div className="flex gap-md eyebrow" style={{ color: "gray", marginBottom: "var(--space-md)" }}>
          <span>Tenggat: {assignment.deadline}</span>
          <span>•</span>
          <span style={{ color: assignment.status === "dikumpulkan" ? "var(--semantic-success)" : "var(--accent-magenta)" }}>
            Status: {assignment.status}
          </span>
        </div>
        <p style={{ fontSize: "20px" }}>{assignment.description}</p>
      </div>

      <div className="tool-panel flex-col gap-md">
        <h3>Pengumpulan Tugas</h3>
        
        {assignment.status === "dikumpulkan" ? (
          <div className="flex-col items-center justify-center gap-sm bg-mint color-block" style={{ padding: "var(--space-xl)", borderRadius: "var(--radius-md)" }}>
            <CheckCircle color="var(--semantic-success)" size={48} />
            <h4 style={{ margin: 0 }}>File berhasil dikumpulkan</h4>
            <p style={{ color: "gray", margin: 0 }}>tugas_akhir_v2.zip</p>
            
            <div className="mt-md tool-panel" style={{ width: "100%", padding: "var(--space-md)" }}>
              <div className="eyebrow" style={{ color: "gray", marginBottom: "8px" }}>Umpan Balik Guru:</div>
              <p style={{ margin: 0, fontStyle: "italic" }}>"Pekerjaan bagus. Harap perbaiki struktur dokumentasi di tugas berikutnya."</p>
            </div>
          </div>
        ) : (
          <div className="flex-col items-center justify-center gap-md" style={{ padding: "var(--space-xxl)", backgroundColor: "var(--surface-soft)", borderRadius: "var(--radius-md)", border: "2px dashed var(--hairline)", cursor: "pointer" }} onClick={handleSimulateUpload}>
            <UploadCloud color="var(--primary)" size={48} />
            <div style={{ textAlign: "center" }}>
              <h4 style={{ margin: 0 }}>Klik untuk mengunggah atau tarik & lepas</h4>
              <p style={{ color: "gray", margin: "8px 0 0 0", fontSize: "16px" }}>ZIP, PDF, atau DOCX (maks. 10MB)</p>
            </div>
            <button className="btn-primary mt-sm">Pilih File (Simulasi Unggah)</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignmentSubmission;

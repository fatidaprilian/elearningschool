import { useState } from "react";
import { useAppStore } from "../../hooks/useAppStore";
import { Plus, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AssignmentManagement = () => {
  const { data, addAssignment, gradeAssignment } = useAppStore();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [newAss, setNewAss] = useState({ title: "", description: "", deadline: "", courseId: data.courses[0].id });
  const [gradingAss, setGradingAss] = useState(null);
  const [scoreInput, setScoreInput] = useState("");

  const handleCreate = () => {
    if (!newAss.title) return;
    addAssignment(newAss);
    setNewAss({ title: "", description: "", deadline: "", courseId: data.courses[0].id });
    setShowForm(false);
  };

  const handleGrade = (id) => {
    if (scoreInput !== "") {
      gradeAssignment(id, parseInt(scoreInput));
      setGradingAss(null);
      setScoreInput("");
    }
  };

  return (
    <div className="flex-col gap-xl">
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>

      <div className="flex justify-between items-center">
        <div>
          <h1 style={{ margin: 0 }}>Manajemen Tugas</h1>
          <p style={{ color: "gray", marginTop: "var(--space-xs)", fontSize: "20px" }}>Buat dan pantau pengumpulan tugas siswa.</p>
        </div>
        <button className="btn-primary flex items-center gap-xs" onClick={() => setShowForm(!showForm)}>
          <Plus size={20} /> {showForm ? "Batal" : "Buat Tugas Baru"}
        </button>
      </div>

      {showForm && (
        <div className="color-block bg-navy flex-col gap-md">
          <h3 style={{ margin: 0 }}>Formulir Tugas Baru</h3>
          <div className="flex gap-md" style={{ flexWrap: "wrap" }}>
            <input type="text" placeholder="Judul Tugas" className="text-input" value={newAss.title} onChange={e => setNewAss({...newAss, title: e.target.value})} style={{ flex: 2 }} />
            <input type="date" className="text-input" value={newAss.deadline} onChange={e => setNewAss({...newAss, deadline: e.target.value})} style={{ flex: 1 }} />
            <select className="text-input" value={newAss.courseId} onChange={e => setNewAss({...newAss, courseId: e.target.value})} style={{ flex: 1, appearance: "none" }}>
              {data.courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
          <textarea placeholder="Deskripsi Tugas..." className="text-input" rows={3} value={newAss.description} onChange={e => setNewAss({...newAss, description: e.target.value})}></textarea>
          <button className="btn-primary mt-sm" style={{ alignSelf: "flex-start", backgroundColor: "var(--canvas)", color: "var(--ink)" }} onClick={handleCreate}>Simpan & Publikasikan</button>
        </div>
      )}

      {gradingAss && (
        <div className="color-block bg-lime flex-col gap-md" style={{ border: "2px solid var(--ink)" }}>
          <h3 style={{ margin: 0 }}>Beri Nilai Tugas: {data.assignments.find(a => a.id === gradingAss)?.title}</h3>
          <div className="flex items-center gap-md">
            <input type="number" placeholder="Nilai (0-100)" className="text-input" value={scoreInput} onChange={e => setScoreInput(e.target.value)} style={{ maxWidth: "200px" }} />
            <button className="btn-primary" onClick={() => handleGrade(gradingAss)}>Simpan Nilai</button>
            <button className="btn-secondary" onClick={() => setGradingAss(null)}>Batal</button>
          </div>
        </div>
      )}

      <div className="tool-panel" style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead>
            <tr>
              <th>Judul Tugas</th>
              <th>Tenggat Waktu</th>
              <th>Status</th>
              <th>Nilai</th>
              <th style={{ textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.assignments.map(ass => (
              <tr key={ass.id}>
                <td style={{ fontWeight: 500 }}>{ass.title}</td>
                <td style={{ color: "gray" }}>{ass.deadline}</td>
                <td>
                  <span className="caption" style={{ backgroundColor: ass.status === "dikumpulkan" ? "var(--semantic-success)" : ass.status === "dinilai" ? "var(--block-lilac)" : "var(--accent-magenta)", color: ass.status === "dinilai" ? "var(--ink)" : "var(--on-primary)", padding: "4px 8px", borderRadius: "var(--radius-pill)", fontWeight: 600 }}>
                    {ass.status}
                  </span>
                </td>
                <td style={{ fontWeight: 700 }}>{ass.grade !== null ? ass.grade : "-"}</td>
                <td style={{ textAlign: "right" }}>
                  {ass.status === "dikumpulkan" && (
                    <button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }} onClick={() => setGradingAss(ass.id)}>Periksa</button>
                  )}
                  {ass.status === "dinilai" && (
                    <button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }} onClick={() => setGradingAss(ass.id)}>Revisi</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssignmentManagement;

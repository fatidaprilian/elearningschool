import { useState } from "react";
import { useAppStore } from "../../hooks/useAppStore";
import { Upload, Search, FileText, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MaterialManagement = () => {
  const { data, addMaterial } = useAppStore();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [newMat, setNewMat] = useState({ title: "", type: "pdf", courseId: data.courses[0].id });

  const handleUpload = () => {
    if (!newMat.title) return;
    addMaterial(newMat);
    setNewMat({ title: "", type: "pdf", courseId: data.courses[0].id });
    setShowForm(false);
  };

  return (
    <div className="flex-col gap-xl">
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>

      <div className="flex justify-between items-center">
        <div>
          <h1 style={{ margin: 0 }}>Manajemen Materi</h1>
          <p style={{ color: "gray", marginTop: "var(--space-xs)", fontSize: "20px" }}>Unggah dan kelola materi untuk setiap kelas.</p>
        </div>
        <button className="btn-primary flex items-center gap-xs" onClick={() => setShowForm(!showForm)}>
          <Upload size={20} /> {showForm ? "Batal" : "Unggah Materi"}
        </button>
      </div>

      {showForm && (
        <div className="color-block bg-cream flex-col gap-md">
          <h3 style={{ margin: 0 }}>Unggah Materi Baru</h3>
          <div className="flex gap-md" style={{ flexWrap: "wrap" }}>
            <input type="text" placeholder="Judul Materi" className="text-input" value={newMat.title} onChange={e => setNewMat({...newMat, title: e.target.value})} style={{ flex: 2, minWidth: "200px" }} />
            <select className="text-input" value={newMat.type} onChange={e => setNewMat({...newMat, type: e.target.value})} style={{ flex: 1, minWidth: "150px", appearance: "none" }}>
              <option value="pdf">PDF Document</option>
              <option value="video">Video MP4</option>
            </select>
            <select className="text-input" value={newMat.courseId} onChange={e => setNewMat({...newMat, courseId: e.target.value})} style={{ flex: 1, minWidth: "200px", appearance: "none" }}>
              {data.courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
          <button className="btn-primary mt-sm" style={{ alignSelf: "flex-start" }} onClick={handleUpload}>Simpan Materi</button>
        </div>
      )}

      <div className="flex gap-md items-center">
        <div className="flex items-center gap-xs" style={{ flex: 1, maxWidth: "400px", padding: "var(--space-xs) var(--space-md)", backgroundColor: "var(--surface-soft)", border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)" }}>
          <Search size={20} color="gray" />
          <input type="text" placeholder="Cari materi..." style={{ border: "none", outline: "none", width: "100%", backgroundColor: "transparent", fontSize: "18px" }} />
        </div>
      </div>

      <div className="tool-panel" style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead>
            <tr>
              <th>Judul Materi</th>
              <th>Tipe File</th>
              <th>ID Kelas</th>
              <th>Tanggal Diunggah</th>
              <th style={{ textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.materials.map(m => (
              <tr key={m.id}>
                <td style={{ fontWeight: 500 }} className="flex items-center gap-sm">
                  <div className="btn-icon" style={{ width: "32px", height: "32px" }}><FileText size={16} color="var(--primary)" /></div> {m.title}
                </td>
                <td>
                  <span className="caption" style={{ backgroundColor: "var(--canvas)", border: "1px solid var(--hairline)", padding: "4px 8px", borderRadius: "var(--radius-pill)", fontWeight: 600 }}>{m.type}</span>
                </td>
                <td style={{ color: "gray" }}>{m.courseId}</td>
                <td style={{ color: "gray" }}>{m.date}</td>
                <td style={{ textAlign: "right" }}>
                  <button className="btn-secondary" style={{ color: "var(--accent-magenta)", borderColor: "transparent", padding: "4px 12px", fontSize: "14px" }}>Hapus</button>
                </td>
              </tr>
            ))}
            {data.materials.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: "center", color: "gray", padding: "var(--space-xl)" }}>Belum ada materi.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MaterialManagement;

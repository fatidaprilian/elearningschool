import { useState } from "react";
import { useAppStore } from "../../hooks/useAppStore";
import { Upload, Search, FileText, ArrowLeft, Play, BookOpen, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MaterialManagement = () => {
  const { data, addMaterial } = useAppStore();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [newMat, setNewMat] = useState({
    title: "",
    type: "text",
    courseId: data.courses[0].id,
    content: "",
    videoUrl: "",
    description: "",
  });
  const [searchQuery, setSearchQuery] = useState("");

  const handleUpload = () => {
    if (!newMat.title) return;
    if (newMat.type === "text" && !newMat.content) return;
    if (newMat.type === "video" && !newMat.videoUrl) return;

    const materialToSave = {
      title: newMat.title,
      type: newMat.type,
      courseId: newMat.courseId,
    };

    if (newMat.type === "text") {
      materialToSave.content = newMat.content;
    } else {
      // Convert YouTube watch URL to embed URL
      let embedUrl = newMat.videoUrl;
      if (embedUrl.includes("watch?v=")) {
        const videoId = embedUrl.split("watch?v=")[1]?.split("&")[0];
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
      } else if (embedUrl.includes("youtu.be/")) {
        const videoId = embedUrl.split("youtu.be/")[1]?.split("?")[0];
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
      }
      materialToSave.videoUrl = embedUrl;
      materialToSave.description = newMat.description;
    }

    addMaterial(materialToSave);
    setNewMat({ title: "", type: "text", courseId: data.courses[0].id, content: "", videoUrl: "", description: "" });
    setShowForm(false);
  };

  const getCourseName = (courseId) => {
    const course = data.courses.find(c => c.id === courseId);
    return course ? course.title : courseId;
  };

  const filteredMaterials = data.materials.filter(m =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    getCourseName(m.courseId).toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-col gap-xl">
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>

      <div className="flex justify-between items-center" style={{ flexWrap: "wrap", gap: "var(--space-md)" }}>
        <div>
          <h1 style={{ margin: 0 }}>Manajemen Materi</h1>
          <p style={{ color: "gray", marginTop: "var(--space-xs)", fontSize: "20px" }}>Buat dan kelola konten pembelajaran untuk setiap kelas.</p>
        </div>
        <button className="btn-primary flex items-center gap-xs" onClick={() => setShowForm(!showForm)}>
          <Upload size={20} /> {showForm ? "Batal" : "Tambah Materi"}
        </button>
      </div>

      {showForm && (
        <div className="color-block bg-cream flex-col gap-md">
          <h3 style={{ margin: 0 }}>Tambah Konten Baru</h3>

          <div className="flex gap-md" style={{ flexWrap: "wrap" }}>
            <input
              type="text"
              placeholder="Judul Materi"
              className="text-input"
              value={newMat.title}
              onChange={e => setNewMat({...newMat, title: e.target.value})}
              style={{ flex: 2, minWidth: "200px" }}
            />
            <select
              className="text-input"
              value={newMat.type}
              onChange={e => setNewMat({...newMat, type: e.target.value})}
              style={{ flex: 1, minWidth: "150px", appearance: "none" }}
            >
              <option value="text">Konten Teks</option>
              <option value="video">Video YouTube</option>
            </select>
            <select
              className="text-input"
              value={newMat.courseId}
              onChange={e => setNewMat({...newMat, courseId: e.target.value})}
              style={{ flex: 1, minWidth: "200px", appearance: "none" }}
            >
              {data.courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>

          {newMat.type === "text" ? (
            <div className="flex-col gap-xs">
              <label className="caption" style={{ color: "var(--ink-secondary)", fontWeight: 600 }}>
                Konten Teks (mendukung format Markdown sederhana)
              </label>
              <textarea
                className="text-input"
                placeholder={"# Judul Materi\n\nTulis konten pembelajaran di sini...\n\n## Sub Judul\n\n- Poin pertama\n- Poin kedua\n\n```javascript\nconsole.log('Hello!');\n```"}
                value={newMat.content}
                onChange={e => setNewMat({...newMat, content: e.target.value})}
                style={{
                  minHeight: "200px",
                  fontFamily: "'Fira Code', monospace",
                  fontSize: "14px",
                  lineHeight: "1.6",
                  resize: "vertical",
                }}
              />
            </div>
          ) : (
            <div className="flex-col gap-md">
              <div className="flex-col gap-xs">
                <label className="caption" style={{ color: "var(--ink-secondary)", fontWeight: 600 }}>
                  URL Video YouTube
                </label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="text-input"
                  value={newMat.videoUrl}
                  onChange={e => setNewMat({...newMat, videoUrl: e.target.value})}
                />
                <span style={{ fontSize: "12px", color: "var(--ink-muted)" }}>
                  Mendukung format: youtube.com/watch?v=..., youtu.be/..., atau youtube.com/embed/...
                </span>
              </div>
              <div className="flex-col gap-xs">
                <label className="caption" style={{ color: "var(--ink-secondary)", fontWeight: 600 }}>
                  Deskripsi Video
                </label>
                <textarea
                  className="text-input"
                  placeholder="Deskripsi singkat tentang isi video..."
                  value={newMat.description}
                  onChange={e => setNewMat({...newMat, description: e.target.value})}
                  style={{ minHeight: "80px", resize: "vertical" }}
                />
              </div>
            </div>
          )}

          <button className="btn-primary mt-sm" style={{ alignSelf: "flex-start" }} onClick={handleUpload}>
            Simpan Materi
          </button>
        </div>
      )}

      <div className="flex gap-md items-center">
        <div className="flex items-center gap-xs" style={{ flex: 1, maxWidth: "400px", padding: "var(--space-xs) var(--space-md)", backgroundColor: "var(--surface-soft)", border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)" }}>
          <Search size={20} color="gray" />
          <input
            type="text"
            placeholder="Cari materi..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ border: "none", outline: "none", width: "100%", backgroundColor: "transparent", fontSize: "18px" }}
          />
        </div>
      </div>

      <div className="tool-panel" style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead>
            <tr>
              <th>Judul Materi</th>
              <th>Tipe</th>
              <th>Kelas</th>
              <th>Tanggal</th>
              <th style={{ textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredMaterials.map(m => (
              <tr key={m.id}>
                <td style={{ fontWeight: 500 }} className="flex items-center gap-sm">
                  <div className="btn-icon" style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: m.type === "video" ? "var(--block-lilac)" : "var(--block-mint)",
                  }}>
                    {m.type === "video" ? <Play size={16} color="var(--ink)" /> : <BookOpen size={16} color="var(--ink)" />}
                  </div>
                  {m.title}
                </td>
                <td>
                  <span className="caption" style={{
                    backgroundColor: m.type === "video" ? "var(--block-lilac)" : "var(--block-mint)",
                    border: "1px solid var(--hairline)",
                    padding: "4px 10px",
                    borderRadius: "var(--radius-pill)",
                    fontWeight: 600,
                    fontSize: "12px",
                    textTransform: "uppercase",
                  }}>
                    {m.type === "video" ? "Video" : "Teks"}
                  </span>
                </td>
                <td style={{ color: "var(--ink-secondary)" }}>{getCourseName(m.courseId)}</td>
                <td style={{ color: "gray" }}>{m.date}</td>
                <td style={{ textAlign: "right" }}>
                  <button className="btn-secondary" style={{ color: "var(--accent-magenta)", borderColor: "transparent", padding: "4px 12px", fontSize: "14px" }}>
                    <Trash2 size={14} /> Hapus
                  </button>
                </td>
              </tr>
            ))}
            {filteredMaterials.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: "center", color: "gray", padding: "var(--space-xl)" }}>Belum ada materi.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MaterialManagement;

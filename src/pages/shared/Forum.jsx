import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppStore } from "../../hooks/useAppStore";
import { MessageSquare, Plus } from "lucide-react";

const Forum = () => {
  const { data, addThread } = useAppStore();
  const [showForm, setShowForm] = useState(false);
  const [newThread, setNewThread] = useState({ title: "", courseId: data.courses[0].id });
  const [filterCourse, setFilterCourse] = useState("semua");

  const handlePost = () => {
    if (!newThread.title) return;
    const authorId = data.users.find(u => u.role === (localStorage.getItem("role") || "student"))?.id || "u1";
    addThread({ ...newThread, authorId });
    setNewThread({ title: "", courseId: data.courses[0].id });
    setShowForm(false);
  };

  return (
    <div className="flex-col gap-xl">
      <div className="flex justify-between items-center color-block bg-coral" style={{ padding: "var(--space-xl)" }}>
        <div>
          <h2 style={{ margin: 0 }}>Forum Diskusi</h2>
          <p style={{ marginTop: "var(--space-xs)", fontSize: "20px" }}>Tanya jawab dan diskusi dengan pengajar atau siswa lain.</p>
        </div>
        <button className="btn-primary flex items-center gap-xs" onClick={() => setShowForm(!showForm)}>
          <Plus size={20} /> {showForm ? "Batal" : "Buat Diskusi Baru"}
        </button>
      </div>

      {showForm && (
        <div className="tool-panel flex-col gap-md">
          <h3 style={{ margin: 0 }}>Topik Diskusi Baru</h3>
          <input type="text" placeholder="Judul Topik..." className="text-input" value={newThread.title} onChange={e => setNewThread({...newThread, title: e.target.value})} />
          <div className="flex gap-md items-center">
            <span style={{ fontSize: "16px" }}>Pilih Kelas Terkait:</span>
            <select className="text-input" value={newThread.courseId} onChange={e => setNewThread({...newThread, courseId: e.target.value})} style={{ width: "auto" }}>
              {data.courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
          <button className="btn-primary mt-sm" style={{ alignSelf: "flex-start" }} onClick={handlePost}>Kirim Topik</button>
        </div>
      )}

      {/* Course Filter */}
      <div className="flex items-center gap-sm">
        <span style={{ fontWeight: 600 }}>Filter Diskusi:</span>
        <select 
          className="text-input" 
          style={{ width: "auto", padding: "6px 12px" }}
          value={filterCourse}
          onChange={(e) => setFilterCourse(e.target.value)}
        >
          <option value="semua">Semua Kelas</option>
          {data.courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
      </div>

      <div className="tool-panel" style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead>
            <tr>
              <th>Topik Diskusi</th>
              <th>Pembuat</th>
              <th>Balasan</th>
              <th>Tanggal</th>
              <th style={{ textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.threads.filter(t => filterCourse === "semua" || t.courseId === filterCourse).map(t => {
              const author = data.users.find(u => u.id === t.authorId)?.name || "Anonim";
              const course = data.courses.find(c => c.id === t.courseId)?.title || "Umum";
              return (
                <tr key={t.id}>
                  <td style={{ fontWeight: 500 }}>
                    <div className="flex items-center gap-sm">
                      <MessageSquare size={18} color="gray" />
                      <div className="flex-col">
                        <span>{t.title}</span>
                        <span className="caption" style={{ color: "var(--primary)" }}>{course}</span>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: "gray" }}>{author}</td>
                  <td style={{ color: "gray" }}>{t.replies}</td>
                  <td style={{ color: "gray" }}>{t.date}</td>
                  <td style={{ textAlign: "right" }}>
                    <Link to={`/forum/${t.id}`}><button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }}>Buka Topik</button></Link>
                  </td>
                </tr>
              )
            })}
            {data.threads.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: "center", color: "gray", padding: "var(--space-xl)" }}>Belum ada diskusi.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Forum;

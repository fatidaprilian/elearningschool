import { useState } from "react";
import { Plus, Trash2, Eye, ArrowLeft } from "lucide-react";
import { useAppStore } from "../../hooks/useAppStore";
import { useNavigate } from "react-router-dom";

const QuizBuilder = () => {
  const { addQuiz, data } = useAppStore();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState(30);
  const [dueDate, setDueDate] = useState("");
  const [courseId, setCourseId] = useState(data.courses[0].id);
  const [questions, setQuestions] = useState([
    { id: 1, text: "Apa kepanjangan dari HTML?", options: ["Hyper Text Preprocessor", "Hyper Text Markup Language"], correct: 1 }
  ]);

  const handleAddQuestion = () => {
    setQuestions([...questions, { id: Date.now(), text: "", options: ["", ""], correct: 0 }]);
  };

  const handleRemoveQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const handleQuestionChange = (id, field, value, optIdx = null) => {
    setQuestions(questions.map(q => {
      if (q.id === id) {
        if (field === "text") return { ...q, text: value };
        if (field === "correct") return { ...q, correct: value };
        if (field === "options") {
          const newOps = [...q.options];
          newOps[optIdx] = value;
          return { ...q, options: newOps };
        }
      }
      return q;
    }));
  };

  const handleAddOption = (id) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, options: [...q.options, ""] } : q));
  };

  const handleSave = () => {
    if (!title || questions.length === 0) return;
    addQuiz({ title, duration: parseInt(duration), dueDate, courseId, questions });
    alert("Kuis berhasil disimpan ke basis data!");
    navigate("/teacher-dashboard");
  };

  return (
    <div className="flex-col gap-xl" style={{ maxWidth: "800px" }}>
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}><ArrowLeft size={16} /> Kembali ke Beranda</button>
      <div className="flex justify-between items-center color-block bg-lime" style={{ padding: "var(--space-xl)" }}>
        <div>
          <h2 style={{ margin: 0 }}>Pembuat Kuis</h2>
          <p style={{ marginTop: "var(--space-xs)", fontSize: "20px" }}>Rancang kuis interaktif untuk siswa Anda.</p>
        </div>
        <div className="flex gap-sm">
          <button className="btn-secondary flex items-center gap-xs" style={{ backgroundColor: "var(--canvas)" }}><Eye size={20} /> Pratinjau</button>
          <button className="btn-primary" onClick={handleSave}>Simpan Kuis</button>
        </div>
      </div>

      <div className="tool-panel flex-col gap-md">
        <h3 style={{ margin: 0 }}>Informasi Kuis</h3>
        <div className="flex-col gap-xs">
          <label style={{ fontSize: "16px", fontWeight: 500 }}>Judul Kuis</label>
          <input type="text" placeholder="Misal: UTS Web Dev" className="text-input" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="flex gap-md">
          <div className="flex-col gap-xs" style={{ flex: 1 }}>
            <label style={{ fontSize: "16px", fontWeight: 500 }}>Durasi (menit)</label>
            <input type="number" className="text-input" value={duration} onChange={e => setDuration(e.target.value)} />
          </div>
          <div className="flex-col gap-xs" style={{ flex: 1 }}>
            <label style={{ fontSize: "16px", fontWeight: 500 }}>Tenggat Waktu</label>
            <input type="date" className="text-input" value={dueDate} onChange={e => setDueDate(e.target.value)} />
          </div>
          <div className="flex-col gap-xs" style={{ flex: 1 }}>
            <label style={{ fontSize: "16px", fontWeight: 500 }}>Pilih Kelas</label>
            <select className="text-input" value={courseId} onChange={e => setCourseId(e.target.value)} style={{ appearance: "none" }}>
              {data.courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="flex-col gap-md">
        <div className="flex justify-between items-center">
          <h3 style={{ margin: 0 }}>Daftar Pertanyaan</h3>
          <button className="btn-secondary flex items-center gap-xs" onClick={handleAddQuestion}><Plus size={18} /> Tambah Soal</button>
        </div>

        {questions.map((q, idx) => (
          <div key={q.id} className="tool-panel-soft flex-col gap-md">
            <div className="flex justify-between items-center">
              <span className="eyebrow" style={{ color: "gray" }}>Pertanyaan {idx + 1}</span>
              <button className="btn-icon" style={{ backgroundColor: "transparent", color: "var(--accent-magenta)" }} onClick={() => handleRemoveQuestion(q.id)}><Trash2 size={20} /></button>
            </div>
            <input type="text" placeholder="Masukkan teks pertanyaan..." value={q.text} onChange={e => handleQuestionChange(q.id, "text", e.target.value)} className="text-input" />
            
            <div className="flex-col gap-xs mt-sm">
              <label className="caption" style={{ color: "gray" }}>Pilihan Jawaban (Pilih yang benar)</label>
              {q.options.map((opt, optIdx) => (
                <div key={optIdx} className="flex gap-md items-center">
                  <input type="radio" name={`correct-${q.id}`} checked={q.correct === optIdx} onChange={() => handleQuestionChange(q.id, "correct", optIdx)} style={{ width: "20px", height: "20px", accentColor: "var(--primary)" }} />
                  <input type="text" placeholder={`Pilihan ${optIdx + 1}`} value={opt} onChange={e => handleQuestionChange(q.id, "options", e.target.value, optIdx)} className="text-input" />
                </div>
              ))}
              <button className="btn-secondary mt-sm" onClick={() => handleAddOption(q.id)} style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }}>+ Tambah Pilihan</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizBuilder;

import { useState } from "react";
import { useAppStore } from "../../hooks/useAppStore";
import { Plus, Clock, CheckCircle, XCircle, FileText } from "lucide-react";

const StudentJournal = () => {
  const { data, addJournal } = useAppStore();
  const studentId = "u1";
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    activity: "",
    reflection: ""
  });

  const myJournals = (data.journals || []).filter(j => j.studentId === studentId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.activity || !formData.reflection) return;
    
    addJournal({
      studentId,
      date: formData.date,
      activity: formData.activity,
      reflection: formData.reflection
    });
    
    setFormData({ date: new Date().toISOString().split('T')[0], activity: "", reflection: "" });
    setShowForm(false);
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "dinilai": return <CheckCircle size={16} color="var(--semantic-success)" />;
      case "menunggu": return <Clock size={16} color="var(--semantic-warning)" />;
      case "revisi": return <XCircle size={16} color="var(--semantic-error)" />;
      default: return <Clock size={16} />;
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case "dinilai": return "Disetujui";
      case "menunggu": return "Menunggu Review";
      case "revisi": return "Perlu Revisi";
      default: return status;
    }
  };

  return (
    <div className="flex-col gap-xl">
      <div className="flex justify-between items-center color-block bg-mint" style={{ flexWrap: "wrap", gap: "var(--space-sm)", padding: "var(--space-xl)", border: "2px solid var(--ink)", boxShadow: "var(--shadow-crisp)", borderRadius: "var(--radius-lg)" }}>
        <div>
          <h2 style={{ margin: 0, color: "var(--ink)" }}>Jurnal Praktik / PKL</h2>
          <p style={{ margin: "var(--space-xs) 0 0 0", color: "var(--ink-secondary)", fontSize: "16px" }}>Catat aktivitas harian dan pembelajaran Anda.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)} style={{ backgroundColor: "var(--ink)", color: "var(--canvas)" }}>
          <Plus size={18} /> {showForm ? "Batal" : "Tambah Entri Baru"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="color-block flex-col gap-md bg-cream" style={{ border: "2px solid var(--ink)", boxShadow: "4px 4px 0px rgba(0,0,0,1)" }}>
          <h3 style={{ margin: 0 }}>Tulis Jurnal Baru</h3>
          
          <div className="flex-col gap-xs">
            <label className="caption" style={{ fontWeight: 600 }}>Tanggal Kegiatan</label>
            <input 
              type="date" 
              className="input-field" 
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
              required
            />
          </div>

          <div className="flex-col gap-xs">
            <label className="caption" style={{ fontWeight: 600 }}>Aktivitas / Pekerjaan yang Dilakukan</label>
            <textarea 
              className="input-field" 
              rows="3"
              placeholder="Contoh: Mengkonfigurasi routing OSPF pada router MikroTik..."
              value={formData.activity}
              onChange={e => setFormData({...formData, activity: e.target.value})}
              required
            />
          </div>

          <div className="flex-col gap-xs">
            <label className="caption" style={{ fontWeight: 600 }}>Refleksi / Pembelajaran (Hard & Soft Skills)</label>
            <textarea 
              className="input-field" 
              rows="3"
              placeholder="Contoh: Saya belajar pentingnya dokumentasi IP address agar tidak terjadi konflik jaringan..."
              value={formData.reflection}
              onChange={e => setFormData({...formData, reflection: e.target.value})}
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start", marginTop: "var(--space-sm)" }}>
            Simpan Jurnal
          </button>
        </form>
      )}

      <div className="flex-col gap-sm">
        {myJournals.length === 0 ? (
          <div className="tool-panel flex-col items-center justify-center gap-md" style={{ padding: "var(--space-xxl)", textAlign: "center" }}>
            <div className="btn-icon" style={{ backgroundColor: "var(--surface-soft)", width: "64px", height: "64px" }}>
              <FileText size={32} color="var(--ink-muted)" />
            </div>
            <div className="flex-col gap-xs">
              <h3 style={{ margin: 0 }}>Belum Ada Entri Jurnal</h3>
              <p style={{ margin: 0, color: "var(--ink-secondary)" }}>Mulai catat aktivitas harian praktik atau PKL Anda di sini.</p>
            </div>
          </div>
        ) : (
          myJournals.map(journal => (
            <div key={journal.id} className="card-interactive flex-col gap-md" style={{ padding: "var(--space-lg)" }}>
              <div className="flex justify-between items-start" style={{ flexWrap: "wrap", gap: "var(--space-sm)" }}>
                <div className="flex items-center gap-sm">
                  <div className="caption" style={{ backgroundColor: "var(--surface-soft)", padding: "4px 12px", borderRadius: "var(--radius-pill)", fontWeight: 600, border: "1px solid var(--ink)" }}>
                    {journal.date}
                  </div>
                  <div className="flex items-center gap-xs caption" style={{ fontWeight: 600, padding: "4px 12px", borderRadius: "var(--radius-pill)", backgroundColor: "var(--canvas)", border: "1px solid var(--ink)" }}>
                    {getStatusIcon(journal.status)}
                    <span>{getStatusText(journal.status)}</span>
                  </div>
                </div>
              </div>

              <div className="flex-col gap-xs">
                <h4 style={{ margin: 0 }}>Aktivitas:</h4>
                <p style={{ margin: 0, color: "var(--ink-secondary)", lineHeight: 1.6 }}>{journal.activity}</p>
              </div>

              <div className="flex-col gap-xs">
                <h4 style={{ margin: 0 }}>Refleksi:</h4>
                <p style={{ margin: 0, color: "var(--ink-secondary)", lineHeight: 1.6 }}>{journal.reflection}</p>
              </div>

              {journal.feedback && (
                <div className="mt-xs color-block bg-pink" style={{ padding: "12px", borderRadius: "var(--radius-md)", border: "2px solid var(--ink)" }}>
                  <div className="caption" style={{ fontWeight: 800, marginBottom: "4px", color: "var(--ink)" }}>Feedback Guru:</div>
                  <div style={{ fontSize: "14px", color: "var(--ink)" }}>{journal.feedback}</div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentJournal;

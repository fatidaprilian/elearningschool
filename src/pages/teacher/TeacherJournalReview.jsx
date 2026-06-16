import { useState } from "react";
import { useAppStore } from "../../hooks/useAppStore";
import { CheckCircle, Clock, XCircle, FileText, Check, X } from "lucide-react";

const TeacherJournalReview = () => {
  const { data, updateJournalStatus } = useAppStore();
  const journals = data.journals || [];
  
  const [activeTab, setActiveTab] = useState("menunggu");
  const [feedbackText, setFeedbackText] = useState("");
  const [editingId, setEditingId] = useState(null);

  const getStudentName = (id) => {
    const student = data.users.find(u => u.id === id);
    return student ? student.name : "Unknown Student";
  };

  const filteredJournals = journals.filter(j => 
    activeTab === "semua" ? true : j.status === activeTab
  );

  const handleApprove = (journalId) => {
    updateJournalStatus(journalId, "dinilai", feedbackText || "Disetujui. Pekerjaan bagus!");
    setEditingId(null);
    setFeedbackText("");
  };

  const handleReject = (journalId) => {
    if (!feedbackText) {
      alert("Harap berikan feedback (alasan mengapa perlu direvisi).");
      return;
    }
    updateJournalStatus(journalId, "revisi", feedbackText);
    setEditingId(null);
    setFeedbackText("");
  };

  return (
    <div className="flex-col gap-xl">
      <div className="flex justify-between items-center color-block bg-pink" style={{ flexWrap: "wrap", gap: "var(--space-sm)", padding: "var(--space-xl)", border: "2px solid var(--ink)", boxShadow: "var(--shadow-crisp)", borderRadius: "var(--radius-lg)" }}>
        <div>
          <h2 style={{ margin: 0, color: "var(--ink)" }}>Review Jurnal Praktik</h2>
          <p style={{ margin: "var(--space-xs) 0 0 0", color: "var(--ink)", fontSize: "16px" }}>Kelola dan berikan umpan balik pada jurnal kegiatan siswa.</p>
        </div>
      </div>

      <div className="flex gap-sm" style={{ borderBottom: "1px solid var(--hairline)" }}>
        {["menunggu", "dinilai", "revisi", "semua"].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              background: "none",
              border: "none",
              padding: "var(--space-sm) var(--space-md)",
              fontSize: "14px",
              fontWeight: 600,
              color: activeTab === tab ? "var(--primary)" : "var(--ink-secondary)",
              borderBottom: activeTab === tab ? "2px solid var(--primary)" : "2px solid transparent",
              cursor: "pointer",
              textTransform: "capitalize"
            }}
          >
            {tab === "dinilai" ? "Disetujui" : tab === "revisi" ? "Perlu Revisi" : tab}
          </button>
        ))}
      </div>

      <div className="flex-col gap-md">
        {filteredJournals.length === 0 ? (
          <div className="tool-panel flex-col items-center justify-center gap-md" style={{ padding: "var(--space-xxl)", textAlign: "center" }}>
            <div className="btn-icon" style={{ backgroundColor: "var(--surface-soft)", width: "64px", height: "64px" }}>
              <FileText size={32} color="var(--ink-muted)" />
            </div>
            <div className="flex-col gap-xs">
              <h3 style={{ margin: 0 }}>Tidak Ada Jurnal</h3>
              <p style={{ margin: 0, color: "var(--ink-secondary)" }}>Belum ada entri jurnal dalam kategori ini.</p>
            </div>
          </div>
        ) : (
          filteredJournals.map(journal => (
            <div key={journal.id} className="card-interactive flex-col gap-md" style={{ padding: "var(--space-lg)", borderLeft: journal.status === "menunggu" ? "6px solid var(--semantic-warning)" : "2px solid var(--ink)" }}>
              <div className="flex justify-between items-start" style={{ flexWrap: "wrap", gap: "var(--space-sm)" }}>
                <div className="flex-col gap-xs">
                  <div className="flex items-center gap-sm">
                    <h3 style={{ margin: 0 }}>{getStudentName(journal.studentId)}</h3>
                    <span className="caption" style={{ backgroundColor: "var(--surface-soft)", padding: "2px 8px", borderRadius: "var(--radius-pill)" }}>
                      {journal.date}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-xs caption" style={{ fontWeight: 600, backgroundColor: journal.status === "dinilai" ? "var(--block-mint)" : journal.status === "revisi" ? "rgba(225, 29, 72, 0.1)" : "var(--surface-soft)", padding: "4px 12px", borderRadius: "var(--radius-pill)", color: journal.status === "revisi" ? "var(--semantic-error)" : "inherit" }}>
                  {journal.status === "dinilai" ? <CheckCircle size={14} color="var(--semantic-success)" /> : journal.status === "revisi" ? <XCircle size={14} /> : <Clock size={14} />}
                  <span>{journal.status === "dinilai" ? "Disetujui" : journal.status === "revisi" ? "Revisi" : "Menunggu"}</span>
                </div>
              </div>

              <div className="flex-col gap-xs p-md" style={{ backgroundColor: "var(--surface)", borderRadius: "var(--radius-md)", border: "2px solid var(--ink)" }}>
                <div>
                  <span className="caption" style={{ fontWeight: 800, color: "var(--ink)" }}>AKTIVITAS:</span>
                  <p style={{ margin: "4px 0 0 0", color: "var(--ink)", fontWeight: 500 }}>{journal.activity}</p>
                </div>
                <div className="mt-xs pt-xs" style={{ borderTop: "2px dashed var(--ink)" }}>
                  <span className="caption" style={{ fontWeight: 800, color: "var(--ink)" }}>REFLEKSI:</span>
                  <p style={{ margin: "4px 0 0 0", color: "var(--ink)", fontWeight: 500 }}>{journal.reflection}</p>
                </div>
              </div>

              {editingId === journal.id ? (
                <div className="flex-col gap-sm p-sm" style={{ backgroundColor: "var(--surface-soft)", borderRadius: "var(--radius-md)", border: "2px solid var(--ink)" }}>
                  <textarea 
                    className="input-field" 
                    rows="2" 
                    placeholder="Berikan umpan balik atau instruksi perbaikan..."
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                  />
                  <div className="flex gap-sm justify-end">
                    <button className="btn-secondary" onClick={() => setEditingId(null)}>Batal</button>
                    <button className="btn-secondary" style={{ color: "var(--semantic-error)", border: "2px solid var(--ink)", fontWeight: 700 }} onClick={() => handleReject(journal.id)}>
                      <X size={16} /> Minta Revisi
                    </button>
                    <button className="btn-primary" style={{ backgroundColor: "var(--block-mint)", color: "var(--ink)", border: "2px solid var(--ink)" }} onClick={() => handleApprove(journal.id)}>
                      <Check size={16} /> Setujui
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-center mt-xs">
                  <div style={{ flex: 1 }}>
                    {journal.feedback && (
                      <div className="flex gap-sm">
                        <span className="caption" style={{ fontWeight: 700 }}>Feedback Anda:</span>
                        <span style={{ fontSize: "14px", color: "var(--ink-secondary)" }}>{journal.feedback}</span>
                      </div>
                    )}
                  </div>
                  
                  <button className="btn-secondary" style={{ padding: "6px 12px", fontSize: "13px" }} onClick={() => {
                    setEditingId(journal.id);
                    setFeedbackText(journal.feedback || "");
                  }}>
                    {journal.status === "menunggu" ? "Review & Nilai" : "Ubah Review"}
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TeacherJournalReview;

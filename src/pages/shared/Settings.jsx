import { useAppStore } from "../../hooks/useAppStore";
import { Monitor, Bell, Database } from "lucide-react";

const Settings = () => {
  const { resetDb } = useAppStore();

  const handleReset = () => {
    if (window.confirm("Apakah Anda yakin ingin mereset seluruh database aplikasi? Tindakan ini tidak dapat dibatalkan.")) {
      resetDb();
      alert("Database berhasil direset ke pengaturan awal.");
    }
  };

  return (
    <div className="flex-col gap-xl" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div className="flex items-center justify-between color-block bg-pink" style={{ padding: "var(--space-xl)" }}>
        <div>
          <h2 style={{ margin: 0 }}>Pengaturan Aplikasi</h2>
          <p style={{ marginTop: "var(--space-xs)", fontSize: "20px" }}>Kelola preferensi antarmuka dan notifikasi.</p>
        </div>
      </div>

      <div className="tool-panel flex-col gap-lg">
        <h3 className="flex items-center gap-xs" style={{ margin: 0 }}><Monitor size={20} /> Tampilan & Aksesibilitas</h3>
        
        <div className="flex items-center justify-between" style={{ paddingBottom: "var(--space-md)", borderBottom: "1px solid var(--hairline)" }}>
          <div>
            <h4 style={{ margin: 0 }}>Tema Gelap</h4>
            <span className="caption" style={{ color: "gray", textTransform: "none" }}>Gunakan skema warna gelap untuk layar.</span>
          </div>
          <input type="checkbox" style={{ width: "24px", height: "24px", accentColor: "var(--primary)" }} />
        </div>

        <div className="flex items-center justify-between" style={{ paddingBottom: "var(--space-md)", borderBottom: "1px solid var(--hairline)" }}>
          <div>
            <h4 style={{ margin: 0 }}>Kurangi Animasi</h4>
            <span className="caption" style={{ color: "gray", textTransform: "none" }}>Matikan transisi antarmuka untuk kinerja yang lebih cepat.</span>
          </div>
          <input type="checkbox" style={{ width: "24px", height: "24px", accentColor: "var(--primary)" }} />
        </div>

        <h3 className="flex items-center gap-xs" style={{ margin: "var(--space-sm) 0 0 0" }}><Bell size={20} /> Notifikasi</h3>
        
        <div className="flex items-center justify-between" style={{ paddingBottom: "var(--space-md)", borderBottom: "1px solid var(--hairline)" }}>
          <div>
            <h4 style={{ margin: 0 }}>Pemberitahuan Email</h4>
            <span className="caption" style={{ color: "gray", textTransform: "none" }}>Terima ringkasan tugas dan diskusi via email.</span>
          </div>
          <input type="checkbox" defaultChecked style={{ width: "24px", height: "24px", accentColor: "var(--primary)" }} />
        </div>

        <h3 className="flex items-center gap-xs" style={{ margin: "var(--space-sm) 0 0 0", color: "var(--accent-magenta)" }}><Database size={20} /> Zona Berbahaya</h3>
        
        <div className="flex items-center justify-between">
          <div>
            <h4 style={{ margin: 0 }}>Reset Basis Data</h4>
            <span className="caption" style={{ color: "gray", textTransform: "none" }}>Hapus semua materi, diskusi, dan tugas yang ditambahkan.</span>
          </div>
          <button className="btn-secondary" style={{ color: "var(--accent-magenta)", borderColor: "transparent" }} onClick={handleReset}>
            Reset Data Simulasi
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

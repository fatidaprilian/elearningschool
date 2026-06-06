import { Download, TrendingUp, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ReportsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-col gap-lg">
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>

      <div className="flex justify-between items-center">
        <div>
          <h1 style={{ margin: 0 }}>Laporan Sistem</h1>
          <p style={{ color: "var(--ink-muted)", marginTop: "var(--space-xs)" }}>Analisis penggunaan dan performa platform.</p>
        </div>
        <button className="btn-primary flex items-center gap-xs"><Download size={18} /> Ekspor Laporan Lengkap</button>
      </div>

      <div className="flex gap-lg" style={{ flexWrap: "wrap" }}>
        <div className="card flex-col gap-md" style={{ flex: 2, minWidth: "300px" }}>
          <h3 className="flex items-center gap-sm" style={{ margin: 0 }}><TrendingUp size={20} color="var(--primary)" /> Usage Trends (Mock Data)</h3>
          
          <div style={{ height: "250px", display: "flex", alignItems: "flex-end", gap: "var(--space-md)", padding: "var(--space-lg) 0", borderBottom: "1px solid var(--hairline)" }}>
            {/* Mock Bar Chart */}
            {[40, 65, 45, 80, 55, 90, 75].map((val, idx) => (
              <div key={idx} className="flex-col items-center gap-xs" style={{ flex: 1, height: "100%", justifyContent: "flex-end" }}>
                <div style={{ width: "100%", height: `${val}%`, backgroundColor: "var(--primary)", borderRadius: "var(--radius-xs)" }}></div>
                <span style={{ fontSize: "12px", color: "var(--ink-faint)" }}>Mon {idx + 1}</span>
              </div>
            ))}
          </div>
          
          <p style={{ color: "var(--ink-muted)", fontSize: "14px", margin: 0 }}>Platform engagement has increased by 15% this week.</p>
        </div>

        <div className="flex-col gap-sm" style={{ flex: 1, minWidth: "250px" }}>
          <h3 style={{ margin: 0 }}>Utilitas Penyimpanan</h3>
          <div className="card flex-col gap-md">
            <div className="flex justify-between items-end">
              <h2 style={{ margin: 0, color: "var(--primary)" }}>450 GB</h2>
              <span style={{ color: "var(--ink-muted)", fontSize: "14px" }}>/ 1 TB Total</span>
            </div>
            <div style={{ width: "100%", height: "8px", backgroundColor: "var(--hairline)", borderRadius: "var(--radius-full)" }}>
              <div style={{ width: "45%", height: "100%", backgroundColor: "var(--primary)", borderRadius: "var(--radius-full)" }}></div>
            </div>
            
            <ul style={{ padding: 0, listStyle: "none", margin: 0, fontSize: "14px", color: "var(--ink-secondary)", display: "flex", flexDirection: "column", gap: "8px" }}>
              <li className="flex justify-between"><span>Materi Pembelajaran (PDF)</span> <span>300 GB</span></li>
              <li className="flex justify-between"><span>Tugas Pengumpulan Siswa</span> <span>100 GB</span></li>
              <li className="flex justify-between"><span>Log Database & Sistem</span> <span>50 GB</span></li>
            </ul>
          </div>

          <h3 style={{ margin: "var(--space-md) 0 0 0" }}>Absensi Harian Sekolah</h3>
          <div className="card flex-col gap-md" style={{ backgroundColor: "var(--block-mint)" }}>
            <div className="flex justify-between items-end">
              <h2 style={{ margin: 0, color: "var(--ink)" }}>96.4%</h2>
              <span style={{ color: "var(--ink-muted)", fontSize: "14px" }}>Rata-rata Hari Ini</span>
            </div>
            <div style={{ width: "100%", height: "8px", backgroundColor: "rgba(0,0,0,0.1)", borderRadius: "var(--radius-full)" }}>
              <div style={{ width: "96.4%", height: "100%", backgroundColor: "var(--ink)", borderRadius: "var(--radius-full)" }}></div>
            </div>
            <ul style={{ padding: 0, listStyle: "none", margin: 0, fontSize: "14px", color: "var(--ink-secondary)", display: "flex", flexDirection: "column", gap: "8px" }}>
              <li className="flex justify-between"><span>Hadir</span> <span style={{ fontWeight: 600 }}>1,283 Siswa</span></li>
              <li className="flex justify-between"><span>Izin & Sakit</span> <span style={{ fontWeight: 600 }}>43 Siswa</span></li>
              <li className="flex justify-between"><span>Alfa / Tanpa Keterangan</span> <span style={{ fontWeight: 600 }}>5 Siswa</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;

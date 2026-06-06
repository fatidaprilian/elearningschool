import { useAppStore } from "../../hooks/useAppStore";
import { Users, Server, ShieldCheck, Activity } from "lucide-react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const { data } = useAppStore();
  
  const totalUsers = data.users.length;
  const totalCourses = data.courses.length;
  const activeSessions = Math.floor(Math.random() * 20) + 5; // Simulate active sessions

  return (
    <div className="flex-col gap-xl">
      <div className="flex justify-between items-center color-block bg-navy" style={{ padding: "var(--space-xl)" }}>
        <div>
          <h2 style={{ margin: 0 }}>Pusat Kontrol Admin</h2>
          <p style={{ marginTop: "var(--space-xs)", fontSize: "20px" }}>Kelola pengguna, sistem, dan pantau aktivitas platform.</p>
        </div>
        <button className="btn-inverse flex items-center gap-xs"><Activity size={20} /> Unduh Laporan Sistem</button>
      </div>

      <div className="flex gap-lg" style={{ flexWrap: "wrap" }}>
        <div className="tool-panel flex items-center justify-between" style={{ flex: 1, minWidth: "200px" }}>
          <div className="flex-col">
            <span className="eyebrow" style={{ color: "gray" }}>Total Pengguna</span>
            <h1 style={{ margin: 0, fontSize: "48px" }}>{totalUsers}</h1>
          </div>
          <Users color="var(--primary)" size={48} opacity={0.2} />
        </div>

        <div className="tool-panel flex items-center justify-between" style={{ flex: 1, minWidth: "200px" }}>
          <div className="flex-col">
            <span className="eyebrow" style={{ color: "gray" }}>Total Kelas</span>
            <h1 style={{ margin: 0, fontSize: "48px" }}>{totalCourses}</h1>
          </div>
          <Server color="var(--primary)" size={48} opacity={0.2} />
        </div>

        <div className="tool-panel flex items-center justify-between" style={{ flex: 1, minWidth: "200px", backgroundColor: "var(--block-cream)" }}>
          <div className="flex-col">
            <span className="eyebrow" style={{ color: "gray" }}>Sesi Aktif</span>
            <h1 style={{ margin: 0, fontSize: "48px" }}>{activeSessions}</h1>
          </div>
          <ShieldCheck color="var(--primary)" size={48} opacity={0.2} />
        </div>
      </div>

      <div className="flex gap-xl" style={{ flexWrap: "wrap", alignItems: "flex-start" }}>
        
        {/* User Quick View */}
        <div className="flex-col gap-sm" style={{ flex: 2, minWidth: "400px" }}>
          <div className="flex justify-between items-center">
            <h3 style={{ margin: 0 }}>Pengguna Terbaru</h3>
            <Link to="/users"><button className="btn-tertiary-text">Lihat Semua &rarr;</button></Link>
          </div>
          <div className="tool-panel" style={{ padding: 0, overflow: "hidden" }}>
            <table>
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Peran</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {data.users.slice(0, 4).map(u => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 500 }}>{u.name}</td>
                    <td>
                      <span className="caption" style={{ backgroundColor: u.role === "admin" ? "var(--block-pink)" : u.role === "teacher" ? "var(--block-mint)" : "var(--canvas)", border: "1px solid var(--hairline)", padding: "4px 8px", borderRadius: "var(--radius-pill)" }}>
                        {u.role}
                      </span>
                    </td>
                    <td style={{ color: "gray" }}>{u.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Logs */}
        <div className="flex-col gap-sm" style={{ flex: 1, minWidth: "300px" }}>
          <h3 style={{ margin: 0 }}>Log Aktivitas</h3>
          <div className="tool-panel-soft flex-col gap-md">
            {[
              { id: 1, text: "Budi Santoso login", time: "5 menit lalu" },
              { id: 2, text: "Pak Anton membuat tugas baru", time: "12 menit lalu" },
              { id: 3, text: "Sistem mencadangkan database", time: "1 jam lalu" },
              { id: 4, text: "Admin menambahkan pengguna", time: "3 jam lalu" }
            ].map(log => (
              <div key={log.id} style={{ borderBottom: "1px solid var(--hairline-soft)", paddingBottom: "12px" }}>
                <div style={{ fontWeight: 500, fontSize: "16px" }}>{log.text}</div>
                <div className="caption" style={{ color: "gray", marginTop: "4px", textTransform: "none" }}>{log.time}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;

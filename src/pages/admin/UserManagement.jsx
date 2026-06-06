import { useState } from "react";
import { useAppStore } from "../../hooks/useAppStore";
import { Search, UserPlus, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const UserManagement = () => {
  const { data } = useAppStore();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = data.users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="flex-col gap-xl">
      <button className="btn-secondary" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>

      <div className="flex justify-between items-center">
        <div>
          <h1 style={{ margin: 0 }}>Manajemen Pengguna</h1>
          <p style={{ color: "gray", marginTop: "var(--space-xs)", fontSize: "20px" }}>Tambah, edit, atau hapus akses pengguna sistem.</p>
        </div>
        <button className="btn-primary flex items-center gap-xs"><UserPlus size={20} /> Tambah Pengguna</button>
      </div>

      <div className="flex gap-md items-center">
        <div className="flex items-center gap-xs" style={{ flex: 1, maxWidth: "400px", padding: "var(--space-xs) var(--space-md)", backgroundColor: "var(--surface-soft)", border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)" }}>
          <Search size={20} color="gray" />
          <input type="text" placeholder="Cari nama atau email..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ border: "none", outline: "none", width: "100%", backgroundColor: "transparent", fontSize: "18px" }} />
        </div>
      </div>

      <div className="tool-panel" style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama Lengkap</th>
              <th>Email</th>
              <th>Peran</th>
              <th style={{ textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(u => (
              <tr key={u.id}>
                <td className="caption" style={{ color: "gray" }}>{u.id}</td>
                <td style={{ fontWeight: 500 }}>{u.name}</td>
                <td style={{ color: "gray" }}>{u.email}</td>
                <td>
                  <span className="caption" style={{ backgroundColor: u.role === "admin" ? "var(--block-pink)" : u.role === "teacher" ? "var(--block-mint)" : "var(--canvas)", border: "1px solid var(--hairline)", padding: "4px 8px", borderRadius: "var(--radius-pill)" }}>
                    {u.role}
                  </span>
                </td>
                <td style={{ textAlign: "right" }}>
                  <button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }}>Edit</button>
                  <button className="btn-secondary" style={{ color: "var(--accent-magenta)", borderColor: "transparent", padding: "4px 12px", fontSize: "14px", marginLeft: "4px" }}>Hapus</button>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: "center", color: "gray", padding: "var(--space-xl)" }}>Tidak ada pengguna ditemukan.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;

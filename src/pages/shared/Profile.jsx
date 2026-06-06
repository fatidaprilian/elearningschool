import { User, Mail, Lock } from "lucide-react";

const Profile = () => {
  const role = localStorage.getItem("role") || "student";

  return (
    <div className="flex-col gap-xl" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div className="flex items-center justify-between color-block bg-lime" style={{ padding: "var(--space-xl)" }}>
        <div className="flex items-center gap-lg">
          <div className="btn-icon" style={{ width: "80px", height: "80px", backgroundColor: "var(--canvas)" }}>
            <User size={40} color="var(--primary)" />
          </div>
          <div>
            <h2 style={{ margin: 0 }}>Profil Pengguna</h2>
            <p style={{ marginTop: "var(--space-xs)", fontSize: "20px" }}>Kelola informasi identitas Anda.</p>
          </div>
        </div>
      </div>

      <div className="tool-panel flex-col gap-lg">
        <h3 style={{ margin: 0 }}>Informasi Pribadi</h3>
        
        <div className="flex gap-lg" style={{ flexWrap: "wrap" }}>
          <div className="flex-col gap-xs" style={{ flex: 1 }}>
            <label style={{ fontSize: "16px", fontWeight: 500 }}>Nama Lengkap</label>
            <input type="text" className="text-input" defaultValue={role === "student" ? "Budi Santoso" : "Pak Anton"} />
          </div>
          <div className="flex-col gap-xs" style={{ flex: 1 }}>
            <label style={{ fontSize: "16px", fontWeight: 500 }}>Peran / Jabatan</label>
            <input type="text" className="text-input" value={role.toUpperCase()} readOnly style={{ backgroundColor: "var(--surface-soft)" }} />
          </div>
        </div>

        <div className="flex-col gap-xs">
          <label className="flex items-center gap-xs" style={{ fontSize: "16px", fontWeight: 500 }}><Mail size={16} /> Alamat Email</label>
          <input type="email" className="text-input" defaultValue={`${role}@smk.edu`} />
        </div>

        <h3 style={{ margin: "var(--space-md) 0 0 0" }}>Keamanan</h3>
        
        <div className="flex-col gap-xs">
          <label className="flex items-center gap-xs" style={{ fontSize: "16px", fontWeight: 500 }}><Lock size={16} /> Kata Sandi Baru</label>
          <input type="password" placeholder="Kosongkan jika tidak ingin mengubah" className="text-input" />
        </div>

        <button className="btn-primary mt-sm" style={{ alignSelf: "flex-start" }}>Simpan Perubahan</button>
      </div>
    </div>
  );
};

export default Profile;

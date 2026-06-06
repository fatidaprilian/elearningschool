import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, User, Shield, GraduationCap, Lock, Mail } from "lucide-react";
import { useAppStore } from "../hooks/useAppStore";

const LandingPage = () => {
  const navigate = useNavigate();
  const { data } = useAppStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const user = data.users.find(u => u.email === email && (u.password || "password") === password);
    if (user) {
      localStorage.setItem("role", user.role);
      navigate(`/${user.role}-dashboard`);
    } else {
      setError("Email atau kata sandi salah. (Coba: budi@smk.edu / password)");
    }
  };

  return (
    <div className="flex-col" style={{ minHeight: "100vh", backgroundColor: "var(--canvas)" }}>
      <nav className="flex items-center justify-between" style={{ padding: "var(--space-md) var(--space-xl)", borderBottom: "1px solid var(--hairline)" }}>
        <div className="flex items-center gap-sm">
          <BookOpen color="var(--primary)" size={28} />
          <h3 style={{ margin: 0, fontWeight: 700 }}>SINAU</h3>
        </div>
        <div className="flex gap-md">
          <button className="btn-secondary">Hubungi Admin</button>
        </div>
      </nav>

      <main className="flex-col items-center" style={{ padding: "var(--space-xxl) var(--space-xl)", textAlign: "center" }}>
        <h1 style={{ maxWidth: "800px", margin: "0 auto" }}>Platform Pembelajaran Interaktif.</h1>
        <p style={{ fontSize: "20px", color: "gray", maxWidth: "600px", marginTop: "var(--space-md)", marginBottom: "var(--space-xl)" }}>
          Ruang belajar terintegrasi untuk siswa, guru, dan admin SMK. Kelola materi, kumpulkan tugas, dan pantau perkembangan belajar dalam satu aplikasi.
        </p>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="tool-panel flex-col gap-md" style={{ width: "100%", maxWidth: "400px", textAlign: "left", boxShadow: "var(--shadow-soft)" }}>
          <h3 style={{ margin: 0, textAlign: "center" }}>Masuk ke Sistem</h3>
          
          {error && <div className="caption" style={{ color: "var(--accent-magenta)", textAlign: "center", textTransform: "none" }}>{error}</div>}

          <div className="flex-col gap-xxs">
            <label className="caption" style={{ color: "gray" }}>Email Sekolah</label>
            <div className="flex items-center gap-sm" style={{ border: "1px solid var(--hairline)", padding: "0 var(--space-sm)", borderRadius: "var(--radius-md)" }}>
              <Mail size={18} color="gray" />
              <input type="email" required placeholder="budi@smk.edu" value={email} onChange={e => setEmail(e.target.value)} style={{ border: "none", outline: "none", width: "100%", padding: "12px 0", fontSize: "16px" }} />
            </div>
          </div>

          <div className="flex-col gap-xxs">
            <label className="caption" style={{ color: "gray" }}>Kata Sandi</label>
            <div className="flex items-center gap-sm" style={{ border: "1px solid var(--hairline)", padding: "0 var(--space-sm)", borderRadius: "var(--radius-md)" }}>
              <Lock size={18} color="gray" />
              <input type="password" required placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} style={{ border: "none", outline: "none", width: "100%", padding: "12px 0", fontSize: "16px" }} />
            </div>
          </div>

          <button type="submit" className="btn-primary mt-sm" style={{ width: "100%" }}>Masuk</button>

          <div className="caption mt-sm" style={{ textAlign: "center", color: "gray", textTransform: "none" }}>
            Demo: budi@smk.edu, anton@smk.edu, admin@smk.edu (kata sandi: password)
          </div>
        </form>
      </main>

      <section className="color-block bg-lime flex-col items-center mt-xl" style={{ margin: "var(--space-xxl) auto", maxWidth: "1280px", textAlign: "center" }}>
        <h2>Satu sistem untuk seluruh aktivitas akademik.</h2>
        <div className="flex gap-xl mt-lg" style={{ flexWrap: "wrap", justifyContent: "center" }}>
          <div className="flex-col items-center">
            <h1 style={{ margin: 0 }}>1,331</h1>
            <span className="eyebrow">Siswa Aktif</span>
          </div>
          <div className="flex-col items-center">
            <h1 style={{ margin: 0 }}>36</h1>
            <span className="eyebrow">Ruang Kelas</span>
          </div>
          <div className="flex-col items-center">
            <h1 style={{ margin: 0 }}>120</h1>
            <span className="eyebrow">Pengajar</span>
          </div>
        </div>
      </section>

      <footer className="bg-navy" style={{ padding: "var(--space-section) var(--space-xl)", marginTop: "auto" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", justifyContent: "space-between" }}>
          <h2>SINAU</h2>
          <div className="flex gap-xl">
            <div className="flex-col gap-sm">
              <span className="caption" style={{ color: "gray" }}>Produk</span>
              <a href="#" style={{ color: "var(--inverse-ink)" }}>Fitur</a>
              <a href="#" style={{ color: "var(--inverse-ink)" }}>Keamanan</a>
            </div>
            <div className="flex-col gap-sm">
              <span className="caption" style={{ color: "gray" }}>Bantuan</span>
              <a href="#" style={{ color: "var(--inverse-ink)" }}>Panduan Pengguna</a>
              <a href="#" style={{ color: "var(--inverse-ink)" }}>Kontak Admin</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

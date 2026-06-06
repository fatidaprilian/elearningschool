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
  const [modalType, setModalType] = useState(null);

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

  const getModalTitle = () => {
    switch (modalType) {
      case "fitur": return "Fitur Utama SINAU";
      case "keamanan": return "Keamanan & Kebijakan Data";
      case "panduan": return "Panduan Pengguna Sistem";
      case "kontak": return "Kontak Hubung Admin";
      default: return "";
    }
  };

  const renderModalContent = () => {
    switch (modalType) {
      case "fitur":
        return (
          <div className="flex-col gap-md">
            <div>
              <strong style={{ display: "block", fontSize: "16px", marginBottom: "4px" }}>Otentikasi Multi-Aktor</strong>
              <span style={{ color: "gray" }}>Sistem masuk dengan tingkat otoritas terpisah untuk Siswa, Guru, dan Admin. Mencegah tumpang tindih hak akses halaman.</span>
            </div>
            <div>
              <strong style={{ display: "block", fontSize: "16px", marginBottom: "4px" }}>Absensi Kelas Digital</strong>
              <span style={{ color: "gray" }}>Siswa mencatat status kehadiran secara mandiri per hari. Guru mengawasi dan menyetujui, dan Admin memantau rekap statistik sekolah.</span>
            </div>
            <div>
              <strong style={{ display: "block", fontSize: "16px", marginBottom: "4px" }}>Manajemen Materi & Tugas</strong>
              <span style={{ color: "gray" }}>Guru dapat mengunggah file pembelajaran. Siswa dapat mensimulasikan pengunggahan dokumen tugas (.zip, .pdf) untuk langsung diperiksa guru.</span>
            </div>
            <div>
              <strong style={{ display: "block", fontSize: "16px", marginBottom: "4px" }}>Buku Nilai Otomatis</strong>
              <span style={{ color: "gray" }}>Sistem otomatis menghitung nilai akhir dengan bobot transparan: Rata-rata Tugas (60%) dan Rata-rata Kuis (40%).</span>
            </div>
          </div>
        );
      case "keamanan":
        return (
          <div className="flex-col gap-md">
            <p style={{ margin: 0 }}>Keamanan data pada prototipe SINAU dirancang mengikuti prinsip privasi data lokal:</p>
            <ul style={{ paddingLeft: "var(--space-md)", margin: 0, display: "flex", flexDirection: "column", gap: "8px", color: "var(--ink-secondary)" }}>
              <li><strong>Penyimpanan Klien Saja:</strong> Seluruh data disimpan langsung di peramban Anda menggunakan `localStorage`. Tidak ada data pribadi yang dikirim ke server eksternal.</li>
              <li><strong>Isolasi Hak Akses:</strong> Rute antar dasbor dilindungi berdasarkan status login aktif. Siswa dibatasi agar tidak bisa membuka dasbor kelola pengajar/admin.</li>
              <li><strong>Cadangan Database Klien:</strong> Anda dapat mencadangkan atau mereset basis data simulasi kapan saja melalui menu Pengaturan Dasbor secara instan.</li>
            </ul>
          </div>
        );
      case "panduan":
        return (
          <div className="flex-col gap-md">
            <div style={{ paddingBottom: "12px", borderBottom: "1px solid var(--hairline)" }}>
              <h4 style={{ margin: "0 0 6px 0", color: "var(--primary)" }}>1. Simulasi Login</h4>
              <p style={{ margin: 0, color: "gray", fontSize: "14px" }}>Gunakan kredensial demo di bawah formulir login. Anda bisa masuk sebagai Siswa (Budi), Guru (Pak Anton), atau Admin dengan kata sandi <strong>password</strong>.</p>
            </div>
            <div style={{ paddingBottom: "12px", borderBottom: "1px solid var(--hairline)" }}>
              <h4 style={{ margin: "0 0 6px 0", color: "var(--primary)" }}>2. Absensi Harian</h4>
              <p style={{ margin: 0, color: "gray", fontSize: "14px" }}>Masuk sebagai Siswa, pilih kelas, lalu klik salah satu tombol absensi harian. Kemudian beralihlah ke akun Guru untuk memantau atau mengedit status kehadiran kelas tersebut di dasbor absensi guru!</p>
            </div>
            <div style={{ paddingBottom: "12px", borderBottom: "1px solid var(--hairline)" }}>
              <h4 style={{ margin: "0 0 6px 0", color: "var(--primary)" }}>3. Tugas & Kuis</h4>
              <p style={{ margin: 0, color: "gray", fontSize: "14px" }}>Siswa dapat membuka tugas, mengunggah berkas simulasi, atau menjawab kuis interaktif dengan timer. Guru kemudian dapat memeriksa tugas tersebut, memberikan nilai angka, dan mengekspor buku nilai siswa dalam format CSV.</p>
            </div>
          </div>
        );
      case "kontak":
        return (
          <div className="flex-col gap-sm">
            <p style={{ margin: 0 }}>Jika Anda mengalami kesulitan teknis selama simulasi aplikasi SINAU, silakan hubungi tim administrator:</p>
            <table style={{ borderCollapse: "collapse", width: "100%", marginTop: "12px" }}>
              <tbody>
                <tr>
                  <td style={{ padding: "8px", fontWeight: 600, borderBottom: "1px solid var(--hairline)", width: "120px" }}>Layanan IT</td>
                  <td style={{ padding: "8px", borderBottom: "1px solid var(--hairline)", color: "var(--primary)" }}>support@smkn1depok.sch.id</td>
                </tr>
                <tr>
                  <td style={{ padding: "8px", fontWeight: 600, borderBottom: "1px solid var(--hairline)" }}>Hubungi Admin</td>
                  <td style={{ padding: "8px", borderBottom: "1px solid var(--hairline)" }}>admin@smk.edu</td>
                </tr>
                <tr>
                  <td style={{ padding: "8px", fontWeight: 600, borderBottom: "1px solid var(--hairline)" }}>Alamat Sekolah</td>
                  <td style={{ padding: "8px", borderBottom: "1px solid var(--hairline)", color: "gray", fontSize: "14px" }}>Gang Bhakti Suci No. 100, Cimpaeun, Tapos, Kota Depok, Jawa Barat 16459</td>
                </tr>
              </tbody>
            </table>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="flex-col" style={{ minHeight: "100vh", backgroundColor: "var(--canvas)" }}>
      <nav className="flex items-center justify-between" style={{ padding: "var(--space-md)", borderBottom: "1px solid var(--hairline)" }}>
        <div className="flex items-center gap-sm">
          <BookOpen color="var(--primary)" size={28} />
          <h3 style={{ margin: 0, fontWeight: 700 }}>SINAU</h3>
        </div>
        <div className="flex gap-md">
          <button className="btn-secondary" onClick={() => setModalType("kontak")}>Hubungi Admin</button>
        </div>
      </nav>

      <main className="flex-col items-center" style={{ padding: "var(--space-xxl) var(--space-md)", textAlign: "center" }}>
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

      {/* Re-designed Footer */}
      <footer className="bg-navy" style={{ padding: "var(--space-lg) var(--space-md)", marginTop: "auto", borderTop: "2px solid var(--ink)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "var(--space-lg)" }}>
            <div className="flex-col gap-xs" style={{ maxWidth: "400px" }}>
              <h3 style={{ margin: 0, color: "var(--inverse-ink)" }}>SINAU</h3>
              <p style={{ color: "gray", fontSize: "14px", margin: 0, lineHeight: "1.6" }}>
                Platform e-Learning Terpadu SMK Negeri 1 Kota Depok. Dikembangkan untuk memenuhi kebutuhan KBM digital yang cepat, responsif, dan terorganisir bagi civitas akademika sekolah.
              </p>
            </div>
            <div className="flex gap-xl" style={{ flexWrap: "wrap" }}>
              <div className="flex-col gap-sm">
                <span className="caption" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 700 }}>PRODUK</span>
                <button type="button" className="btn-secondary" style={{ border: "none", color: "var(--inverse-ink)", backgroundColor: "transparent", padding: 0, fontSize: "15px", cursor: "pointer", textAlign: "left", display: "block" }} onClick={() => setModalType("fitur")}>Fitur Utama</button>
                <button type="button" className="btn-secondary" style={{ border: "none", color: "var(--inverse-ink)", backgroundColor: "transparent", padding: 0, fontSize: "15px", cursor: "pointer", textAlign: "left", display: "block" }} onClick={() => setModalType("keamanan")}>Keamanan Data</button>
              </div>
              <div className="flex-col gap-sm">
                <span className="caption" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 700 }}>BANTUAN</span>
                <button type="button" className="btn-secondary" style={{ border: "none", color: "var(--inverse-ink)", backgroundColor: "transparent", padding: 0, fontSize: "15px", cursor: "pointer", textAlign: "left", display: "block" }} onClick={() => setModalType("panduan")}>Panduan Pengguna</button>
                <button type="button" className="btn-secondary" style={{ border: "none", color: "var(--inverse-ink)", backgroundColor: "transparent", padding: 0, fontSize: "15px", cursor: "pointer", textAlign: "left", display: "block" }} onClick={() => setModalType("kontak")}>Hubungi Admin</button>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "var(--space-sm)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", fontSize: "12px", color: "gray" }}>
            <span>© 2026 SINAU SMKN 1 Depok. Hak Cipta Dilindungi.</span>
            <span>TOGAF ADM Phase C Application Architecture</span>
          </div>
        </div>
      </footer>

      {/* Interactive Modal System */}
      {modalType && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
          padding: "var(--space-md)"
        }} onClick={() => setModalType(null)}>
          <div className="tool-panel flex-col gap-md" style={{
            maxWidth: "600px",
            width: "100%",
            maxHeight: "85vh",
            overflowY: "auto",
            backgroundColor: "var(--canvas)",
            border: "2px solid var(--ink)",
            boxShadow: "var(--shadow-crisp)",
            cursor: "default"
          }} onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center" style={{ borderBottom: "2px solid var(--hairline)", paddingBottom: "var(--space-sm)" }}>
              <h3 style={{ margin: 0 }}>{getModalTitle()}</h3>
              <button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px", cursor: "pointer" }} onClick={() => setModalType(null)}>Tutup</button>
            </div>
            <div style={{ padding: "var(--space-sm) 0 0 0" }}>
              {renderModalContent()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;

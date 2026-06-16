import { Link, useNavigate, useLocation } from "react-router-dom";
import { BookOpen, Users, LayoutDashboard, FileText, MessageSquare, LogOut, Settings, User, X, GraduationCap, Briefcase } from "lucide-react";
import { useAppStore } from "../hooks/useAppStore";

export const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem("role") || "student";
  
  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate("/");
  };

  // Exact segment matching to avoid false positives (e.g. "course" matching "my-grades")
  const isActive = (key) => {
    const p = location.pathname;
    if (key === "course") return p.startsWith("/courses");
    if (key === "my-grades") return p === "/my-grades";
    if (key === "forum") return p.startsWith("/forum");
    if (key === "settings") return p === "/settings";
    if (key === "users") return p === "/users";
    if (key.endsWith("-dashboard")) return p === `/${key}`;
    return p.includes(key);
  };

  const getLinkStyle = (path) => {
    const active = isActive(path);
    return {
      padding: "12px 16px",
      borderRadius: "var(--radius-pill)",
      backgroundColor: active ? "var(--block-lime)" : "transparent",
      color: active ? "var(--ink)" : "var(--inverse-ink)",
      fontWeight: active ? 600 : 400,
      fontSize: "15px",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-sm)",
      textDecoration: "none",
      transition: "all 0.2s ease",
      boxShadow: active ? "var(--shadow-crisp)" : "none",
      transform: active ? "translateY(-2px)" : "none"
    };
  };

  // Get current user to display XP
  const { data } = useAppStore();
  const currentUser = data.users.find(u => u.role === role); // For prototype, just grabbing the first user of that role (u1)
  
  // Calculate level based on XP (1 level per 100 XP)
  const xp = currentUser?.xp || 0;
  const level = Math.floor(xp / 100) + 1;
  const progressPercent = xp % 100;

  return (
    <aside className={`sidebar-container ${isOpen ? "open" : ""}`}>
      <div className="flex-col gap-xl">
        {/* Brand Block */}
        <div className="flex items-center justify-between" style={{ gap: "var(--space-sm)" }}>
          <div className="flex items-center gap-sm color-block bg-pink" style={{ padding: "16px", borderRadius: "var(--radius-lg)", border: "2px solid var(--ink)", boxShadow: "var(--shadow-crisp)", transform: "translateY(-2px)", flex: 1 }}>
            <BookOpen size={24} color="var(--ink)" />
            <h2 style={{ margin: 0, fontSize: "22px", color: "var(--ink)", letterSpacing: "-0.05em" }}>SINAU</h2>
          </div>
          {/* Close button for mobile screens */}
          <button 
            className="btn-secondary mobile-only-menu-btn" 
            onClick={onClose}
            style={{ 
              padding: "10px", 
              borderRadius: "50%", 
              display: "none" // hidden by default, shown via CSS query in App.jsx
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-col gap-xs">
          <Link to="/" style={getLinkStyle("/")} className="sidebar-hover">
            <LayoutDashboard size={20} /> Dasbor
          </Link>
          
          <Link to="/courses" style={getLinkStyle("course")} className="sidebar-hover">
            <BookOpen size={20} /> Kelas & Materi
          </Link>
          
          {role === "student" && (
            <>
              <Link to="/my-grades" style={getLinkStyle("my-grades")} className="sidebar-hover">
                <GraduationCap size={20} /> Nilai Saya
              </Link>
              <Link to="/journal" style={getLinkStyle("journal")} className="sidebar-hover">
                <FileText size={20} /> Jurnal Praktik
              </Link>
              <Link to="/portfolio" style={getLinkStyle("portfolio")} className="sidebar-hover">
                <Briefcase size={20} /> Portofolio Karya
              </Link>
            </>
          )}

          {role === "teacher" && (
            <Link to="/teacher-dashboard" style={getLinkStyle("teacher-dashboard")} className="sidebar-hover">
              <FileText size={20} /> Kelola Nilai & Jurnal
            </Link>
          )}

          {role === "admin" && (
            <Link to="/users" style={getLinkStyle("users")} className="sidebar-hover">
              <Users size={20} /> Pengguna
            </Link>
          )}
          
          <Link to="/forum" style={getLinkStyle("forum")} className="sidebar-hover">
            <MessageSquare size={20} /> Diskusi
          </Link>
        </nav>
      </div>

      {/* Bottom Area (Settings & Profile) */}
      <div className="flex-col gap-sm">
        <Link to="/settings" style={getLinkStyle("settings")} className="sidebar-hover">
          <Settings size={20} /> Pengaturan
        </Link>

        <div className="flex-col color-block" style={{ backgroundColor: "rgba(255,255,255,0.05)", padding: "12px 16px", borderRadius: "var(--radius-lg)", border: "1px solid rgba(255,255,255,0.1)", marginTop: "var(--space-md)" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-sm">
              <div className="btn-icon" style={{ width: "36px", height: "36px", backgroundColor: "var(--block-mint)", color: "var(--ink)" }}>
                <User size={18} />
              </div>
              <div className="flex-col">
                <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--inverse-ink)" }}>{currentUser?.name || role.toUpperCase()}</span>
                {role === "student" ? (
                  <span style={{ fontSize: "12px", color: "var(--block-lime)", fontWeight: 700 }}>Level {level}</span>
                ) : (
                  <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>Aktif</span>
                )}
              </div>
            </div>
            <button className="btn-icon" onClick={handleLogout} title="Keluar" style={{ width: "36px", height: "36px", backgroundColor: "rgba(225, 29, 72, 0.1)", color: "var(--block-pink)" }}>
              <LogOut size={16} />
            </button>
          </div>
          
          {/* XP Progress Bar for Students */}
          {role === "student" && (
            <div className="mt-sm pt-sm" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              <div className="flex justify-between items-center mb-xxs" style={{ fontSize: "11px", color: "rgba(255,255,255,0.6)" }}>
                <span>XP Progress</span>
                <span>{xp % 100} / 100</span>
              </div>
              <div style={{ width: "100%", height: "6px", backgroundColor: "rgba(0,0,0,0.3)", borderRadius: "var(--radius-pill)", overflow: "hidden" }}>
                <div style={{ width: `${progressPercent}%`, height: "100%", backgroundColor: "var(--block-lime)", transition: "width 0.4s ease" }} />
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Inject specific hover style for inactive links in the dark sidebar */}
      <style dangerouslySetInnerHTML={{ __html: `
        .sidebar-hover:hover:not([style*="var(--block-lime)"]) {
          background-color: rgba(255,255,255,0.1) !important;
          transform: translateX(4px) !important;
        }
      ` }} />
    </aside>
  );
};

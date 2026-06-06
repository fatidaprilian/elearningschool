import { Link, useNavigate, useLocation } from "react-router-dom";
import { BookOpen, Users, LayoutDashboard, FileText, MessageSquare, LogOut, Settings, User, X } from "lucide-react";

export const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem("role") || "student";
  
  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate("/");
  };

  const isActive = (path) => location.pathname.includes(path);

  const getLinkStyle = (path) => {
    const active = isActive(path);
    return {
      padding: "12px 16px",
      borderRadius: "var(--radius-pill)",
      backgroundColor: active ? "var(--block-lime)" : "transparent",
      color: active ? "var(--ink)" : "var(--inverse-ink)",
      fontWeight: active ? 700 : 500,
      display: "flex",
      alignItems: "center",
      gap: "var(--space-sm)",
      textDecoration: "none",
      transition: "all 0.2s ease",
      boxShadow: active ? "var(--shadow-crisp)" : "none",
      transform: active ? "translateY(-2px)" : "none"
    };
  };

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
              color: "var(--inverse-ink)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              display: "none"
            }}
            title="Tutup Menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-col gap-xs">
          <div className="eyebrow" style={{ padding: "0 var(--space-sm) var(--space-xs)", color: "var(--block-lilac)", opacity: 0.8 }}>Menu Utama</div>
          
          <Link to={`/${role}-dashboard`} style={getLinkStyle(`${role}-dashboard`)} className="sidebar-hover">
            <LayoutDashboard size={20} /> Beranda
          </Link>
          
          <Link to="/courses" style={getLinkStyle("course")} className="sidebar-hover">
            <FileText size={20} /> Kelas & Materi
          </Link>
          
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

        <div className="flex items-center justify-between color-block" style={{ backgroundColor: "rgba(255,255,255,0.05)", padding: "12px 16px", borderRadius: "var(--radius-lg)", border: "1px solid rgba(255,255,255,0.1)", marginTop: "var(--space-md)" }}>
          <div className="flex items-center gap-sm">
            <div className="btn-icon" style={{ width: "36px", height: "36px", backgroundColor: "var(--block-mint)", color: "var(--ink)" }}>
              <User size={18} />
            </div>
            <div className="flex-col">
              <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--inverse-ink)" }}>{role.toUpperCase()}</span>
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>Aktif</span>
            </div>
          </div>
          <button className="btn-icon" onClick={handleLogout} title="Keluar" style={{ width: "36px", height: "36px", backgroundColor: "rgba(225, 29, 72, 0.1)", color: "var(--block-pink)" }}>
            <LogOut size={16} />
          </button>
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

import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";

export const Topbar = ({ onToggleSidebar }) => {
  const location = useLocation();
  const role = localStorage.getItem("role") || "student";

  // Derive simple readable path
  const pathParts = location.pathname.split("/").filter(Boolean);
  const currentPathName = pathParts[pathParts.length - 1] || "dashboard";

  return (
    <header className="flex items-center justify-between" style={{ padding: "var(--space-sm) var(--space-xl)", borderBottom: "1px solid var(--hairline)", backgroundColor: "var(--canvas)", height: "64px", position: "sticky", top: 0, zIndex: 5 }}>
      <div className="flex items-center gap-sm">
        {/* Mobile menu trigger */}
        <button 
          className="btn-secondary mobile-only-menu-btn" 
          onClick={onToggleSidebar}
          style={{ 
            padding: "8px", 
            borderRadius: "50%", 
            marginRight: "4px",
            border: "1px solid var(--hairline)"
          }}
          title="Buka Menu"
        >
          <Menu size={20} />
        </button>

        <div className="eyebrow" style={{ color: "gray", display: "flex", gap: "8px", alignItems: "center" }}>
          <span style={{ color: "var(--primary)" }}>Workspace</span> / <span style={{ textTransform: "capitalize" }}>{role}</span>
          {pathParts.length > 1 && (
            <>
              <span>/</span>
              <span style={{ color: "var(--ink)", textTransform: "capitalize" }}>{currentPathName.replace("-", " ")}</span>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center gap-md">
        <Link to="/profile" className="btn-secondary" style={{ padding: "6px 16px", fontSize: "14px", borderRadius: "var(--radius-pill)" }}>Profil</Link>
      </div>
    </header>
  );
};

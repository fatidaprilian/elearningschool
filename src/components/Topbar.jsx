import { Link, useLocation } from "react-router-dom";

export const Topbar = () => {
  const location = useLocation();
  const role = localStorage.getItem("role") || "student";

  // Derive simple readable path
  const pathParts = location.pathname.split("/").filter(Boolean);
  const currentPathName = pathParts[pathParts.length - 1] || "dashboard";

  return (
    <header className="flex items-center justify-between" style={{ padding: "var(--space-sm) var(--space-xl)", borderBottom: "1px solid var(--hairline)", backgroundColor: "var(--canvas)", height: "64px", position: "sticky", top: 0, zIndex: 5 }}>
      <div className="eyebrow" style={{ color: "gray", display: "flex", gap: "8px", alignItems: "center" }}>
        <span style={{ color: "var(--primary)" }}>Workspace</span> / <span style={{ textTransform: "capitalize" }}>{role}</span>
        {pathParts.length > 1 && (
          <>
            <span>/</span>
            <span style={{ color: "var(--ink)", textTransform: "capitalize" }}>{currentPathName.replace("-", " ")}</span>
          </>
        )}
      </div>
      <div className="flex items-center gap-md">
        <Link to="/profile" className="btn-secondary" style={{ padding: "6px 16px", fontSize: "14px", borderRadius: "var(--radius-pill)" }}>Profil</Link>
      </div>
    </header>
  );
};

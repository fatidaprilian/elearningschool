import { Outlet } from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";

const Layout = () => {
  return (
    <div className="flex" style={{ minHeight: "100vh", backgroundColor: "var(--canvas)" }}>
      {/* Sidebar Component */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-col" style={{ flex: 1, overflowY: "auto", height: "100vh", backgroundColor: "var(--surface-soft)" }}>
        {/* Topbar Component */}
        <Topbar />

        {/* Page Content */}
        <div style={{ padding: "var(--space-xl)", maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;

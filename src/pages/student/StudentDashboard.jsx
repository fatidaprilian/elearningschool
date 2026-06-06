import { useAppStore } from "../../hooks/useAppStore";
import { Book, Calendar, Bell, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { CourseCard } from "../../components/CourseCard";

const StudentDashboard = () => {
  const { data } = useAppStore();
  const { courses, announcements, assignments, progress } = data;

  return (
    <div className="flex-col gap-xl">
      <div className="color-block bg-lilac flex justify-between items-center" style={{ padding: "var(--space-xl)" }}>
        <div>
          <h2 style={{ margin: 0 }}>Selamat datang kembali, Budi!</h2>
          <p style={{ marginTop: "var(--space-xs)", fontSize: "20px" }}>Lanjutkan belajarmu hari ini.</p>
        </div>
      </div>

      <div className="flex gap-xl" style={{ flexWrap: "wrap", alignItems: "flex-start" }}>
        
        {/* Main Content Column */}
        <div className="flex-col gap-xl" style={{ flex: 2, minWidth: "300px" }}>
          
          <div className="tool-panel flex-col gap-md">
            <h4 className="flex items-center gap-sm" style={{ margin: 0 }}><CheckCircle color="var(--primary)" size={24} /> Progres Keseluruhan</h4>
            <div className="flex items-center gap-md">
              <div style={{ flex: 1, height: "12px", backgroundColor: "var(--hairline)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
                <div style={{ width: `${progress.overall}%`, height: "100%", backgroundColor: "var(--semantic-success)" }}></div>
              </div>
              <span style={{ fontWeight: 700, fontSize: "24px" }}>{progress.overall}%</span>
            </div>
          </div>

          <div className="flex-col gap-sm">
            <h3 style={{ margin: 0 }}>Kelas Saya</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "var(--space-md)" }}>
              {courses.slice(0,3).map(course => (
                <CourseCard course={course} key={course.id} />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="flex-col gap-xl" style={{ flex: 1, minWidth: "300px" }}>
          
          <div className="tool-panel flex-col gap-sm">
            <h4 className="flex items-center gap-sm" style={{ margin: 0 }}><Bell size={20} /> Pengumuman</h4>
            {announcements.map(ann => (
              <div key={ann.id} style={{ borderBottom: "1px solid var(--hairline-soft)", padding: "var(--space-sm) 0" }}>
                <div style={{ fontWeight: 500 }}>{ann.title}</div>
                <div className="flex justify-between mt-xxs" style={{ fontSize: "14px", color: "gray" }}>
                  <span>{ann.author}</span>
                  <span>{ann.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="tool-panel flex-col gap-sm">
            <h4 className="flex items-center gap-sm" style={{ margin: 0 }}><Calendar size={20} /> Tugas Mendatang</h4>
            {assignments.filter(a => a.status === "tertunda").map(assign => (
              <div key={assign.id} className="flex justify-between items-center" style={{ padding: "var(--space-sm) 0", borderBottom: "1px solid var(--hairline-soft)" }}>
                <div>
                  <div style={{ fontWeight: 500 }}>{assign.title}</div>
                  <div style={{ fontSize: "14px", color: "var(--accent-magenta)" }}>Tenggat: {assign.deadline}</div>
                </div>
                <Link to={`/assignments/${assign.id}`}><button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "14px" }}>Buka</button></Link>
              </div>
            ))}
            {assignments.filter(a => a.status === "tertunda").length === 0 && (
              <p style={{ color: "gray", fontSize: "14px" }}>Tidak ada tugas yang tertunda.</p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;

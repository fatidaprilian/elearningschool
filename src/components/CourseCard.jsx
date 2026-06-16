import { Link } from "react-router-dom";
import { Book, ArrowRight, Clock } from "lucide-react";

export const CourseCard = ({ course }) => {
  // Use a deterministic background color for the icon block based on course title/id
  const colors = ["bg-lime", "bg-lilac", "bg-mint", "bg-pink", "bg-cream"];
  const colorClass = colors[course.title.charCodeAt(0) % colors.length];
  const schedule = course.schedule || [];

  return (
    <Link to={`/courses/${course.id}`} style={{ textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", height: "100%" }}>
      <div className="card-interactive flex-col gap-sm" style={{ height: "100%" }}>
        {/* Upper Section */}
        <div className="flex justify-between items-start">
          <div className={`btn-icon ${colorClass}`} style={{ border: "2px solid var(--ink)", boxShadow: "2px 2px 0px rgba(0,0,0,1)" }}>
            <Book size={20} color="var(--ink)" />
          </div>
          <span className="caption" style={{ 
            backgroundColor: "var(--surface-soft)", 
            border: "1px solid var(--hairline)", 
            padding: "4px 12px", 
            borderRadius: "var(--radius-pill)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            lineHeight: 1,
            height: "fit-content"
          }}>
            {course.studentsCount} Siswa
          </span>
        </div>

        {/* Middle Section */}
        <div className="flex-col gap-xs mt-xs" style={{ flexGrow: 1 }}>
          <h4 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>{course.title}</h4>
          <p style={{ fontSize: "14px", color: "gray", margin: 0, lineHeight: "1.4" }}>
            {course.description.length > 80 ? `${course.description.substring(0, 80)}...` : course.description}
          </p>
        </div>

        {/* Schedule chips */}
        {schedule.length > 0 && (
          <div className="flex-col gap-xxs" style={{ marginTop: "var(--space-xs)" }}>
            {schedule.map((s, i) => (
              <div key={i} className="flex items-center gap-xs" style={{ fontSize: "12px", color: "var(--ink-secondary)" }}>
                <Clock size={12} style={{ flexShrink: 0, color: "var(--primary)" }} />
                <span style={{ fontWeight: 600 }}>{s.day}</span>
                <span style={{ opacity: 0.5 }}>·</span>
                <span>{s.time}</span>
                <span style={{ opacity: 0.5 }}>·</span>
                <span style={{ color: "var(--ink-muted)" }}>{s.room}</span>
              </div>
            ))}
          </div>
        )}

        {/* Lower Section / Action Link */}
        <div className="flex justify-between items-center mt-sm pt-sm" style={{ borderTop: "1px solid var(--hairline)" }}>
          <span className="caption" style={{ fontWeight: 600, color: "var(--primary)" }}>Masuk Kelas</span>
          <ArrowRight size={16} color="var(--primary)" />
        </div>
      </div>
    </Link>
  );
};

import { useAppStore } from "../../hooks/useAppStore";
import { Search } from "lucide-react";
import { CourseCard } from "../../components/CourseCard";

const CourseList = () => {
  const { data } = useAppStore();
  const role = localStorage.getItem("role") || "student";

  return (
    <div className="flex-col gap-xl">
      <div className="flex justify-between items-center color-block bg-mint" style={{ padding: "var(--space-xl)" }}>
        <div>
          <h2 style={{ margin: 0 }}>Daftar Kelas</h2>
          <p style={{ marginTop: "var(--space-xs)", fontSize: "20px" }}>Jelajahi kelas yang tersedia di platform.</p>
        </div>
        {role === "admin" && (
          <button className="btn-primary">Tambah Kelas Baru</button>
        )}
      </div>

      <div className="flex gap-md items-center">
        <div className="flex items-center gap-xs" style={{ flex: 1, maxWidth: "400px", padding: "var(--space-xs) var(--space-md)", backgroundColor: "var(--surface-soft)", border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)" }}>
          <Search size={20} color="gray" />
          <input type="text" placeholder="Cari nama kelas..." style={{ border: "none", outline: "none", width: "100%", backgroundColor: "transparent", fontSize: "18px" }} />
        </div>
        <select className="text-input" style={{ width: "auto", appearance: "none", paddingRight: "var(--space-xl)" }}>
          <option>Semua Kategori</option>
          <option>Teknologi</option>
          <option>Bisnis</option>
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "var(--space-lg)" }}>
        {data.courses.map(course => (
          <CourseCard course={course} key={course.id} />
        ))}
      </div>
    </div>
  );
};

export default CourseList;

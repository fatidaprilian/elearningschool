import { useAppStore } from "../../hooks/useAppStore";
import { Award, BookOpen, TrendingUp, FileText, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const MyGrades = () => {
  const { data } = useAppStore();
  const studentId = "u1";
  const courses = data.courses || [];

  const getAssignmentsByCourse = (courseId) => {
    return (data.assignments || []).filter(a => a.courseId === courseId && a.studentId === studentId);
  };

  const getQuizScoresByCourse = (courseId) => {
    const courseQuizzes = (data.quizzes || []).filter(q => q.courseId === courseId);
    return courseQuizzes.map(q => {
      const score = (data.quizScores || []).find(s => s.quizId === q.id && s.studentId === studentId);
      return { ...q, score: score ? score.score : null };
    });
  };

  const calculateCourseAverage = (courseId) => {
    const assignments = getAssignmentsByCourse(courseId);
    const quizScores = getQuizScoresByCourse(courseId);

    const gradedAssignments = assignments.filter(a => a.grade !== null);
    const answeredQuizzes = quizScores.filter(q => q.score !== null);

    const avgAssignment = gradedAssignments.length > 0
      ? gradedAssignments.reduce((sum, a) => sum + Number(a.grade), 0) / gradedAssignments.length
      : null;

    const avgQuiz = answeredQuizzes.length > 0
      ? answeredQuizzes.reduce((sum, q) => sum + q.score, 0) / answeredQuizzes.length
      : null;

    if (avgAssignment !== null && avgQuiz !== null) {
      return Math.round(avgAssignment * 0.6 + avgQuiz * 0.4);
    } else if (avgAssignment !== null) {
      return Math.round(avgAssignment);
    } else if (avgQuiz !== null) {
      return Math.round(avgQuiz);
    }
    return null;
  };

  const getGradeLabel = (value) => {
    if (value === null) return { label: "—", color: "var(--ink-muted)" };
    if (value >= 90) return { label: "A", color: "var(--semantic-success)" };
    if (value >= 80) return { label: "B", color: "var(--primary)" };
    if (value >= 70) return { label: "C", color: "#ca8a04" };
    if (value >= 60) return { label: "D", color: "#ea580c" };
    return { label: "E", color: "var(--accent-magenta)" };
  };

  const overallGrades = courses.map(c => calculateCourseAverage(c.id)).filter(g => g !== null);
  const overallAverage = overallGrades.length > 0
    ? Math.round(overallGrades.reduce((s, g) => s + g, 0) / overallGrades.length)
    : null;

  return (
    <div className="flex-col gap-xl">
      {/* Header */}
      <div className="color-block bg-lilac" style={{ padding: "var(--space-xl)" }}>
        <div className="flex justify-between items-center" style={{ flexWrap: "wrap", gap: "var(--space-md)" }}>
          <div>
            <h1 style={{ margin: 0 }}>Nilai Saya</h1>
            <p style={{ marginTop: "var(--space-xs)", fontSize: "20px", margin: "var(--space-xs) 0 0" }}>
              Rekap nilai tugas dan kuis dari semua mata pelajaran.
            </p>
          </div>
          {overallAverage !== null && (
            <div className="flex-col items-center" style={{
              backgroundColor: "var(--canvas)",
              border: "2px solid var(--ink)",
              boxShadow: "var(--shadow-crisp)",
              borderRadius: "var(--radius-lg)",
              padding: "var(--space-md) var(--space-xl)",
              minWidth: "120px",
            }}>
              <span className="eyebrow" style={{ color: "var(--ink-muted)" }}>Rata-Rata</span>
              <span style={{
                fontSize: "36px",
                fontWeight: 800,
                color: getGradeLabel(overallAverage).color,
                letterSpacing: "-0.03em",
              }}>
                {overallAverage}
              </span>
              <span style={{
                fontSize: "14px",
                fontWeight: 700,
                color: getGradeLabel(overallAverage).color,
              }}>
                {getGradeLabel(overallAverage).label}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Grade explanation */}
      <div className="tool-panel flex items-center gap-md" style={{ backgroundColor: "var(--block-cream)", border: "1px solid #f59e0b" }}>
        <TrendingUp size={20} style={{ flexShrink: 0 }} />
        <div>
          <strong style={{ fontSize: "14px" }}>Cara perhitungan nilai:</strong>
          <span style={{ fontSize: "14px", color: "var(--ink-secondary)", marginLeft: "8px" }}>
            Rata-rata Tugas (60%) + Rata-rata Kuis (40%) = Nilai Akhir
          </span>
        </div>
      </div>

      {/* Per-course grades */}
      <div className="flex-col gap-xl">
        {courses.map(course => {
          const assignments = getAssignmentsByCourse(course.id);
          const quizScores = getQuizScoresByCourse(course.id);
          const average = calculateCourseAverage(course.id);
          const gradeInfo = getGradeLabel(average);
          const teacher = (data.users || []).find(u => u.id === course.teacherId);
          const hasData = assignments.length > 0 || quizScores.length > 0;

          return (
            <div key={course.id} className="tool-panel flex-col gap-md" style={{ padding: 0, overflow: "hidden" }}>
              {/* Course header */}
              <div className="flex justify-between items-center" style={{
                padding: "var(--space-md) var(--space-lg)",
                borderBottom: "1px solid var(--hairline)",
                backgroundColor: "var(--surface-soft)",
              }}>
                <div className="flex items-center gap-md">
                  <div className="btn-icon bg-mint" style={{ border: "2px solid var(--ink)", boxShadow: "2px 2px 0 rgba(0,0,0,1)", width: "40px", height: "40px" }}>
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: "18px" }}>
                      <Link to={`/courses/${course.id}`} style={{ color: "var(--ink)", textDecoration: "none" }}>{course.title}</Link>
                    </h3>
                    <span style={{ fontSize: "13px", color: "var(--ink-muted)" }}>Pengajar: {teacher ? teacher.name : "—"}</span>
                  </div>
                </div>
                {average !== null && (
                  <div className="flex items-center gap-sm">
                    <div style={{
                      width: "80px",
                      height: "8px",
                      backgroundColor: "var(--hairline)",
                      borderRadius: "var(--radius-pill)",
                      overflow: "hidden",
                    }}>
                      <div style={{
                        width: `${average}%`,
                        height: "100%",
                        backgroundColor: gradeInfo.color,
                        transition: "width 0.3s ease",
                      }} />
                    </div>
                    <span style={{ fontWeight: 800, fontSize: "20px", color: gradeInfo.color, minWidth: "36px", textAlign: "right" }}>
                      {average}
                    </span>
                  </div>
                )}
              </div>

              {/* Grade table */}
              {hasData ? (
                <div style={{ padding: "0 var(--space-lg) var(--space-lg)" }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Komponen</th>
                        <th>Tipe</th>
                        <th>Status</th>
                        <th style={{ textAlign: "right" }}>Nilai</th>
                      </tr>
                    </thead>
                    <tbody>
                      {assignments.map(a => (
                        <tr key={a.id}>
                          <td className="flex items-center gap-sm" style={{ fontWeight: 500 }}>
                            <FileText size={16} color="var(--primary)" />
                            {a.title}
                          </td>
                          <td>
                            <span className="caption" style={{
                              backgroundColor: "var(--block-cream)",
                              padding: "3px 10px",
                              borderRadius: "var(--radius-pill)",
                              fontSize: "12px",
                              fontWeight: 600,
                            }}>Tugas</span>
                          </td>
                          <td>
                            <span style={{
                              fontSize: "13px",
                              fontWeight: 600,
                              color: a.status === "dinilai" ? "var(--semantic-success)" : a.status === "dikumpulkan" ? "var(--primary)" : "var(--accent-magenta)",
                            }}>
                              {a.status}
                            </span>
                          </td>
                          <td style={{ textAlign: "right", fontWeight: 700, fontSize: "18px" }}>
                            {a.grade !== null ? a.grade : "—"}
                          </td>
                        </tr>
                      ))}
                      {quizScores.map(q => (
                        <tr key={q.id}>
                          <td className="flex items-center gap-sm" style={{ fontWeight: 500 }}>
                            <Award size={16} color="#ca8a04" />
                            {q.title}
                          </td>
                          <td>
                            <span className="caption" style={{
                              backgroundColor: "var(--block-lilac)",
                              padding: "3px 10px",
                              borderRadius: "var(--radius-pill)",
                              fontSize: "12px",
                              fontWeight: 600,
                            }}>Kuis</span>
                          </td>
                          <td>
                            <span style={{
                              fontSize: "13px",
                              fontWeight: 600,
                              color: q.score !== null ? "var(--semantic-success)" : "var(--ink-muted)",
                            }}>
                              {q.score !== null ? "selesai" : "belum dikerjakan"}
                            </span>
                          </td>
                          <td style={{ textAlign: "right", fontWeight: 700, fontSize: "18px" }}>
                            {q.score !== null ? `${q.score}%` : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div style={{ padding: "var(--space-lg)", textAlign: "center" }}>
                  <div className="flex-col items-center gap-sm" style={{ color: "var(--ink-muted)" }}>
                    <CheckCircle size={24} />
                    <span style={{ fontSize: "14px" }}>Belum ada tugas atau kuis untuk mata pelajaran ini.</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyGrades;

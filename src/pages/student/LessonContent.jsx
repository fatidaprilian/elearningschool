import { useParams, useNavigate, Link } from "react-router-dom";
import { useAppStore } from "../../hooks/useAppStore";
import { ArrowLeft, ArrowRight, Play, BookOpen, CheckCircle, Clock, ChevronRight } from "lucide-react";
import { useState } from "react";

const LessonContent = () => {
  const { courseId, materialId } = useParams();
  const navigate = useNavigate();
  const { data, markMaterialComplete, isMaterialCompleted, addXP } = useAppStore();

  const course = data.courses.find(c => c.id === courseId);
  const courseMaterials = data.materials.filter(m => m.courseId === courseId);
  const currentIndex = courseMaterials.findIndex(m => m.id === materialId);
  const material = courseMaterials[currentIndex];
  const teacher = data.users.find(u => u.id === course?.teacherId);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!course || !material) {
    return (
      <div className="flex-col gap-lg items-center justify-center" style={{ padding: "var(--space-xxl)", textAlign: "center" }}>
        <h2>Konten tidak ditemukan</h2>
        <button className="btn-primary" onClick={() => navigate(-1)}>Kembali</button>
      </div>
    );
  }

  const prevMaterial = currentIndex > 0 ? courseMaterials[currentIndex - 1] : null;
  const nextMaterial = currentIndex < courseMaterials.length - 1 ? courseMaterials[currentIndex + 1] : null;
  const completed = isMaterialCompleted(material.id);
  const completedCount = courseMaterials.filter(m => isMaterialCompleted(m.id)).length;
  const progressPercent = courseMaterials.length > 0 ? Math.round((completedCount / courseMaterials.length) * 100) : 0;

  const renderTextContent = (content) => {
    const lines = content.split("\n");
    const elements = [];
    let inCodeBlock = false;
    let codeLines = [];
    let codeLanguage = "";

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Code block handling
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre key={`code-${i}`} style={{
              backgroundColor: "#1e293b",
              color: "#e2e8f0",
              padding: "var(--space-lg)",
              borderRadius: "var(--radius-md)",
              overflow: "auto",
              fontSize: "14px",
              lineHeight: "1.6",
              border: "1px solid #334155",
              fontFamily: "'Fira Code', 'Cascadia Code', 'JetBrains Mono', monospace",
            }}>
              <code>{codeLines.join("\n")}</code>
            </pre>
          );
          codeLines = [];
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
          codeLanguage = line.replace("```", "").trim();
        }
        continue;
      }

      if (inCodeBlock) {
        codeLines.push(line);
        continue;
      }

      // Headings
      if (line.startsWith("# ")) {
        elements.push(
          <h1 key={i} style={{ fontSize: "32px", fontWeight: 800, marginTop: "var(--space-xl)", marginBottom: "var(--space-md)", color: "var(--ink)", letterSpacing: "-0.03em" }}>
            {line.substring(2)}
          </h1>
        );
      } else if (line.startsWith("## ")) {
        elements.push(
          <h2 key={i} style={{ fontSize: "24px", fontWeight: 700, marginTop: "var(--space-xl)", marginBottom: "var(--space-sm)", color: "var(--ink)", borderBottom: "2px solid var(--block-lime)", paddingBottom: "var(--space-xs)", display: "inline-block" }}>
            {line.substring(3)}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3 key={i} style={{ fontSize: "20px", fontWeight: 600, marginTop: "var(--space-lg)", marginBottom: "var(--space-xs)", color: "var(--ink)" }}>
            {line.substring(4)}
          </h3>
        );
      } else if (line.startsWith("- **")) {
        // Bold list item
        const match = line.match(/^- \*\*(.+?)\*\*\s*[--\u2013\u2014]*\s*(.*)/);
        if (match) {
          elements.push(
            <div key={i} style={{ display: "flex", gap: "var(--space-sm)", padding: "var(--space-xs) 0", marginLeft: "var(--space-md)" }}>
              <span style={{ color: "var(--primary)", fontWeight: 700, flexShrink: 0 }}>•</span>
              <div><strong style={{ color: "var(--ink)" }}>{match[1]}</strong>{match[2] ? ` -- ${match[2]}` : ""}</div>
            </div>
          );
        } else {
          elements.push(
            <div key={i} style={{ display: "flex", gap: "var(--space-sm)", padding: "var(--space-xs) 0", marginLeft: "var(--space-md)" }}>
              <span style={{ color: "var(--primary)", fontWeight: 700 }}>•</span>
              <span>{parseInlineFormatting(line.substring(2))}</span>
            </div>
          );
        }
      } else if (line.startsWith("- ")) {
        elements.push(
          <div key={i} style={{ display: "flex", gap: "var(--space-sm)", padding: "var(--space-xs) 0", marginLeft: "var(--space-md)" }}>
            <span style={{ color: "var(--primary)", fontWeight: 700, flexShrink: 0 }}>•</span>
            <span>{parseInlineFormatting(line.substring(2))}</span>
          </div>
        );
      } else if (/^\d+\.\s/.test(line)) {
        const match = line.match(/^(\d+)\.\s(.*)/);
        if (match) {
          elements.push(
            <div key={i} style={{ display: "flex", gap: "var(--space-sm)", padding: "var(--space-xs) 0", marginLeft: "var(--space-md)" }}>
              <span style={{ color: "var(--primary)", fontWeight: 700, minWidth: "24px", flexShrink: 0 }}>{match[1]}.</span>
              <span>{parseInlineFormatting(match[2])}</span>
            </div>
          );
        }
      } else if (line.startsWith("|")) {
        // Table detection -- collect all table lines
        const tableLines = [line];
        let j = i + 1;
        while (j < lines.length && lines[j].startsWith("|")) {
          tableLines.push(lines[j]);
          j++;
        }
        i = j - 1;

        const rows = tableLines
          .filter(l => !l.match(/^\|[\s-|]+\|$/))
          .map(l => l.split("|").filter(c => c.trim() !== "").map(c => c.trim()));

        if (rows.length > 0) {
          elements.push(
            <div key={`table-${i}`} style={{ overflowX: "auto", margin: "var(--space-md) 0" }}>
              <table style={{ borderCollapse: "collapse", width: "100%" }}>
                <thead>
                  <tr>
                    {rows[0].map((cell, ci) => (
                      <th key={ci} style={{ padding: "var(--space-sm)", textAlign: "left", borderBottom: "2px solid var(--primary)", fontWeight: 700, fontSize: "14px" }}>{cell}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(1).map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci} style={{ padding: "var(--space-sm)", borderBottom: "1px solid var(--hairline)", fontSize: "15px" }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
      } else if (line.trim() === "") {
        elements.push(<div key={i} style={{ height: "var(--space-sm)" }} />);
      } else {
        elements.push(
          <p key={i} style={{ fontSize: "16px", lineHeight: "1.8", color: "var(--ink-secondary)", margin: "var(--space-xs) 0" }}>
            {parseInlineFormatting(line)}
          </p>
        );
      }
    }

    return elements;
  };

  const parseInlineFormatting = (text) => {
    // Handle inline code, bold, and italic
    const parts = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
      // Inline code
      const codeMatch = remaining.match(/`([^`]+)`/);
      // Bold
      const boldMatch = remaining.match(/\*\*([^*]+)\*\*/);

      let firstMatch = null;
      let matchType = null;

      if (codeMatch && (!firstMatch || codeMatch.index < firstMatch.index)) {
        firstMatch = codeMatch;
        matchType = "code";
      }
      if (boldMatch && (!firstMatch || boldMatch.index < firstMatch.index)) {
        firstMatch = boldMatch;
        matchType = "bold";
      }

      if (!firstMatch) {
        parts.push(<span key={key++}>{remaining}</span>);
        break;
      }

      if (firstMatch.index > 0) {
        parts.push(<span key={key++}>{remaining.substring(0, firstMatch.index)}</span>);
      }

      if (matchType === "code") {
        parts.push(
          <code key={key++} style={{
            backgroundColor: "var(--surface-soft)",
            border: "1px solid var(--hairline)",
            padding: "2px 6px",
            borderRadius: "4px",
            fontSize: "14px",
            fontFamily: "'Fira Code', monospace",
            color: "var(--accent-magenta)",
          }}>
            {firstMatch[1]}
          </code>
        );
      } else if (matchType === "bold") {
        parts.push(<strong key={key++} style={{ color: "var(--ink)" }}>{firstMatch[1]}</strong>);
      }

      remaining = remaining.substring(firstMatch.index + firstMatch[0].length);
    }

    return parts;
  };

  return (
    <div className="flex-col gap-lg">
      {/* Top navigation bar */}
      <div className="flex items-center justify-between" style={{ flexWrap: "wrap", gap: "var(--space-sm)" }}>
        <button className="btn-secondary" style={{ fontSize: "14px", padding: "6px 14px" }} onClick={() => navigate(`/courses/${courseId}`)}>
          <ArrowLeft size={16} /> Kembali ke Kelas
        </button>
        <div className="flex items-center gap-sm">
          <span className="caption" style={{ color: "var(--ink-muted)" }}>
            {completedCount}/{courseMaterials.length} materi selesai
          </span>
          <div style={{ width: "100px", height: "6px", backgroundColor: "var(--hairline)", borderRadius: "var(--radius-pill)", overflow: "hidden" }}>
            <div style={{ width: `${progressPercent}%`, height: "100%", backgroundColor: "var(--semantic-success)", transition: "width 0.3s ease" }} />
          </div>
        </div>
      </div>

      <div className="flex gap-xl" style={{ alignItems: "flex-start" }}>
        {/* Main content area */}
        <div className="flex-col gap-lg" style={{ flex: 1, minWidth: 0 }}>
          {/* Course breadcrumb */}
          <div className="flex items-center gap-xs" style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            <Link to={`/courses/${courseId}`} style={{ color: "var(--primary)", textDecoration: "none" }}>{course.title}</Link>
            <ChevronRight size={14} />
            <span style={{ color: "var(--ink)" }}>{material.title}</span>
          </div>

          {/* Material header */}
          <div className="color-block" style={{
            background: material.type === "video"
              ? "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)"
              : "linear-gradient(135deg, #064e3b 0%, #065f46 100%)",
            color: "#ffffff",
            padding: "var(--space-xl)",
            border: "none",
          }}>
            <div className="flex items-center gap-sm mb-sm">
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "rgba(255,255,255,0.15)",
                padding: "4px 12px",
                borderRadius: "var(--radius-pill)",
                fontSize: "13px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}>
                {material.type === "video" ? <Play size={14} /> : <BookOpen size={14} />}
                {material.type === "video" ? "Video" : "Artikel"}
              </div>
              {completed && (
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  backgroundColor: "rgba(16, 185, 129, 0.2)",
                  color: "#6ee7b7",
                  padding: "4px 12px",
                  borderRadius: "var(--radius-pill)",
                  fontSize: "13px",
                  fontWeight: 600,
                }}>
                  <CheckCircle size={14} /> Selesai
                </div>
              )}
            </div>
            <h1 style={{ margin: "var(--space-sm) 0 var(--space-xs)", fontSize: "clamp(24px, 4vw, 36px)" }}>{material.title}</h1>
            <div className="flex items-center gap-md" style={{ fontSize: "14px", opacity: 0.7 }}>
              <span>Pengajar: {teacher ? teacher.name : "—"}</span>
              <span>•</span>
              <span className="flex items-center gap-xxs"><Clock size={14} /> {material.date}</span>
              <span>•</span>
              <span>Materi {currentIndex + 1} dari {courseMaterials.length}</span>
            </div>
          </div>

          {/* Content body */}
          {material.type === "video" ? (
            <div className="flex-col gap-lg">
              {/* Video player */}
              <div style={{
                position: "relative",
                width: "100%",
                paddingBottom: "56.25%",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                border: "2px solid var(--ink)",
                boxShadow: "var(--shadow-crisp)",
                backgroundColor: "#000",
              }}>
                <iframe
                  src={material.videoUrl}
                  title={material.title}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: "none",
                  }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              {/* Video description */}
              <div className="tool-panel flex-col gap-md">
                <h3 style={{ margin: 0 }}>Tentang Video Ini</h3>
                <p style={{ color: "var(--ink-secondary)", lineHeight: "1.7", margin: 0 }}>
                  {material.description}
                </p>
              </div>
            </div>
          ) : (
            /* Text content */
            <div className="tool-panel" style={{ padding: "var(--space-xl)" }}>
              <article style={{ maxWidth: "720px" }}>
                {renderTextContent(material.content)}
              </article>
            </div>
          )}

          {/* Mark as complete + Navigation */}
          <div className="flex-col gap-md">
            {!completed && (
              <button
                className="btn-primary"
                style={{
                  alignSelf: "center",
                  padding: "14px 32px",
                  fontSize: "16px",
                  gap: "var(--space-sm)",
                }}
                onClick={() => {
                  markMaterialComplete(material.id);
                  addXP("u1", 10, `Membaca: ${material.title}`);
                }}
              >
                <CheckCircle size={20} />
                Tandai Selesai
              </button>
            )}

            <div className="flex justify-between items-center" style={{ padding: "var(--space-md) 0", borderTop: "1px solid var(--hairline)" }}>
              {prevMaterial ? (
                <Link to={`/courses/${courseId}/lesson/${prevMaterial.id}`} style={{ textDecoration: "none" }}>
                  <button className="btn-secondary flex items-center gap-xs" style={{ padding: "10px 20px" }}>
                    <ArrowLeft size={16} />
                    <div className="flex-col" style={{ textAlign: "left" }}>
                      <span style={{ fontSize: "12px", color: "var(--ink-muted)", textTransform: "uppercase", fontWeight: 600 }}>Sebelumnya</span>
                      <span style={{ fontSize: "14px", fontWeight: 500 }}>{prevMaterial.title}</span>
                    </div>
                  </button>
                </Link>
              ) : <div />}
              {nextMaterial ? (
                <Link to={`/courses/${courseId}/lesson/${nextMaterial.id}`} style={{ textDecoration: "none" }}>
                  <button className="btn-primary flex items-center gap-xs" style={{ padding: "10px 20px" }}>
                    <div className="flex-col" style={{ textAlign: "right" }}>
                      <span style={{ fontSize: "12px", opacity: 0.8, textTransform: "uppercase", fontWeight: 600 }}>Selanjutnya</span>
                      <span style={{ fontSize: "14px", fontWeight: 500 }}>{nextMaterial.title}</span>
                    </div>
                    <ArrowRight size={16} />
                  </button>
                </Link>
              ) : (
                <Link to={`/courses/${courseId}`} style={{ textDecoration: "none" }}>
                  <button className="btn-primary flex items-center gap-xs" style={{ padding: "10px 20px" }}>
                    Kembali ke Kelas
                    <ArrowRight size={16} />
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar -- material list */}
        <div className="flex-col gap-sm" style={{
          width: "280px",
          flexShrink: 0,
          position: "sticky",
          top: "var(--space-lg)",
        }}>
          {/* Toggle for mobile */}
          <button
            className="btn-secondary"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              display: "none",
              padding: "8px 16px",
              fontSize: "14px",
            }}
            id="lesson-sidebar-toggle"
          >
            Daftar Materi ({courseMaterials.length})
          </button>

          <div className="tool-panel flex-col gap-xs" style={{ padding: "var(--space-md)" }}>
            <h4 style={{ margin: "0 0 var(--space-xs)", fontSize: "14px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--ink-muted)" }}>
              Daftar Materi
            </h4>
            {courseMaterials.map((m, idx) => {
              const isActive = m.id === material.id;
              const isDone = isMaterialCompleted(m.id);
              return (
                <Link
                  key={m.id}
                  to={`/courses/${courseId}/lesson/${m.id}`}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-sm)",
                    padding: "10px 12px",
                    borderRadius: "var(--radius-md)",
                    backgroundColor: isActive ? "var(--block-lime)" : "transparent",
                    border: isActive ? "2px solid var(--ink)" : "1px solid transparent",
                    boxShadow: isActive ? "2px 2px 0px rgba(0,0,0,1)" : "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    backgroundColor: isDone ? "var(--semantic-success)" : isActive ? "var(--ink)" : "var(--surface-soft)",
                    color: isDone || isActive ? "#ffffff" : "var(--ink-muted)",
                    fontSize: "12px",
                    fontWeight: 700,
                    border: !isDone && !isActive ? "1px solid var(--hairline)" : "none",
                  }}>
                    {isDone ? <CheckCircle size={14} /> : idx + 1}
                  </div>
                  <div className="flex-col" style={{ minWidth: 0 }}>
                    <span style={{
                      fontSize: "13px",
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? "var(--ink)" : "var(--ink-secondary)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}>
                      {m.title}
                    </span>
                    <span style={{ fontSize: "11px", color: "var(--ink-muted)", textTransform: "uppercase" }}>
                      {m.type === "video" ? "Video" : "Teks"}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile sidebar responsive style */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 1024px) {
          #lesson-sidebar-toggle {
            display: inline-flex !important;
          }
        }
      `}} />
    </div>
  );
};

export default LessonContent;

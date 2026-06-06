import { useParams, useNavigate } from "react-router-dom";
import { useAppStore } from "../../hooks/useAppStore";
import { MessageSquare, ArrowLeft, Send } from "lucide-react";

const ForumThread = () => {
  const { threadId } = useParams();
  const { data } = useAppStore();
  const navigate = useNavigate();
  
  const id = threadId || data.threads[0]?.id;
  const thread = data.threads.find(t => t.id === id);

  if (!thread) return <div>Topik diskusi tidak ditemukan.</div>;

  const author = data.users.find(u => u.id === thread.authorId)?.name || "Anonim";
  const role = data.users.find(u => u.id === thread.authorId)?.role || "student";

  return (
    <div className="flex-col gap-lg" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <button className="btn-secondary flex items-center gap-xs" style={{ alignSelf: "flex-start", fontSize: "14px", padding: "4px 12px" }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Kembali ke Forum
      </button>

      <div className="tool-panel-soft flex-col gap-md">
        <div className="flex items-center gap-md mb-xs">
          <MessageSquare color="var(--primary)" />
          <h2 style={{ margin: 0 }}>{thread.title}</h2>
        </div>
        
        <div className="flex items-center justify-between" style={{ paddingBottom: "var(--space-md)", borderBottom: "1px solid var(--hairline)" }}>
          <div className="flex items-center gap-sm">
            <div className="btn-icon" style={{ backgroundColor: "var(--canvas)", color: "gray" }}>{author.charAt(0)}</div>
            <div className="flex-col">
              <span style={{ fontWeight: 500 }}>{author}</span>
              <span className="caption" style={{ color: "gray" }}>{role}</span>
            </div>
          </div>
          <span className="caption" style={{ color: "gray" }}>{thread.date}</span>
        </div>

        <p style={{ fontSize: "18px", marginTop: "var(--space-sm)" }}>
          Halo semuanya, saya sedang mencoba memahami konsep ini tetapi masih kesulitan. Apakah ada yang bisa memberikan contoh sederhana? Terima kasih.
        </p>
      </div>

      <h3 style={{ margin: "var(--space-md) 0 0 0" }}>Balasan ({thread.replies})</h3>

      <div className="flex-col gap-md">
        {/* Mock Reply */}
        <div className="tool-panel flex-col gap-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-sm">
              <div className="btn-icon" style={{ backgroundColor: "var(--canvas)", color: "gray" }}>P</div>
              <div className="flex-col">
                <span style={{ fontWeight: 500 }}>Pak Anton</span>
                <span className="caption" style={{ backgroundColor: "var(--block-mint)", padding: "2px 6px", borderRadius: "var(--radius-pill)" }}>teacher</span>
              </div>
            </div>
            <span className="caption" style={{ color: "gray" }}>Hari ini</span>
          </div>
          <p style={{ margin: "var(--space-xs) 0 0 0" }}>
            Tentu. Ingat bahwa properti ini hanya memengaruhi elemen di dalam container yang dituju. Silakan periksa modul 4 untuk contoh kodenya.
          </p>
        </div>
      </div>

      <div className="tool-panel flex items-center gap-md mt-md">
        <input type="text" placeholder="Tulis balasan Anda..." className="text-input" style={{ flex: 1 }} />
        <button className="btn-primary flex items-center gap-xs"><Send size={18} /> Kirim</button>
      </div>
    </div>
  );
};

export default ForumThread;

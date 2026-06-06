import { MOCK_THREADS } from "../../data/mockDb";
import { MessageSquare, Plus } from "lucide-react";

const DiscussionForum = () => {
  return (
    <div className="flex-col gap-lg">
      <div className="flex justify-between items-center">
        <div>
          <h1 style={{ margin: 0 }}>Discussion Forum</h1>
          <p style={{ color: "var(--ink-muted)", marginTop: "var(--space-xs)" }}>Ask questions and collaborate with your peers.</p>
        </div>
        <button className="btn-primary flex items-center gap-xs"><Plus size={18} /> New Thread</button>
      </div>

      <div className="flex gap-lg">
        {/* Main Forum List */}
        <div className="flex-col gap-sm" style={{ flex: 3 }}>
          {MOCK_THREADS.map(thread => (
            <div key={thread.id} className="card flex justify-between items-center" style={{ cursor: "pointer", transition: "border-color 0.15s" }}>
              <div className="flex items-center gap-md">
                <div style={{ padding: "var(--space-sm)", backgroundColor: "var(--canvas-soft)", borderRadius: "var(--radius-md)" }}>
                  <MessageSquare color="var(--primary)" size={24} />
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>{thread.title}</h4>
                  <span style={{ fontSize: "12px", color: "var(--ink-muted)" }}>Started by {thread.authorId} • {thread.date}</span>
                </div>
              </div>
              <div className="flex-col items-center" style={{ color: "var(--ink-secondary)" }}>
                <span style={{ fontSize: "18px", fontWeight: 600 }}>{thread.replies}</span>
                <span style={{ fontSize: "12px" }}>Replies</span>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="flex-col gap-sm" style={{ flex: 1, minWidth: "250px" }}>
          <h3 style={{ margin: 0 }}>Categories</h3>
          <div className="card flex-col gap-sm">
            <button className="btn-utility" style={{ textAlign: "left", borderColor: "transparent", backgroundColor: "var(--canvas-soft)" }}>All Discussions</button>
            <button className="btn-utility" style={{ textAlign: "left", borderColor: "transparent" }}>Web Programming</button>
            <button className="btn-utility" style={{ textAlign: "left", borderColor: "transparent" }}>Database Systems</button>
            <button className="btn-utility" style={{ textAlign: "left", borderColor: "transparent" }}>General Announcements</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscussionForum;

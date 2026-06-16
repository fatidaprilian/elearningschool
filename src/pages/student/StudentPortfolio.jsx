import { useState } from "react";
import { useAppStore } from "../../hooks/useAppStore";
import { Plus, Link as LinkIcon, Image, Tag, Code, Layout as LayoutIcon, Briefcase } from "lucide-react";

const StudentPortfolio = () => {
  const { data, addPortfolio } = useAppStore();
  const studentId = "u1";
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
    link: "",
    tags: ""
  });

  const myPortfolios = (data.portfolios || []).filter(p => p.studentId === studentId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;
    
    addPortfolio({
      studentId,
      title: formData.title,
      description: formData.description,
      imageUrl: formData.imageUrl || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80", // fallback
      link: formData.link,
      tags: formData.tags.split(",").map(t => t.trim()).filter(Boolean)
    });
    
    setFormData({ title: "", description: "", imageUrl: "", link: "", tags: "" });
    setShowForm(false);
  };

  return (
    <div className="flex-col gap-xl">
      <div className="flex justify-between items-center color-block bg-pink" style={{ flexWrap: "wrap", gap: "var(--space-sm)", padding: "var(--space-xl)", border: "2px solid var(--ink)", boxShadow: "var(--shadow-crisp)", borderRadius: "var(--radius-lg)" }}>
        <div>
          <h2 style={{ margin: 0, color: "var(--ink)" }}>Portofolio Karya</h2>
          <p style={{ margin: "var(--space-xs) 0 0 0", color: "var(--ink)", fontSize: "16px" }}>Pamerkan hasil karya dan proyek praktik terbaik Anda di sini.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)} style={{ backgroundColor: "var(--ink)", color: "var(--canvas)" }}>
          <Plus size={18} /> {showForm ? "Batal" : "Tambah Karya Baru"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="color-block flex-col gap-md bg-cream" style={{ border: "2px solid var(--ink)", boxShadow: "4px 4px 0px rgba(0,0,0,1)" }}>
          <h3 style={{ margin: 0 }}>Unggah Karya Portofolio</h3>
          
          <div className="flex-col gap-xs">
            <label className="caption" style={{ fontWeight: 600 }}>Judul Karya / Proyek</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Contoh: Desain Jaringan Warnet dengan VLAN"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          <div className="flex-col gap-xs">
            <label className="caption" style={{ fontWeight: 600 }}>Deskripsi Singkat</label>
            <textarea 
              className="input-field" 
              rows="3"
              placeholder="Jelaskan secara singkat latar belakang, tujuan, dan fitur utama proyek ini."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              required
            />
          </div>

          <div className="flex gap-md" style={{ flexWrap: "wrap" }}>
            <div className="flex-col gap-xs" style={{ flex: 1, minWidth: "250px" }}>
              <label className="caption flex items-center gap-xs" style={{ fontWeight: 600 }}><Image size={14}/> URL Gambar/Screenshot</label>
              <input 
                type="url" 
                className="input-field" 
                placeholder="https://example.com/image.jpg"
                value={formData.imageUrl}
                onChange={e => setFormData({...formData, imageUrl: e.target.value})}
              />
            </div>
            <div className="flex-col gap-xs" style={{ flex: 1, minWidth: "250px" }}>
              <label className="caption flex items-center gap-xs" style={{ fontWeight: 600 }}><LinkIcon size={14}/> Link Proyek / Repo Github</label>
              <input 
                type="url" 
                className="input-field" 
                placeholder="https://github.com/username/repo"
                value={formData.link}
                onChange={e => setFormData({...formData, link: e.target.value})}
              />
            </div>
          </div>

          <div className="flex-col gap-xs">
            <label className="caption flex items-center gap-xs" style={{ fontWeight: 600 }}><Tag size={14}/> Kategori / Tags (pisahkan dengan koma)</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Contoh: Web Design, React, MikroTik"
              value={formData.tags}
              onChange={e => setFormData({...formData, tags: e.target.value})}
            />
          </div>

          <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start", marginTop: "var(--space-sm)" }}>
            Simpan Portofolio
          </button>
        </form>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "var(--space-lg)" }}>
        {myPortfolios.length === 0 ? (
          <div className="tool-panel flex-col items-center justify-center gap-md" style={{ padding: "var(--space-xxl)", textAlign: "center", gridColumn: "1 / -1" }}>
            <div className="btn-icon" style={{ backgroundColor: "var(--surface-soft)", width: "64px", height: "64px" }}>
              <Briefcase size={32} color="var(--ink-muted)" />
            </div>
            <div className="flex-col gap-xs">
              <h3 style={{ margin: 0 }}>Belum Ada Portofolio</h3>
              <p style={{ margin: 0, color: "var(--ink-secondary)" }}>Mulai tambahkan hasil karya Anda untuk membangun rekam jejak digital.</p>
            </div>
          </div>
        ) : (
          myPortfolios.map(portfolio => (
            <div key={portfolio.id} className="card-interactive flex-col gap-sm" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column", height: "100%" }}>
              <div style={{ height: "180px", width: "100%", backgroundColor: "var(--surface-soft)", backgroundImage: `url(${portfolio.imageUrl})`, backgroundSize: "cover", backgroundPosition: "center", borderBottom: "2px solid var(--ink)" }} />
              
              <div className="flex-col gap-sm" style={{ padding: "var(--space-md)", flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: "18px", lineHeight: "1.3" }}>{portfolio.title}</h3>
                <span className="caption" style={{ color: "var(--ink-muted)" }}>{portfolio.date}</span>
                <p style={{ margin: 0, fontSize: "14px", color: "var(--ink-secondary)", lineHeight: "1.6", flex: 1 }}>
                  {portfolio.description}
                </p>
                
                <div className="flex gap-xs mt-xs" style={{ flexWrap: "wrap" }}>
                  {portfolio.tags && portfolio.tags.map((tag, idx) => (
                    <span key={idx} className="caption" style={{ backgroundColor: "var(--block-lime)", border: "1px solid var(--ink)", padding: "4px 10px", borderRadius: "var(--radius-pill)", color: "var(--ink)", fontWeight: 700 }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              {portfolio.link && (
                <div style={{ padding: "var(--space-md)", borderTop: "2px solid var(--ink)", backgroundColor: "var(--canvas)" }}>
                  <a href={portfolio.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                    <button className="btn-secondary flex items-center justify-center gap-xs" style={{ width: "100%", border: "2px solid var(--ink)", fontWeight: 700, color: "var(--ink)" }}>
                      <LinkIcon size={16} /> Kunjungi Tautan
                    </button>
                  </a>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentPortfolio;

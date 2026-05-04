"use client";
import { useDesignStore } from "@/store/designStore";
import Sidebar from "@/components/Sidebar";
import DesignGrid from "@/components/Canvas";
import PropertyPanel from "@/components/PropertyPanel";

export default function Home() {
  const {
    prompt, setPrompt,
    format, style, audience,
    variations, setVariations,
    selectVariation,
    isGenerating, setGenerating,
    error, setError,
  } = useDesignStore();

  async function handleGenerate() {
    if (!prompt.trim() || isGenerating) return;
    setGenerating(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, format, style, audience }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setVariations(data.variations);
      if (data.variations.length > 0) selectVariation(data.variations[0].id);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div style={{ display:"flex", height:"100vh", overflow:"hidden", background:"#f7f6fb" }}>
      <Sidebar />
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* TOP BAR */}
        <div style={{ background:"#fff", padding:"12px 20px", borderBottom:"1px solid #eee", display:"flex", gap:10 }}>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key==="Enter" && e.ctrlKey) handleGenerate(); }}
            placeholder='Describe your design… e.g. "Bold Instagram ad for a summer sale"'
            rows={2}
            style={{ flex:1, padding:"10px 14px", border:"1.5px solid #e0ddf5", borderRadius:10,
              fontSize:14, resize:"none", fontFamily:"sans-serif", outline:"none", background:"#fafafe" }}
          />
          <button onClick={handleGenerate} disabled={isGenerating || !prompt.trim()}
            style={{ background: isGenerating ? "#b0a0f0" : "#6C47FF", color:"#fff", border:"none",
              borderRadius:10, padding:"0 24px", fontSize:14, fontWeight:700,
              cursor: isGenerating ? "not-allowed" : "pointer", whiteSpace:"nowrap" }}>
            {isGenerating ? "⟳ Generating…" : "✦ Generate"}
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div style={{ background:"#fff5f5", color:"#cc2222", padding:"10px 20px", fontSize:13 }}>
            ⚠ {error}
          </div>
        )}

        {/* CANVAS */}
        <div style={{ flex:1, overflowY:"auto", padding:24 }}>
          {variations.length === 0 && !isGenerating && (
            <div style={{ textAlign:"center", marginTop:80, color:"#bbb" }}>
              <div style={{ fontSize:52 }}>✦</div>
              <div style={{ fontSize:20, fontWeight:700, color:"#555", margin:"12px 0 8px" }}>
                Start with a prompt
              </div>
              <div style={{ fontSize:14, color:"#999" }}>
                AI will generate 4 design variations instantly
              </div>
              <div style={{ fontSize:12, color:"#bbb", marginTop:6 }}>
                Press Ctrl+Enter to generate quickly
              </div>
            </div>
          )}
          {isGenerating && (
            <div style={{ textAlign:"center", marginTop:80 }}>
              <div style={{ fontSize:18, fontWeight:700, color:"#6C47FF", marginBottom:8 }}>
                ⟳ AI is creating your designs…
              </div>
              <div style={{ fontSize:13, color:"#999" }}>
                Using Gemini + Groq • Takes 5–10 seconds
              </div>
            </div>
          )}
          {!isGenerating && <DesignGrid variations={variations} />}
        </div>
      </div>
      <PropertyPanel />
    </div>
  );
}
"use client";
import { useDesignStore } from "@/store/designStore";

export default function StepGenerate() {
  const {
    prompt, format, style, audience, selectedColors,
    isGenerating, setGenerating, setVariations,
    selectVariation, setError, error, setWizardStep,
  } = useDesignStore();

  async function handleGenerate() {
    if (!prompt.trim() || isGenerating) return;
    setGenerating(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, format, style, audience, selectedColors }),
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
    <div>
      <div style={{ fontSize: 20, fontWeight: 800, color: "#111", marginBottom: 6 }}>
        Ready to generate
      </div>

      <div style={{ background: "#f9f7ff", borderRadius: 12,
        border: "1px solid #e8e2ff", padding: 20, marginBottom: 28 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#6C47FF",
          textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14 }}>
          Your Design Brief
        </div>
        {[
          { label: "Prompt", value: prompt },
          { label: "Format", value: format },
          { label: "Style", value: style },
          { label: "Audience", value: audience },
        ].map(({ label, value }) => (
          <div key={label} style={{ display: "flex", gap: 10,
            marginBottom: 10, alignItems: "flex-start" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#999",
              textTransform: "uppercase", width: 64, flexShrink: 0, marginTop: 1 }}>
              {label}
            </div>
            <div style={{ fontSize: 13, color: "#333", lineHeight: 1.5 }}>{value}</div>
          </div>
        ))}
        {selectedColors && (
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#999",
              textTransform: "uppercase", width: 64 }}>Colors</div>
            <div style={{ display: "flex", gap: 5 }}>
              {Object.values(selectedColors).map((c, i) => (
                <div key={i} style={{ width: 20, height: 20, borderRadius: "50%",
                  background: c, border: "1.5px solid #eee" }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div style={{ background: "#fff5f5", color: "#cc2222", padding: "10px 14px",
          borderRadius: 8, fontSize: 13, marginBottom: 16,
          border: "1px solid #ffd0d0" }}>
          ⚠ {error}
        </div>
      )}

      {isGenerating && (
        <div style={{ marginBottom: 20 }}>
          {[100, 70, 85].map((w, i) => (
            <div key={i} style={{ height: 14, background: "#f0eeff",
              borderRadius: 8, marginBottom: 10, width: w + "%",
              animation: "pulse 1.5s ease-in-out infinite",
              animationDelay: i * 0.2 + "s" }} />
          ))}
          <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.35}}`}</style>
          <div style={{ fontSize: 13, color: "#6C47FF", fontWeight: 600,
            textAlign: "center", marginTop: 12 }}>
            AI is crafting your designs...
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setWizardStep(3)} disabled={isGenerating}
          style={{ flex: 1, background: "#fff", color: "#6C47FF",
            border: "1.5px solid #6C47FF", borderRadius: 10, padding: "13px",
            fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
          ← Back
        </button>
        <button onClick={handleGenerate} disabled={isGenerating}
          style={{ flex: 2, background: isGenerating ? "#b0a0f0" : "#6C47FF",
            color: "#fff", border: "none", borderRadius: 10, padding: "13px",
            fontSize: 15, fontWeight: 700,
            cursor: isGenerating ? "not-allowed" : "pointer" }}>
          {isGenerating ? "⟳ Generating..." : "✦ Generate Designs"}
        </button>
      </div>
    </div>
  );
}
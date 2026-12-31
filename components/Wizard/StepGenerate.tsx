"use client";
import { supabase } from "@/lib/supabase";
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
      const token = (await supabase?.auth.getSession())?.data.session?.access_token;
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token ?? ""}` },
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
      <div style={{ fontSize: 22, fontWeight: 800, color: "var(--dark-green)",
        marginBottom: 4 }}>Ready to generate</div>
      <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 24 }}>
        Review your brief and hit generate.
      </div>

      <div style={{ background: "rgba(10,51,35,0.04)", borderRadius: 14,
        border: "1.5px solid rgba(10,51,35,0.1)", padding: 20, marginBottom: 24 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--moss-green)",
          textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>
          Design Brief
        </div>
        {[
          { label: "Prompt", value: prompt },
          { label: "Format", value: format },
          { label: "Style", value: style },
          { label: "Audience", value: audience },
        ].map(({ label, value }) => (
          <div key={label} style={{ display: "flex", gap: 12,
            marginBottom: 10, alignItems: "flex-start" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)",
              textTransform: "uppercase", width: 64, flexShrink: 0, marginTop: 2 }}>
              {label}
            </div>
            <div style={{ fontSize: 13, color: "var(--dark-green)",
              lineHeight: 1.5 }}>{value}</div>
          </div>
        ))}
        {selectedColors && (
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)",
              textTransform: "uppercase", width: 64 }}>Colors</div>
            <div style={{ display: "flex", gap: 6 }}>
              {Object.values(selectedColors).map((c, i) => (
                <div key={i} style={{ width: 22, height: 22, borderRadius: "50%",
                  background: c, border: "2px solid rgba(10,51,35,0.15)" }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div style={{ background: "#fff5f5", color: "#cc2222", padding: "12px 16px",
          borderRadius: 10, fontSize: 13, marginBottom: 16,
          border: "1px solid #ffd0d0" }}>
          ⚠ {error}
        </div>
      )}

      {isGenerating && (
        <div style={{ marginBottom: 20 }}>
          {[100, 72, 88].map((w, i) => (
            <div key={i} style={{ height: 12, background: "rgba(10,51,35,0.08)",
              borderRadius: 6, marginBottom: 10, width: w + "%",
              animation: `pulse 1.5s ease-in-out ${i * 0.2}s infinite` }} />
          ))}
          <div style={{ fontSize: 14, color: "var(--moss-green)", fontWeight: 600,
            textAlign: "center", marginTop: 16 }}>
            AI is crafting your designs...
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setWizardStep(3)} disabled={isGenerating}
          style={{ flex: 1, background: "transparent",
            color: "var(--dark-green)", border: "2px solid var(--dark-green)",
            borderRadius: 12, padding: "13px", fontSize: 14,
            fontWeight: 600, cursor: "pointer" }}>
          ← Back
        </button>
        <button onClick={handleGenerate} disabled={isGenerating}
          style={{ flex: 2,
            background: isGenerating ? "var(--muted)" : "var(--dark-green)",
            color: "var(--beige)", border: "none", borderRadius: 12, padding: "13px",
            fontSize: 15, fontWeight: 700,
            cursor: isGenerating ? "not-allowed" : "pointer" }}>
          {isGenerating ? "⟳ Generating..." : "✦ Generate Designs"}
        </button>
      </div>
    </div>
  );
}
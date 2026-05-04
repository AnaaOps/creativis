"use client";
import { useDesignStore } from "@/store/designStore";

const FORMATS = [
  "Instagram Post 1080x1080","Instagram Story 1080x1920",
  "Facebook Ad 1200x628","Twitter Post 1200x675",
  "LinkedIn Banner 1584x396","YouTube Thumbnail 1280x720",
];
const SUGGESTIONS = [
  "Summer sale for a fashion brand targeting Gen Z",
  "Birthday post for my mother with cake and balloons",
  "New product launch for a tech startup",
  "Event promo for a music festival",
  "Brand awareness for a luxury watch",
];
const AUDIENCES = ["Gen Z","Millennials","Professionals","Parents","General"];

export default function StepPrompt() {
  const { prompt, setPrompt, format, setFormat,
    audience, setAudience, setWizardStep } = useDesignStore();

  return (
    <div>
      <div style={{ fontSize: 22, fontWeight: 800, color: "var(--dark-green)",
        marginBottom: 4 }}>Describe your design</div>
      <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 24 }}>
        Be specific — mention the occasion, brand, audience, and any visual elements.
      </div>

      <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)}
        placeholder='e.g. "Bold summer sale ad for a streetwear brand with neon colors targeting Gen Z"'
        rows={4} style={{ width: "100%", padding: "14px 16px",
          border: "2px solid rgba(10,51,35,0.12)", borderRadius: 12,
          fontSize: 15, resize: "none", fontFamily: "inherit",
          outline: "none", background: "#FAFAF2", color: "var(--dark-green)",
          boxSizing: "border-box", lineHeight: 1.6, marginBottom: 20,
          transition: "border 0.2s" }}
        onFocus={(e) => (e.target.style.borderColor = "var(--moss-green)")}
        onBlur={(e) => (e.target.style.borderColor = "rgba(10,51,35,0.12)")}
      />

      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)",
        textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
        Quick Ideas
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 24 }}>
        {SUGGESTIONS.map((s) => (
          <div key={s} onClick={() => setPrompt(s)}
            style={{ padding: "10px 14px", borderRadius: 10, cursor: "pointer",
              border: "1.5px solid " + (prompt === s ? "var(--moss-green)" : "rgba(10,51,35,0.1)"),
              background: prompt === s ? "rgba(131,153,88,0.1)" : "#FAFAF2",
              color: prompt === s ? "var(--dark-green)" : "var(--muted)",
              fontSize: 13, fontWeight: prompt === s ? 600 : 400,
              transition: "all 0.15s" }}>
            ↗ {s}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
        <div>
          <div style={lbl}>Format</div>
          <select value={format} onChange={(e) => setFormat(e.target.value)} style={sel}>
            {FORMATS.map((f) => <option key={f}>{f}</option>)}
          </select>
        </div>
        <div>
          <div style={lbl}>Target Audience</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {AUDIENCES.map((a) => (
              <div key={a} onClick={() => setAudience(a)}
                style={{ padding: "6px 12px", borderRadius: 20, cursor: "pointer",
                  fontSize: 12, fontWeight: audience === a ? 700 : 500,
                  border: "1.5px solid " + (audience === a ? "var(--dark-green)" : "rgba(10,51,35,0.15)"),
                  background: audience === a ? "var(--dark-green)" : "transparent",
                  color: audience === a ? "var(--beige)" : "var(--muted)",
                  transition: "all 0.15s" }}>
                {a}
              </div>
            ))}
          </div>
        </div>
      </div>

      <button onClick={() => setWizardStep(2)} disabled={!prompt.trim()}
        style={nextBtn(!prompt.trim())}>
        Next: Choose Style →
      </button>
    </div>
  );
}

const lbl: React.CSSProperties = {
  fontSize: 11, fontWeight: 700, color: "var(--muted)" as any,
  marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em",
};
const sel: React.CSSProperties = {
  width: "100%", padding: "10px 12px",
  border: "1.5px solid rgba(10,51,35,0.12)",
  borderRadius: 10, fontSize: 13, background: "#FAFAF2",
  outline: "none", cursor: "pointer", color: "var(--dark-green)" as any,
};
const nextBtn = (disabled: boolean): React.CSSProperties => ({
  width: "100%",
  background: disabled ? "rgba(10,51,35,0.12)" : "var(--dark-green)",
  color: disabled ? "var(--muted)" : "var(--beige)",
  border: "none", borderRadius: 12, padding: "15px",
  fontSize: 15, fontWeight: 700,
  cursor: disabled ? "not-allowed" : "pointer",
  transition: "all 0.2s",
});
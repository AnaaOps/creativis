"use client";
import { useDesignStore } from "@/store/designStore";

const STYLES = [
  { id: "Bold", icon: "⚡", desc: "High contrast, strong typography" },
  { id: "Minimal", icon: "◻", desc: "Clean, whitespace-forward" },
  { id: "Luxury", icon: "◆", desc: "Premium, sophisticated feel" },
  { id: "Playful", icon: "✿", desc: "Fun, colorful, energetic" },
  { id: "Corporate", icon: "▣", desc: "Professional, trustworthy" },
  { id: "Retro", icon: "◕", desc: "Vintage, nostalgic aesthetic" },
];

export default function StepStyle() {
  const { style, setStyle, setWizardStep } = useDesignStore();

  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 800, color: "#111", marginBottom: 6 }}>
        Choose a design style
      </div>
      <div style={{ fontSize: 14, color: "#888", marginBottom: 24 }}>
        This shapes the overall visual direction of your designs.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
        gap: 12, marginBottom: 32 }}>
        {STYLES.map((s) => (
          <div key={s.id} onClick={() => setStyle(s.id)}
            style={{ padding: "18px 14px", borderRadius: 12, cursor: "pointer",
              border: "2px solid " + (style === s.id ? "#6C47FF" : "#eee"),
              background: style === s.id ? "#EEE9FF" : "#fafafa",
              textAlign: "center", transition: "all 0.15s",
              transform: style === s.id ? "translateY(-2px)" : "none",
              boxShadow: style === s.id
                ? "0 4px 16px rgba(108,71,255,0.15)" : "none" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 700,
              color: style === s.id ? "#6C47FF" : "#333" }}>
              {s.id}
            </div>
            <div style={{ fontSize: 11, color: "#999", marginTop: 4, lineHeight: 1.4 }}>
              {s.desc}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setWizardStep(1)}
          style={backBtn}>← Back</button>
        <button onClick={() => setWizardStep(3)}
          style={fwdBtn}>Next: Pick Colors →</button>
      </div>
    </div>
  );
}

const backBtn: React.CSSProperties = {
  flex: 1, background: "#fff", color: "#6C47FF",
  border: "1.5px solid #6C47FF", borderRadius: 10, padding: "13px",
  fontSize: 14, fontWeight: 600, cursor: "pointer",
};
const fwdBtn: React.CSSProperties = {
  flex: 2, background: "#6C47FF", color: "#fff",
  border: "none", borderRadius: 10, padding: "13px",
  fontSize: 14, fontWeight: 700, cursor: "pointer",
};
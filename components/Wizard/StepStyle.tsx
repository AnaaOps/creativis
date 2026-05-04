"use client";
import { useDesignStore } from "@/store/designStore";

const STYLES = [
  { id: "Bold", icon: "⚡", desc: "High contrast & strong type" },
  { id: "Minimal", icon: "◻", desc: "Clean with whitespace" },
  { id: "Luxury", icon: "◆", desc: "Premium & sophisticated" },
  { id: "Playful", icon: "✿", desc: "Fun & colorful" },
  { id: "Corporate", icon: "▣", desc: "Professional & trustworthy" },
  { id: "Retro", icon: "◕", desc: "Vintage & nostalgic" },
];

export default function StepStyle() {
  const { style, setStyle, setWizardStep } = useDesignStore();

  return (
    <div>
      <div style={{ fontSize: 22, fontWeight: 800, color: "var(--dark-green)",
        marginBottom: 4 }}>Choose a design style</div>
      <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 28 }}>
        This shapes the overall visual direction of your designs.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
        gap: 12, marginBottom: 36 }}>
        {STYLES.map((s) => {
          const isSel = style === s.id;
          return (
            <div key={s.id} onClick={() => setStyle(s.id)}
              style={{ padding: "20px 14px", borderRadius: 14, cursor: "pointer",
                border: "2px solid " + (isSel ? "var(--dark-green)" : "rgba(10,51,35,0.1)"),
                background: isSel ? "var(--dark-green)" : "#FAFAF2",
                textAlign: "center", transition: "all 0.18s",
                transform: isSel ? "translateY(-3px)" : "none",
                boxShadow: isSel ? "0 6px 20px rgba(10,51,35,0.2)" : "none" }}>
              <div style={{ fontSize: 30, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700,
                color: isSel ? "var(--beige)" : "var(--dark-green)" }}>
                {s.id}
              </div>
              <div style={{ fontSize: 11, color: isSel ? "rgba(247,244,213,0.7)"
                : "var(--muted)", marginTop: 5, lineHeight: 1.4 }}>
                {s.desc}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setWizardStep(1)} style={backBtn}>← Back</button>
        <button onClick={() => setWizardStep(3)} style={fwdBtn}>
          Next: Pick Colors →
        </button>
      </div>
    </div>
  );
}

const backBtn: React.CSSProperties = {
  flex: 1, background: "transparent",
  color: "var(--dark-green)" as any,
  border: "2px solid var(--dark-green)" as any,
  borderRadius: 12, padding: "13px",
  fontSize: 14, fontWeight: 600, cursor: "pointer",
};
const fwdBtn: React.CSSProperties = {
  flex: 2, background: "var(--dark-green)" as any,
  color: "var(--beige)" as any,
  border: "none", borderRadius: 12, padding: "13px",
  fontSize: 14, fontWeight: 700, cursor: "pointer",
};
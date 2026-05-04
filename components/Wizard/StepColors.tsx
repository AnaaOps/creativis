"use client";
import { useDesignStore } from "@/store/designStore";

const PALETTES = [
  { name: "Dark Forest", bg: "#0A3323", text: "#F7F4D5", accent: "#839958" },
  { name: "Moss & Beige", bg: "#F7F4D5", text: "#0A3323", accent: "#839958" },
  { name: "Midnight Sea", bg: "#105666", text: "#F7F4D5", accent: "#D3968C" },
  { name: "Rosy Earth", bg: "#D3968C", text: "#0A3323", accent: "#F7F4D5" },
  { name: "Midnight", bg: "#0D0D0D", text: "#FFFFFF", accent: "#839958" },
  { name: "Ocean", bg: "#0A2342", text: "#FFFFFF", accent: "#00D4FF" },
  { name: "Sunset", bg: "#FF6B35", text: "#FFFFFF", accent: "#FFD700" },
  { name: "Rose", bg: "#FFF0F3", text: "#2D2D2D", accent: "#FF4D6D" },
  { name: "Electric", bg: "#2D1B69", text: "#FFFFFF", accent: "#C77DFF" },
  { name: "Neon", bg: "#050505", text: "#FFFFFF", accent: "#39FF14" },
  { name: "Teal", bg: "#0D3B3E", text: "#FFFFFF", accent: "#2EC4B6" },
  { name: "Cream", bg: "#FFFBF0", text: "#2D2D2D", accent: "#E8A62A" },
];

export default function StepColors() {
  const { selectedColors, setSelectedColors, setWizardStep } = useDesignStore();
  const cur = selectedColors || { background: "#0A3323", text: "#F7F4D5", accent: "#839958" };

  return (
    <div>
      <div style={{ fontSize: 22, fontWeight: 800, color: "var(--dark-green)",
        marginBottom: 4 }}>Pick a color palette</div>
      <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 24 }}>
        AI uses this as the primary color direction. You can change it later too.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)",
        gap: 10, marginBottom: 28 }}>
        {PALETTES.map((p) => {
          const isSel = selectedColors?.background === p.bg;
          return (
            <div key={p.name} onClick={() =>
              setSelectedColors({ background: p.bg, text: p.text, accent: p.accent })}
              style={{ borderRadius: 12, overflow: "hidden", cursor: "pointer",
                border: "2.5px solid " + (isSel ? "var(--dark-green)" : "transparent"),
                boxShadow: isSel ? "0 0 0 3px rgba(10,51,35,0.15)" : "none",
                transition: "all 0.15s" }}>
              <div style={{ background: p.bg, height: 56,
                display: "flex", alignItems: "center",
                justifyContent: "center", gap: 5 }}>
                {[p.bg, p.text, p.accent].map((c, i) => (
                  <div key={i} style={{ width: 13, height: 13, borderRadius: "50%",
                    background: c, border: "2px solid rgba(255,255,255,0.25)" }} />
                ))}
              </div>
              <div style={{ background: "#fff", padding: "5px 6px",
                textAlign: "center", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: "#333" }}>
                  {p.name}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)",
          textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
          Custom Colors
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { label: "Background", key: "background" },
            { label: "Text", key: "text" },
            { label: "Accent", key: "accent" },
          ].map(({ label, key }) => (
            <div key={key} style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 5 }}>
                {label}
              </div>
              <input type="color"
                value={(cur as Record<string, string>)[key]}
                onChange={(e) => setSelectedColors({ ...cur, [key]: e.target.value })}
                style={{ width: "100%", height: 40, border: "1.5px solid rgba(10,51,35,0.12)",
                  borderRadius: 10, cursor: "pointer", padding: 2 }} />
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setWizardStep(2)} style={backBtn}>← Back</button>
        <button onClick={() => setWizardStep(4)} style={fwdBtn}>
          Next: Generate →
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
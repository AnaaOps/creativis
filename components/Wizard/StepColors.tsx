"use client";
import { useDesignStore } from "@/store/designStore";

interface Palette {
  name: string;
  bg: string;
  text: string;
  accent: string;
}

const PALETTES: Palette[] = [
  { name: "Electric Purple", bg: "#2D1B69", text: "#FFFFFF", accent: "#C77DFF" },
  { name: "Midnight", bg: "#0D0D0D", text: "#FFFFFF", accent: "#6C47FF" },
  { name: "Ocean Blue", bg: "#0A2342", text: "#FFFFFF", accent: "#00D4FF" },
  { name: "Forest", bg: "#1B4332", text: "#FFFFFF", accent: "#52B788" },
  { name: "Sunset", bg: "#FF6B35", text: "#FFFFFF", accent: "#FFD700" },
  { name: "Rose Gold", bg: "#FFF0F3", text: "#2D2D2D", accent: "#FF4D6D" },
  { name: "Cream", bg: "#FFFBF0", text: "#2D2D2D", accent: "#E8A62A" },
  { name: "Teal", bg: "#0D3B3E", text: "#FFFFFF", accent: "#2EC4B6" },
  { name: "Neon Dark", bg: "#050505", text: "#FFFFFF", accent: "#39FF14" },
  { name: "Hot Pink", bg: "#FF006E", text: "#FFFFFF", accent: "#FFD700" },
  { name: "Slate", bg: "#1E293B", text: "#FFFFFF", accent: "#38BDF8" },
  { name: "Pure White", bg: "#FFFFFF", text: "#111111", accent: "#6C47FF" },
];

export default function StepColors() {
  const { selectedColors, setSelectedColors, setWizardStep } = useDesignStore();

  const current = selectedColors || { background: "#6C47FF", text: "#fff", accent: "#FFD700" };

  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 800, color: "#111", marginBottom: 6 }}>
        Pick a color palette
      </div>
      <div style={{ fontSize: 14, color: "#888", marginBottom: 24 }}>
        AI will use this as the primary color direction for your designs.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)",
        gap: 10, marginBottom: 28 }}>
        {PALETTES.map((p) => {
          const isSel = selectedColors?.background === p.bg;
          return (
            <div key={p.name} onClick={() => setSelectedColors({ background: p.bg, text: p.text, accent: p.accent })}
              style={{ borderRadius: 10, overflow: "hidden", cursor: "pointer",
                border: "2px solid " + (isSel ? "#6C47FF" : "transparent"),
                boxShadow: isSel ? "0 0 0 3px rgba(108,71,255,0.2)" : "none",
                transition: "all 0.15s" }}>
              <div style={{ background: p.bg, height: 52,
                display: "flex", alignItems: "center",
                justifyContent: "center", gap: 4 }}>
                {[p.bg, p.text, p.accent].map((c, i) => (
                  <div key={i} style={{ width: 12, height: 12, borderRadius: "50%",
                    background: c, border: "1.5px solid rgba(255,255,255,0.3)" }} />
                ))}
              </div>
              <div style={{ background: "#fff", padding: "5px 6px",
                borderTop: "1px solid #f0f0f0", textAlign: "center" }}>
                <div style={{ fontSize: 9, fontWeight: 600, color: "#333" }}>
                  {p.name}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#555",
          textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
          Or set custom colors
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { label: "Background", key: "background" },
            { label: "Text", key: "text" },
            { label: "Accent", key: "accent" },
          ].map(({ label, key }) => (
            <div key={key} style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "#999", marginBottom: 5 }}>{label}</div>
              <input type="color"
                value={(current as Record<string, string>)[key]}
                onChange={(e) => setSelectedColors({ ...current, [key]: e.target.value })}
                style={{ width: "100%", height: 38, border: "1px solid #eee",
                  borderRadius: 8, cursor: "pointer", padding: 2 }} />
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setWizardStep(2)}
          style={backBtn}>← Back</button>
        <button onClick={() => setWizardStep(4)}
          style={fwdBtn}>Next: Generate →</button>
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
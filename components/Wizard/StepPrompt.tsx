"use client";
import { useDesignStore } from "@/store/designStore";

const FORMATS = [
  "Instagram Post 1080x1080",
  "Instagram Story 1080x1920",
  "Facebook Ad 1200x628",
  "Twitter Post 1200x675",
  "LinkedIn Banner 1584x396",
  "YouTube Thumbnail 1280x720",
];
const SUGGESTIONS = [
  "Summer sale for a fashion brand targeting Gen Z",
  "Birthday post for my mother with cake and balloons",
  "New product launch for a tech startup",
  "Event promo for a music festival",
  "Brand awareness campaign for a luxury watch",
];
const AUDIENCES = ["Gen Z", "Millennials", "Professionals", "Parents", "General"];

export default function StepPrompt() {
  const { prompt, setPrompt, format, setFormat,
    audience, setAudience, setWizardStep } = useDesignStore();

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={label}>Describe your design</div>
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)}
          placeholder='e.g. "A bold Instagram ad for a summer sale targeting Gen Z"'
          rows={4} style={{ width: "100%", padding: "12px 14px",
            border: "1.5px solid #e0ddf5", borderRadius: 10, fontSize: 15,
            resize: "none", fontFamily: "sans-serif", outline: "none",
            background: "#fafafe", color: "#111", boxSizing: "border-box",
            lineHeight: 1.6 }} />
      </div>

      <div style={{ marginBottom: 24 }}>
        <div style={label}>Quick ideas</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {SUGGESTIONS.map((s) => (
            <div key={s} onClick={() => setPrompt(s)}
              style={{ padding: "9px 14px", borderRadius: 8, cursor: "pointer",
                border: "1px solid #e8e2ff",
                background: prompt === s ? "#EEE9FF" : "#f9f7ff",
                color: prompt === s ? "#6C47FF" : "#555", fontSize: 13,
                fontWeight: prompt === s ? 600 : 400, transition: "all 0.15s" }}>
              ↗ {s}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 16, marginBottom: 28 }}>
        <div>
          <div style={label}>Format</div>
          <select value={format} onChange={(e) => setFormat(e.target.value)}
            style={sel}>
            {FORMATS.map((f) => <option key={f}>{f}</option>)}
          </select>
        </div>
        <div>
          <div style={label}>Target Audience</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {AUDIENCES.map((a) => (
              <div key={a} onClick={() => setAudience(a)}
                style={{ padding: "6px 12px", borderRadius: 20, cursor: "pointer",
                  fontSize: 12, fontWeight: audience === a ? 700 : 400,
                  border: "1.5px solid " + (audience === a ? "#6C47FF" : "#ddd"),
                  background: audience === a ? "#EEE9FF" : "#fff",
                  color: audience === a ? "#6C47FF" : "#555" }}>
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

const label: React.CSSProperties = {
  fontSize: 12, fontWeight: 700, color: "#555",
  marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em",
};
const sel: React.CSSProperties = {
  width: "100%", padding: "9px 12px", border: "1px solid #e5e5e5",
  borderRadius: 8, fontSize: 13, background: "#fafafa",
  outline: "none", cursor: "pointer", color: "#111",
};
const nextBtn = (disabled: boolean): React.CSSProperties => ({
  width: "100%", background: disabled ? "#ccc" : "#6C47FF",
  color: "#fff", border: "none", borderRadius: 10, padding: "14px",
  fontSize: 15, fontWeight: 700, cursor: disabled ? "not-allowed" : "pointer",
  transition: "background 0.2s",
});
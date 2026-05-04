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

const STYLES = ["Bold", "Minimal", "Luxury", "Playful", "Corporate", "Retro"];
const AUDIENCES = ["Gen Z", "Millennials", "Professionals", "Parents", "Teens", "General"];

const SUGGESTIONS = [
  "Summer sale for a fashion brand",
  "New product launch for a tech startup",
  "Event promo for a music festival",
  "App download campaign for Gen Z",
  "Brand awareness for a luxury watch",
];

export default function Sidebar() {
  const { format, setFormat, style, setStyle, audience, setAudience, setPrompt } = useDesignStore();

  return (
    <div style={{
      width: 220, background: "#ffffff", borderRight: "1px solid #eeeeee",
      padding: "16px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 20,
    }}>
      {/* Logo */}
      <div style={{ fontWeight: 800, fontSize: 20, color: "#6C47FF", letterSpacing: -0.5 }}>
        ✦ Creativis
      </div>

      {/* Format */}
      <div>
        <div style={labelStyle}>Format</div>
        {FORMATS.map((f) => (
          <div key={f} onClick={() => setFormat(f)} style={{
            ...chipStyle,
            background: format === f ? "#EEE9FF" : "transparent",
            color: format === f ? "#6C47FF" : "#444",
            fontWeight: format === f ? 600 : 400,
            borderLeft: format === f ? "3px solid #6C47FF" : "3px solid transparent",
          }}>
            {f}
          </div>
        ))}
      </div>

      {/* Style */}
      <div>
        <div style={labelStyle}>Design Style</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {STYLES.map((s) => (
            <div key={s} onClick={() => setStyle(s)} style={{
              fontSize: 11, padding: "4px 10px", borderRadius: 20, cursor: "pointer",
              border: `1px solid ${style === s ? "#6C47FF" : "#ddd"}`,
              background: style === s ? "#EEE9FF" : "#fff",
              color: style === s ? "#6C47FF" : "#555",
              fontWeight: style === s ? 600 : 400,
            }}>
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* Audience */}
      <div>
        <div style={labelStyle}>Target Audience</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {AUDIENCES.map((a) => (
            <div key={a} onClick={() => setAudience(a)} style={{
              fontSize: 11, padding: "4px 10px", borderRadius: 20, cursor: "pointer",
              border: `1px solid ${audience === a ? "#6C47FF" : "#ddd"}`,
              background: audience === a ? "#EEE9FF" : "#fff",
              color: audience === a ? "#6C47FF" : "#555",
              fontWeight: audience === a ? 600 : 400,
            }}>
              {a}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Prompts */}
      <div>
        <div style={labelStyle}>Quick Ideas</div>
        {SUGGESTIONS.map((s) => (
          <div key={s} onClick={() => setPrompt(s)} style={{
            fontSize: 11, padding: "6px 8px", borderRadius: 6, cursor: "pointer",
            color: "#6C47FF", marginBottom: 4, background: "#f9f7ff",
            border: "1px solid #e8e2ff",
          }}>
            ↗ {s}
          </div>
        ))}
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  fontSize: 10, fontWeight: 700, color: "#999",
  textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8,
};

const chipStyle: React.CSSProperties = {
  fontSize: 12, padding: "6px 10px", borderRadius: 4,
  cursor: "pointer", marginBottom: 3, transition: "all 0.15s",
};
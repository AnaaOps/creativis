"use client";
import { useState } from "react";
import { useDesignStore } from "@/store/designStore";
import ImageSearch from "@/components/Canvas/ImageSearch";

const FONTS = ["Inter", "Playfair Display", "Space Grotesk", "Bebas Neue",
  "Montserrat", "Raleway", "Oswald", "Poppins"];
const LAYOUTS = ["centered", "left-aligned", "editorial", "split"];
const MOODS = ["bold", "minimal", "playful", "luxury", "corporate"];
const ELEMENTS = [
  { id: "badge", label: "🏷 Promo Badge", desc: "Add a sale or promo badge" },
  { id: "divider", label: "➖ Divider Line", desc: "Horizontal separator" },
  { id: "stars", label: "⭐ Star Rating", desc: "5-star rating display" },
  { id: "tag", label: "🔖 Label Tag", desc: "Custom label tag" },
  { id: "arrow", label: "→ Arrow", desc: "Direction arrow" },
  { id: "box", label: "⬜ Highlight Box", desc: "Accent box" },
];
const GRAPHICS = [
  { id: "circles", label: "⭕ Circles" },
  { id: "dots", label: "🔵 Dot Grid" },
  { id: "lines", label: "〰 Lines" },
  { id: "waves", label: "〜 Waves" },
];
const COLOR_PRESETS = [
  { name: "Ocean", bg: "#0A2342", text: "#FFFFFF", accent: "#00D4FF" },
  { name: "Sunset", bg: "#FF6B35", text: "#FFFFFF", accent: "#FFD700" },
  { name: "Forest", bg: "#1B4332", text: "#FFFFFF", accent: "#52B788" },
  { name: "Rose", bg: "#FFF0F3", text: "#2D2D2D", accent: "#FF4D6D" },
  { name: "Midnight", bg: "#0D0D0D", text: "#FFFFFF", accent: "#6C47FF" },
  { name: "Cream", bg: "#FFFBF0", text: "#2D2D2D", accent: "#E8A62A" },
  { name: "Purple", bg: "#2D1B69", text: "#FFFFFF", accent: "#C77DFF" },
  { name: "Teal", bg: "#0D3B3E", text: "#FFFFFF", accent: "#2EC4B6" },
];

export default function PropertyPanel() {
  const { variations, selectedId, updateSpec } = useDesignStore();
  const variation = variations.find((v) => v.id === selectedId);
  const [activeTab, setActiveTab] = useState("text");
  const [addedElements, setAddedElements] = useState<string[]>([]);

  if (!variation) {
    return (
      <div style={{ width: 260, background: "#fff", borderLeft: "1px solid #eee",
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", padding: 20 }}>
        <div style={{ fontSize: 32, marginBottom: 10 }}>✦</div>
        <div style={{ fontSize: 13, color: "#bbb", textAlign: "center" }}>
          Select a design to start editing
        </div>
      </div>
    );
  }

  const { spec, id } = variation;

  const tabs = [
    { id: "text", label: "Text" },
    { id: "colors", label: "Colors" },
    { id: "layout", label: "Layout" },
    { id: "images", label: "Images" },
    { id: "elements", label: "Elements" },
    { id: "graphics", label: "FX" },
  ];

  function handleImageUpload(key: string, previewId: string) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      updateSpec(id, { [key]: url } as any);
      const preview = document.getElementById(previewId) as HTMLImageElement;
      if (preview) { preview.src = url; preview.style.display = "block"; }
    };
  }

  return (
    <div style={{ width: 260, background: "#fff", borderLeft: "1px solid #eee",
      display: "flex", flexDirection: "column", overflow: "hidden", height: "100%" }}>

      {/* Header */}
      <div style={{ padding: "14px 16px", borderBottom: "1px solid #f0f0f0", flexShrink: 0 }}>
        <div style={{ fontWeight: 800, fontSize: 14, color: "#111" }}>Edit Design</div>
        <div style={{ fontSize: 11, color: "#999", marginTop: 2 }}>{variation.theme}</div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #f0f0f0",
        overflowX: "auto", flexShrink: 0 }}>
        {tabs.map((t) => (
          <div key={t.id} onClick={() => setActiveTab(t.id)} style={{
            flex: 1, padding: "9px 4px", textAlign: "center",
            fontSize: 10, fontWeight: activeTab === t.id ? 700 : 400,
            color: activeTab === t.id ? "#6C47FF" : "#888",
            borderBottom: activeTab === t.id ? "2px solid #6C47FF" : "2px solid transparent",
            cursor: "pointer", whiteSpace: "nowrap", minWidth: 36,
          }}>
            {t.label}
          </div>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>

        {/* TEXT */}
        {activeTab === "text" && (
          <div>
            {[
              { label: "Headline", key: "headline", value: spec?.headline, multi: false },
              { label: "Subtext", key: "subtext", value: spec?.subtext, multi: true },
              { label: "CTA Button", key: "cta", value: spec?.cta, multi: false },
            ].map(({ label, key, value, multi }) => (
              <div key={key} style={{ marginBottom: 13 }}>
                <div style={fieldLabel}>{label}</div>
                {multi ? (
                  <textarea defaultValue={value || ""}
                    onChange={(e) => updateSpec(id, { [key]: e.target.value } as any)}
                    rows={2} style={{ ...inputStyle, resize: "none" }} />
                ) : (
                  <input defaultValue={value || ""}
                    onChange={(e) => updateSpec(id, { [key]: e.target.value } as any)}
                    style={inputStyle} />
                )}
              </div>
            ))}
            <div style={{ marginBottom: 13 }}>
              <div style={fieldLabel}>Heading Font</div>
              <select onChange={(e) => updateSpec(id, {
                fontPairing: { ...spec?.fontPairing, heading: e.target.value }
              })} style={inputStyle}>
                {FONTS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <div style={fieldLabel}>Body Font</div>
              <select onChange={(e) => updateSpec(id, {
                fontPairing: { ...spec?.fontPairing, body: e.target.value }
              })} style={inputStyle}>
                {FONTS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
        )}

        {/* COLORS */}
        {activeTab === "colors" && (
          <div>
            <div style={{ marginBottom: 14 }}>
              <div style={fieldLabel}>Design Colors</div>
              {spec?.colors && Object.entries(spec.colors).map(([k, v]) => (
                <div key={k} style={{ display: "flex", alignItems: "center",
                  gap: 10, marginBottom: 10, padding: "8px 10px",
                  background: "#fafafa", borderRadius: 8, border: "1px solid #eee" }}>
                  <input type="color" defaultValue={v as string}
                    onChange={(e) => updateSpec(id, {
                      colors: { ...spec.colors, [k]: e.target.value }
                    })}
                    style={{ width: 32, height: 32, border: "none",
                      borderRadius: 6, cursor: "pointer", padding: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#333",
                      textTransform: "capitalize" }}>{k}</div>
                    <div style={{ fontSize: 10, color: "#aaa", fontFamily: "monospace" }}>
                      {v as string}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={fieldLabel}>Quick Palettes</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
              {COLOR_PRESETS.map((p) => (
                <div key={p.name} onClick={() => updateSpec(id, {
                  colors: { background: p.bg, text: p.text, accent: p.accent }
                })} style={{ padding: "9px 10px", borderRadius: 8, cursor: "pointer",
                  background: p.bg, border: "2px solid transparent",
                  transition: "border 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#6C47FF")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "transparent")}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: p.text }}>{p.name}</div>
                  <div style={{ display: "flex", gap: 3, marginTop: 4 }}>
                    {[p.bg, p.text, p.accent].map((c, i) => (
                      <div key={i} style={{ width: 12, height: 12, borderRadius: 3,
                        background: c, border: "1px solid rgba(255,255,255,0.3)" }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LAYOUT */}
        {activeTab === "layout" && (
          <div>
            <div style={{ marginBottom: 14 }}>
              <div style={fieldLabel}>Layout Style</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                {LAYOUTS.map((l) => (
                  <div key={l} onClick={() => updateSpec(id, { layout: l as any })}
                    style={{ padding: "9px 6px", borderRadius: 8, cursor: "pointer",
                      textAlign: "center",
                      border: `2px solid ${spec?.layout === l ? "#6C47FF" : "#eee"}`,
                      background: spec?.layout === l ? "#EEE9FF" : "#fafafa",
                      fontSize: 11, fontWeight: spec?.layout === l ? 700 : 400,
                      color: spec?.layout === l ? "#6C47FF" : "#555" }}>
                    {l}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={fieldLabel}>Mood</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {MOODS.map((m) => (
                  <div key={m} onClick={() => updateSpec(id, { mood: m as any })}
                    style={{ padding: "5px 11px", borderRadius: 20, cursor: "pointer",
                      border: `1.5px solid ${spec?.mood === m ? "#6C47FF" : "#ddd"}`,
                      background: spec?.mood === m ? "#EEE9FF" : "#fff",
                      fontSize: 11, fontWeight: spec?.mood === m ? 700 : 400,
                      color: spec?.mood === m ? "#6C47FF" : "#555" }}>
                    {m}
                  </div>
                ))}
              </div>
            </div>
            {spec?.keywords?.length > 0 && (
              <div>
                <div style={fieldLabel}>AI Keywords</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {spec.keywords.map((k: string) => (
                    <span key={k} style={{ fontSize: 11, padding: "3px 9px",
                      borderRadius: 10, background: "#f0eeff",
                      color: "#6C47FF", border: "1px solid #ddd9ff" }}>
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* IMAGES */}
        {activeTab === "images" && (
          <div>
            {/* Image search */}
            <ImageSearch onSelectImage={(url, type) => {
              if (type === "background") {
                updateSpec(id, { uploadedBackground: url } as any);
              } else {
                updateSpec(id, { uploadedElement: url } as any);
              }
            }} />

            <div style={{ height: 1, background: "#f0f0f0", margin: "14px 0" }} />

            {/* Manual upload */}
            <div style={fieldLabel}>Upload Your Own</div>
            {[
              { label: "🖼 Background", key: "uploadedBackground", pid: `bg-${id}` },
              { label: "✦ Brand Logo", key: "uploadedLogo", pid: `logo-${id}` },
              { label: "📦 Product Image", key: "uploadedProduct", pid: `prod-${id}` },
            ].map(({ label, key, pid }) => (
              <div key={key} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#333", marginBottom: 5 }}>
                  {label}
                </div>
                <label style={uploadBox}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#6C47FF")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#c5b8ff")}>
                  <input type="file" accept="image/*" style={{ display: "none" }}
                    onChange={handleImageUpload(key, pid)} />
                  <div style={{ fontSize: 11, color: "#6C47FF", fontWeight: 600 }}>
                    📁 Click to upload
                  </div>
                  <div style={{ fontSize: 10, color: "#aaa", marginTop: 2 }}>PNG, JPG, WEBP</div>
                </label>
                <img id={pid} style={{ display: "none", width: "100%", height: 55,
                  objectFit: "cover", borderRadius: 6, marginTop: 6,
                  border: "1px solid #eee" }} alt="" />
                {(spec as any)?.[key] && (
                  <button onClick={() => updateSpec(id, { [key]: null } as any)}
                    style={removeBtnStyle}>✕ Remove</button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ELEMENTS */}
        {activeTab === "elements" && (
          <div>
            <div style={fieldLabel}>Add Elements</div>
            {ELEMENTS.map((el) => (
              <div key={el.id} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "9px 11px", borderRadius: 8, marginBottom: 7,
                border: `1px solid ${addedElements.includes(el.id) ? "#c5b8ff" : "#eee"}`,
                background: addedElements.includes(el.id) ? "#f0eeff" : "#fafafa" }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{el.label}</div>
                  <div style={{ fontSize: 10, color: "#999" }}>{el.desc}</div>
                </div>
                <button onClick={() => setAddedElements((prev) =>
                  prev.includes(el.id) ? prev.filter((e) => e !== el.id) : [...prev, el.id]
                )} style={{
                  background: addedElements.includes(el.id) ? "#6C47FF" : "#fff",
                  color: addedElements.includes(el.id) ? "#fff" : "#6C47FF",
                  border: "1.5px solid #6C47FF", borderRadius: 6,
                  padding: "4px 9px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                  {addedElements.includes(el.id) ? "✓" : "+ Add"}
                </button>
              </div>
            ))}
            <div style={{ marginTop: 12 }}>
              <div style={fieldLabel}>Custom Text</div>
              <input placeholder="e.g. LIMITED TIME ONLY" style={inputStyle} />
              <button style={{ ...btnStyle, marginTop: 6 }}>+ Add Text</button>
            </div>
          </div>
        )}

        {/* GRAPHICS */}
        {activeTab === "graphics" && (
          <div>
            <div style={fieldLabel}>Background Pattern</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 14 }}>
              {GRAPHICS.map((g) => (
                <div key={g.id} style={{ padding: "11px", borderRadius: 8,
                  cursor: "pointer", border: "1.5px solid #eee",
                  textAlign: "center", fontSize: 12, fontWeight: 500,
                  background: "#fafafa", transition: "all 0.15s" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#6C47FF";
                    e.currentTarget.style.background = "#f0eeff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#eee";
                    e.currentTarget.style.background = "#fafafa";
                  }}>
                  {g.label}
                </div>
              ))}
            </div>
            <div style={fieldLabel}>Overlay Opacity</div>
            <input type="range" min="0" max="100" defaultValue="0"
              style={{ width: "100%", accentColor: "#6C47FF", marginBottom: 14 }} />
            <div style={fieldLabel}>Border</div>
            <div style={{ display: "flex", gap: 6 }}>
              {["None", "Thin", "Thick", "Pill"].map((b) => (
                <div key={b} style={{ flex: 1, padding: "6px 3px", textAlign: "center",
                  fontSize: 10, fontWeight: 500, borderRadius: 6, cursor: "pointer",
                  border: "1.5px solid #eee", background: "#fafafa",
                  transition: "all 0.15s" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#6C47FF";
                    e.currentTarget.style.background = "#f0eeff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#eee";
                    e.currentTarget.style.background = "#fafafa";
                  }}>
                  {b}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Export */}
      <div style={{ padding: 12, borderTop: "1px solid #f0f0f0",
        display: "flex", flexDirection: "column", gap: 7, flexShrink: 0 }}>
        <button onClick={() => {
          const json = JSON.stringify(spec, null, 2);
          const blob = new Blob([json], { type: "application/json" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `design-${variation.theme}.json`;
          a.click();
        }} style={btnStyle}>↓ Export JSON</button>

        <button onClick={() => {
          const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
<style>*{margin:0;padding:0;box-sizing:border-box}
body{display:flex;align-items:center;justify-content:center;min-height:100vh;background:#111}
.card{width:600px;height:600px;background:${spec?.colors?.background};
display:flex;flex-direction:column;align-items:center;justify-content:center;
text-align:center;padding:60px;position:relative;overflow:hidden}
h1{color:${spec?.colors?.text};font-size:52px;font-weight:900;margin:0 0 16px;line-height:1.15;font-family:Arial Black,sans-serif}
p{color:${spec?.colors?.text};font-size:20px;opacity:0.82;margin:0 0 30px;line-height:1.55;font-family:Arial,sans-serif}
.cta{background:${spec?.colors?.accent};color:${isLightColor(spec?.colors?.accent) ? "#111" : "#fff"};
font-size:18px;font-weight:800;padding:14px 38px;border-radius:40px;display:inline-block;font-family:Arial,sans-serif}
</style></head><body><div class="card">
<h1>${spec?.headline}</h1><p>${spec?.subtext}</p>
<div class="cta">${spec?.cta} →</div>
</div></body></html>`;
          const blob = new Blob([html], { type: "text/html" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `design-${variation.theme}.html`;
          a.click();
        }} style={{ ...btnStyle, background: "#6C47FF", color: "#fff", border: "none" }}>
          ↓ Export HTML
        </button>
      </div>
    </div>
  );
}

function isLightColor(hex: string): boolean {
  try {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 128;
  } catch { return false; }
}

const fieldLabel: React.CSSProperties = {
  fontSize: 10, fontWeight: 700, color: "#999",
  textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6,
};
const inputStyle: React.CSSProperties = {
  width: "100%", padding: "8px 10px", border: "1px solid #e5e5e5",
  borderRadius: 8, fontSize: 12, fontFamily: "sans-serif",
  outline: "none", boxSizing: "border-box", background: "#fafafa", color: "#111",
};
const btnStyle: React.CSSProperties = {
  width: "100%", background: "#fff", color: "#6C47FF",
  border: "1.5px solid #6C47FF", borderRadius: 8, padding: "9px",
  fontSize: 12, fontWeight: 700, cursor: "pointer",
};
const uploadBox: React.CSSProperties = {
  display: "flex", flexDirection: "column", alignItems: "center",
  justifyContent: "center", padding: "12px", borderRadius: 9,
  border: "2px dashed #c5b8ff", background: "#f9f7ff",
  cursor: "pointer", transition: "border 0.15s",
};
const removeBtnStyle: React.CSSProperties = {
  marginTop: 5, width: "100%", background: "#fff5f5",
  color: "#cc2222", border: "1px solid #ffcccc",
  borderRadius: 6, padding: "4px", fontSize: 11,
  fontWeight: 600, cursor: "pointer",
};
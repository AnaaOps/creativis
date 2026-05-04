"use client";
import { useDesignStore } from "@/store/designStore";
import dynamic from "next/dynamic";

const FabricCanvas = dynamic(() => import("./FabricCanvas"), {
  ssr: false,
  loading: () => (
    <div style={{ width: 520, height: 520, background: "#f0eeff",
      borderRadius: 12, display: "flex", alignItems: "center",
      justifyContent: "center", color: "#6C47FF", fontSize: 14, fontWeight: 600 }}>
      Loading canvas...
    </div>
  ),
});

const OCCASION_EMOJIS: Record<string, string> = {
  birthday: "🎂 🎈 🎉",
  wedding: "💍 💐 🌹",
  sale: "🏷️ 💰 ✨",
  festival: "🎊 🎆 ✨",
  launch: "🚀 ⭐ 💫",
  general: "",
};

const LAYOUT_STYLES: Record<string, any> = {
  centered: { alignItems: "center", justifyContent: "center", textAlign: "center" },
  "left-aligned": { alignItems: "flex-start", justifyContent: "center", textAlign: "left" },
  editorial: { alignItems: "flex-start", justifyContent: "flex-end", textAlign: "left" },
  split: { alignItems: "center", justifyContent: "space-between", textAlign: "left" },
  bold: { alignItems: "center", justifyContent: "center", textAlign: "center" },
};

export default function DesignGrid({ variations }: { variations: any[] }) {
  const { selectedId, selectVariation } = useDesignStore();
  if (variations.length === 0) return null;

  const selectedVariation = variations.find((v) => v.id === selectedId);

  return (
    <div>
      {/* Selected design — Fabric canvas editor */}
      {selectedVariation && (
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <span style={{ background: "#EEE9FF", color: "#6C47FF",
              padding: "3px 10px", borderRadius: 10, fontSize: 12, fontWeight: 700 }}>
              ✦ Editing: {selectedVariation.theme}
            </span>
            <span style={{ fontSize: 11, color: "#999" }}>
              Click to select • Drag to move • Double-click text to edit
            </span>
          </div>
          <FabricCanvas spec={selectedVariation.spec} width={520} height={520} />
        </div>
      )}

      {/* Variations grid */}
      <div style={{ fontSize: 10, fontWeight: 700, color: "#aaa",
        textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>
        All Variations — click to select and edit
      </div>
      <div style={{ display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 16 }}>
        {variations.map((v) => (
          <DesignCard key={v.id} variation={v}
            isSelected={v.id === selectedId}
            onClick={() => selectVariation(v.id)} />
        ))}
      </div>
    </div>
  );
}

function DesignCard({ variation, isSelected, onClick }: any) {
  const { spec, theme } = variation;
  const bg = spec?.colors?.background || "#6C47FF";
  const textColor = spec?.colors?.text || "#fff";
  const accent = spec?.colors?.accent || "#FFD700";
  const layout = spec?.layout || "centered";
  const layoutStyle = LAYOUT_STYLES[layout] || LAYOUT_STYLES.centered;
  const occasionEmoji = OCCASION_EMOJIS[spec?.occasion] || "";

  return (
    <div onClick={onClick} style={{
      borderRadius: 14, overflow: "hidden", cursor: "pointer",
      border: isSelected ? "3px solid #6C47FF" : "3px solid transparent",
      boxShadow: isSelected
        ? "0 0 0 4px rgba(108,71,255,0.2), 0 8px 30px rgba(0,0,0,0.12)"
        : "0 2px 16px rgba(0,0,0,0.08)",
      transform: isSelected ? "translateY(-3px)" : "none",
      transition: "all 0.2s",
    }}>

      {/* Preview */}
      <div style={{ background: bg, minHeight: 200, padding: "22px 18px",
        display: "flex", flexDirection: "column",
        position: "relative", overflow: "hidden", ...layoutStyle }}>

        {/* Uploaded background */}
        {spec?.uploadedBackground && (
          <img src={spec.uploadedBackground} alt="" style={{
            position: "absolute", inset: 0, width: "100%",
            height: "100%", objectFit: "cover", opacity: 0.3,
          }} />
        )}

        {/* Decorative circle */}
        <div style={{ position: "absolute", top: -40, right: -40,
          width: 140, height: 140, borderRadius: "50%",
          background: "rgba(255,255,255,0.06)", pointerEvents: "none" }} />

        {/* Occasion emoji */}
        {occasionEmoji && (
          <div style={{ position: "absolute", top: 8, right: 8,
            fontSize: 13, zIndex: 2, letterSpacing: 2 }}>
            {occasionEmoji}
          </div>
        )}

        <div style={{ position: "relative", zIndex: 1,
          display: "flex", flexDirection: "column", width: "100%", ...layoutStyle }}>

          {/* Mood */}
          <div style={{ fontSize: 8, fontWeight: 700, color: textColor,
            opacity: 0.55, textTransform: "uppercase", letterSpacing: "0.12em",
            marginBottom: 8, background: "rgba(255,255,255,0.12)",
            padding: "2px 7px", borderRadius: 20, display: "inline-block",
            alignSelf: layout === "centered" ? "center" : "flex-start" }}>
            {spec?.mood}
          </div>

          {/* Headline */}
          <div style={{ fontSize: 20, fontWeight: 900, color: textColor,
            marginBottom: 6, lineHeight: 1.2 }}>
            {spec?.headline || "Your Headline"}
          </div>

          {/* Subtext */}
          <div style={{ fontSize: 11, color: textColor, opacity: 0.78,
            marginBottom: 14, lineHeight: 1.5, maxWidth: 220 }}>
            {spec?.subtext || "Supporting text here"}
          </div>

          {/* CTA */}
          <div style={{
            background: accent,
            color: isLightColor(accent) ? "#111" : "#fff",
            fontSize: 10, fontWeight: 800, padding: "7px 16px",
            borderRadius: 25, display: "inline-block",
            alignSelf: layout === "centered" ? "center" : "flex-start",
          }}>
            {spec?.cta || "Get Started"} →
          </div>

          {/* Visual elements */}
          {spec?.visualElements?.length > 0 && (
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 10 }}>
              {spec.visualElements.slice(0, 3).map((el: string, i: number) => (
                <span key={i} style={{ fontSize: 9, padding: "2px 7px",
                  borderRadius: 10, background: "rgba(255,255,255,0.15)",
                  color: textColor, opacity: 0.8 }}>
                  {el}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: "#fff", padding: "9px 14px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        borderTop: "1px solid #f0f0f0" }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#333" }}>{theme}</span>
        <div style={{ display: "flex", gap: 5 }}>
          <span style={{ fontSize: 9, background: "#EEE9FF", color: "#6C47FF",
            padding: "2px 7px", borderRadius: 10, fontWeight: 600 }}>
            {spec?.layout || "centered"}
          </span>
          <span style={{ fontSize: 9, background: "#f5f5f5", color: "#666",
            padding: "2px 7px", borderRadius: 10 }}>
            {spec?.mood || "bold"}
          </span>
        </div>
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
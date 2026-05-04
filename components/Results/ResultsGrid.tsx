"use client";
import { useDesignStore, DesignVariation } from "@/store/designStore";

const OCCASION_EMOJIS: Record<string, string> = {
  birthday: "🎂🎈", wedding: "💍💐", sale: "🏷️💰",
  festival: "🎊🎆", launch: "🚀⭐", general: "",
};

function isLight(hex: string) {
  try {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return (r*299+g*587+b*114)/1000 > 128;
  } catch { return false; }
}

export default function ResultsGrid() {
  const { variations, selectedId, selectVariation,
    setVariations, prompt, format, style, audience, setError } = useDesignStore();

  async function remixVariation(variation: DesignVariation) {
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, format, style, audience }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      if (data.variations?.[0]) {
        setVariations(variations.map((v) =>
          v.id === variation.id
            ? { ...data.variations[0], id: variation.id, theme: variation.theme }
            : v
        ));
      }
    } catch (err: any) { setError(err.message); }
  }

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center",
        justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#111" }}>Your Designs</div>
          <div style={{ fontSize: 13, color: "#999", marginTop: 2 }}>
            {variations.length} variations • Click to select and edit
          </div>
        </div>
      </div>

      <div style={{ display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 18 }}>
        {variations.map((v) => (
          <VariationCard key={v.id} variation={v}
            isSelected={v.id === selectedId}
            onSelect={() => selectVariation(v.id)}
            onRemix={() => remixVariation(v)} />
        ))}
      </div>
    </div>
  );
}

function VariationCard({ variation, isSelected, onSelect, onRemix }: {
  variation: DesignVariation;
  isSelected: boolean;
  onSelect: () => void;
  onRemix: () => void;
}) {
  const { spec, theme } = variation;
  const bg = spec?.colors?.background || "#6C47FF";
  const textColor = spec?.colors?.text || "#fff";
  const accent = spec?.colors?.accent || "#FFD700";
  const isLeft = spec?.layout === "left-aligned" || spec?.layout === "editorial";
  const emoji = OCCASION_EMOJIS[spec?.occasion || ""] || "";

  function downloadDesign() {
    const html = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;overflow:hidden;
background:${bg};
display:flex;flex-direction:column;
align-items:${isLeft ? "flex-start" : "center"};
justify-content:center;
text-align:${isLeft ? "left" : "center"};
padding:80px;font-family:'Arial Black',Arial,sans-serif;position:relative}
.circle{position:absolute;top:-120px;right:-120px;width:480px;height:480px;
border-radius:50%;background:rgba(255,255,255,0.06);pointer-events:none}
.mood{font-size:14px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;
color:${textColor};opacity:.55;margin-bottom:24px;
background:rgba(255,255,255,.1);padding:6px 16px;
border-radius:30px;display:inline-block}
h1{font-size:72px;font-weight:900;color:${textColor};
line-height:1.1;margin-bottom:24px;letter-spacing:-1px}
p{font-size:28px;color:${textColor};opacity:.8;margin-bottom:48px;
line-height:1.5;font-family:Arial,sans-serif;font-weight:400}
.cta{background:${accent};
color:${isLight(accent) ? "#111" : "#fff"};
font-size:24px;font-weight:800;padding:20px 50px;
border-radius:50px;display:inline-block}
.keywords{display:flex;gap:10px;margin-top:40px;
flex-wrap:wrap;
justify-content:${isLeft ? "flex-start" : "center"}}
.kw{font-size:14px;padding:6px 14px;border-radius:20px;
background:rgba(255,255,255,.12);color:${textColor};opacity:.6}
</style></head>
<body>
<div class="circle"></div>
<div class="mood">${spec?.mood || "bold"}</div>
<h1>${spec?.headline || "Your Headline"}</h1>
<p>${spec?.subtext || ""}</p>
<div class="cta">${spec?.cta || "Get Started"} →</div>
${spec?.keywords?.length ? `<div class="keywords">${spec.keywords.slice(0,3).map(k => `<span class="kw">${k}</span>`).join("")}</div>` : ""}
</body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `creativis-${theme.replace(/\s/g,"-").toLowerCase()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  }

  return (
    <div style={{ borderRadius: 16, overflow: "hidden",
      border: "3px solid " + (isSelected ? "#6C47FF" : "transparent"),
      boxShadow: isSelected
        ? "0 0 0 4px rgba(108,71,255,0.15),0 8px 30px rgba(0,0,0,0.12)"
        : "0 2px 16px rgba(0,0,0,0.08)",
      transform: isSelected ? "translateY(-3px)" : "none",
      transition: "all 0.2s", background: "#fff" }}>

      <div onClick={onSelect} style={{ background: bg, minHeight: 220,
        padding: "28px 22px", display: "flex", flexDirection: "column",
        alignItems: isLeft ? "flex-start" : "center",
        justifyContent: "center",
        textAlign: isLeft ? "left" : "center",
        position: "relative", overflow: "hidden", cursor: "pointer" }}>

        {spec?.uploadedBackground && (
          <img src={spec.uploadedBackground} alt="" style={{
            position: "absolute", inset: 0, width: "100%",
            height: "100%", objectFit: "cover", opacity: 0.3 }} />
        )}
        <div style={{ position: "absolute", top: -40, right: -40,
          width: 140, height: 140, borderRadius: "50%",
          background: "rgba(255,255,255,0.06)", pointerEvents: "none" }} />
        {emoji && (
          <div style={{ position: "absolute", top: 10, right: 10,
            fontSize: 16, zIndex: 2 }}>{emoji}</div>
        )}

        <div style={{ position: "relative", zIndex: 1, display: "flex",
          flexDirection: "column", width: "100%",
          alignItems: isLeft ? "flex-start" : "center" }}>
          <div style={{ fontSize: 8, fontWeight: 700, color: textColor,
            opacity: 0.55, textTransform: "uppercase", letterSpacing: "0.12em",
            marginBottom: 10, background: "rgba(255,255,255,0.12)",
            padding: "2px 8px", borderRadius: 20, display: "inline-block" }}>
            {spec?.mood}
          </div>
          <div style={{ fontSize: 22, fontWeight: 900, color: textColor,
            marginBottom: 7, lineHeight: 1.2 }}>
            {spec?.headline || "Your Headline"}
          </div>
          <div style={{ fontSize: 12, color: textColor, opacity: 0.75,
            marginBottom: 16, lineHeight: 1.5, maxWidth: 240 }}>
            {spec?.subtext || ""}
          </div>
          <div style={{ background: accent,
            color: isLight(accent) ? "#111" : "#fff",
            fontSize: 11, fontWeight: 800, padding: "8px 18px",
            borderRadius: 25, display: "inline-block" }}>
            {spec?.cta || "Get Started"} →
          </div>
          {spec?.visualElements && spec.visualElements.length > 0 && (
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 10 }}>
              {spec.visualElements.slice(0,3).map((el: string, i: number) => (
                <span key={i} style={{ fontSize: 9, padding: "2px 7px",
                  borderRadius: 10, background: "rgba(255,255,255,0.15)",
                  color: textColor, opacity: 0.8 }}>{el}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={{ padding: "10px 12px", borderTop: "1px solid #f0f0f0" }}>
        <div style={{ display: "flex", justifyContent: "space-between",
          alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#333" }}>{theme}</span>
          <div style={{ display: "flex", gap: 4 }}>
            <span style={{ fontSize: 9, background: "#EEE9FF", color: "#6C47FF",
              padding: "2px 7px", borderRadius: 10, fontWeight: 600 }}>
              {spec?.layout}
            </span>
            <span style={{ fontSize: 9, background: "#f5f5f5", color: "#666",
              padding: "2px 7px", borderRadius: 10 }}>
              {spec?.mood}
            </span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={onSelect}
            style={{ flex: 2, background: isSelected ? "#6C47FF" : "#EEE9FF",
              color: isSelected ? "#fff" : "#6C47FF", border: "none",
              borderRadius: 7, padding: "7px 10px",
              fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
            {isSelected ? "✓ Editing" : "Edit"}
          </button>
          <button onClick={onRemix}
            style={{ flex: 1, background: "#fff", color: "#6C47FF",
              border: "1.5px solid #6C47FF", borderRadius: 7,
              padding: "7px 8px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
            ⟳ Remix
          </button>
          <button onClick={downloadDesign}
            style={{ flex: 1, background: "#0D0D0D", color: "#fff",
              border: "none", borderRadius: 7, padding: "7px 8px",
              fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
            ↓
          </button>
        </div>
      </div>
    </div>
  );
}
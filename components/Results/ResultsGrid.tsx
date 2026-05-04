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

async function downloadAsPNG(variation: DesignVariation) {
  const { spec, theme } = variation;
  const bg = spec?.colors?.background || "#0A3323";
  const textColor = spec?.colors?.text || "#F7F4D5";
  const accent = spec?.colors?.accent || "#839958";
  const isLeft = spec?.layout === "left-aligned";

  // Create offscreen canvas
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext("2d")!;

  // Background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1080);

  // Decorative circle
  ctx.beginPath();
  ctx.arc(1080 * 0.85, -80, 420, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(-60, 1080 * 0.75, 260, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.04)";
  ctx.fill();

  const cx = isLeft ? 80 : 540;
  const align = isLeft ? "left" : "center";

  // Mood badge
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  const moodText = (spec?.mood || "bold").toUpperCase();
  ctx.font = "bold 22px Arial";
  const moodW = ctx.measureText(moodText).width + 40;
  const moodX = isLeft ? 80 : (1080 - moodW) / 2;
  roundRect(ctx, moodX, 220, moodW, 36, 18);
  ctx.fill();
  ctx.fillStyle = textColor;
  ctx.globalAlpha = 0.55;
  ctx.textAlign = align;
  ctx.fillText(moodText, cx, 245);
  ctx.globalAlpha = 1;

  // Headline
  ctx.fillStyle = textColor;
  ctx.font = "900 80px Arial Black, Arial";
  ctx.textAlign = align;
  wrapText(ctx, spec?.headline || "Your Headline", cx, 380, 900, 95);

  // Subtext
  ctx.font = "400 32px Arial";
  ctx.globalAlpha = 0.8;
  wrapText(ctx, spec?.subtext || "", cx, 540, 860, 44);
  ctx.globalAlpha = 1;

  // CTA button
  const ctaText = (spec?.cta || "Get Started") + " →";
  ctx.font = "800 28px Arial";
  const ctaW = ctx.measureText(ctaText).width + 80;
  const ctaH = 70;
  const ctaX = isLeft ? 80 : (1080 - ctaW) / 2;
  const ctaY = 680;
  ctx.fillStyle = accent;
  roundRect(ctx, ctaX, ctaY, ctaW, ctaH, 35);
  ctx.fill();
  ctx.fillStyle = isLight(accent) ? "#111111" : "#FFFFFF";
  ctx.textAlign = "center";
  ctx.fillText(ctaText, ctaX + ctaW / 2, ctaY + 45);

  // Keywords
  if (spec?.keywords?.length) {
    ctx.font = "500 20px Arial";
    ctx.textAlign = isLeft ? "left" : "center";
    ctx.fillStyle = textColor;
    ctx.globalAlpha = 0.5;
    const kws = spec.keywords.slice(0, 3).join("   •   ");
    ctx.fillText(kws, cx, 830);
    ctx.globalAlpha = 1;
  }

  // Download
  const link = document.createElement("a");
  link.download = `creativis-${theme.replace(/\s/g,"-").toLowerCase()}.png`;
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number,
  w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(ctx: CanvasRenderingContext2D, text: string,
  x: number, y: number, maxW: number, lineH: number) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  for (const word of words) {
    const test = line + word + " ";
    if (ctx.measureText(test).width > maxW && line !== "") {
      ctx.fillText(line.trim(), x, currentY);
      line = word + " ";
      currentY += lineH;
    } else { line = test; }
  }
  ctx.fillText(line.trim(), x, currentY);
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
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 24, fontWeight: 900, color: "var(--dark-green)" }}>
          Your Designs
        </div>
        <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>
          {variations.length} variations generated • Click to select and edit
        </div>
      </div>

      <div style={{ display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: 20 }}>
        {variations.map((v) => (
          <VariationCard key={v.id} variation={v}
            isSelected={v.id === selectedId}
            onSelect={() => selectVariation(v.id)}
            onRemix={() => remixVariation(v)}
            onDownload={() => downloadAsPNG(v)} />
        ))}
      </div>
    </div>
  );
}

function VariationCard({ variation, isSelected, onSelect, onRemix, onDownload }: {
  variation: DesignVariation;
  isSelected: boolean;
  onSelect: () => void;
  onRemix: () => void;
  onDownload: () => void;
}) {
  const { spec, theme } = variation;
  const bg = spec?.colors?.background || "#0A3323";
  const textColor = spec?.colors?.text || "#F7F4D5";
  const accent = spec?.colors?.accent || "#839958";
  const isLeft = spec?.layout === "left-aligned" || spec?.layout === "editorial";
  const emoji = OCCASION_EMOJIS[spec?.occasion || ""] || "";

  return (
    <div style={{ borderRadius: 18, overflow: "hidden",
      border: "2.5px solid " + (isSelected ? "var(--dark-green)" : "transparent"),
      boxShadow: isSelected
        ? "0 0 0 4px rgba(10,51,35,0.12), 0 10px 32px rgba(10,51,35,0.15)"
        : "0 2px 16px rgba(10,51,35,0.08)",
      transform: isSelected ? "translateY(-4px)" : "none",
      transition: "all 0.22s", background: "#fff" }}>

      {/* Design preview */}
      <div onClick={onSelect} style={{ background: bg, minHeight: 230,
        padding: "28px 22px", display: "flex", flexDirection: "column",
        alignItems: isLeft ? "flex-start" : "center",
        justifyContent: "center",
        textAlign: isLeft ? "left" : "center",
        position: "relative", overflow: "hidden", cursor: "pointer" }}>

        {spec?.uploadedBackground && (
          <img src={spec.uploadedBackground} alt="" style={{
            position: "absolute", inset: 0, width: "100%",
            height: "100%", objectFit: "cover", opacity: 0.28 }} />
        )}

        <div style={{ position: "absolute", top: -50, right: -50,
          width: 160, height: 160, borderRadius: "50%",
          background: "rgba(255,255,255,0.06)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -30, left: -30,
          width: 100, height: 100, borderRadius: "50%",
          background: "rgba(255,255,255,0.04)", pointerEvents: "none" }} />

        {emoji && (
          <div style={{ position: "absolute", top: 10, right: 12,
            fontSize: 15, zIndex: 2 }}>{emoji}</div>
        )}

        <div style={{ position: "relative", zIndex: 1, display: "flex",
          flexDirection: "column", width: "100%",
          alignItems: isLeft ? "flex-start" : "center" }}>

          <div style={{ fontSize: 9, fontWeight: 700, color: textColor,
            opacity: 0.55, textTransform: "uppercase", letterSpacing: "0.14em",
            marginBottom: 10, background: "rgba(255,255,255,0.12)",
            padding: "3px 9px", borderRadius: 20, display: "inline-block" }}>
            {spec?.mood}
          </div>

          <div style={{ fontSize: 22, fontWeight: 900, color: textColor,
            marginBottom: 7, lineHeight: 1.2 }}>
            {spec?.headline || "Your Headline"}
          </div>

          <div style={{ fontSize: 12, color: textColor, opacity: 0.75,
            marginBottom: 16, lineHeight: 1.55, maxWidth: 240 }}>
            {spec?.subtext || ""}
          </div>

          <div style={{ background: accent,
            color: isLight(accent) ? "#111" : "#fff",
            fontSize: 11, fontWeight: 800, padding: "8px 18px",
            borderRadius: 25, display: "inline-block" }}>
            {spec?.cta || "Get Started"} →
          </div>

          {spec?.visualElements && spec.visualElements.length > 0 && (
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 12 }}>
              {spec.visualElements.slice(0,3).map((el: string, i: number) => (
                <span key={i} style={{ fontSize: 9, padding: "2px 7px",
                  borderRadius: 10, background: "rgba(255,255,255,0.15)",
                  color: textColor, opacity: 0.8 }}>{el}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card footer */}
      <div style={{ padding: "12px 14px",
        borderTop: "1px solid rgba(10,51,35,0.07)",
        background: "#FAFAF2" }}>
        <div style={{ display: "flex", justifyContent: "space-between",
          alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 700,
            color: "var(--dark-green)" }}>{theme}</span>
          <div style={{ display: "flex", gap: 4 }}>
            <span style={{ fontSize: 9, background: "rgba(10,51,35,0.08)",
              color: "var(--moss-green)", padding: "2px 7px",
              borderRadius: 10, fontWeight: 600 }}>
              {spec?.layout}
            </span>
            <span style={{ fontSize: 9, background: "rgba(10,51,35,0.06)",
              color: "var(--muted)", padding: "2px 7px", borderRadius: 10 }}>
              {spec?.mood}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={onSelect}
            style={{ flex: 2,
              background: isSelected ? "var(--dark-green)" : "rgba(10,51,35,0.08)",
              color: isSelected ? "var(--beige)" : "var(--dark-green)",
              border: "none", borderRadius: 8, padding: "8px 10px",
              fontSize: 11, fontWeight: 700, cursor: "pointer",
              transition: "all 0.15s" }}>
            {isSelected ? "✓ Editing" : "Edit"}
          </button>
          <button onClick={onRemix}
            style={{ flex: 1, background: "transparent",
              color: "var(--moss-green)",
              border: "1.5px solid var(--moss-green)", borderRadius: 8,
              padding: "8px 8px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
            ⟳ Remix
          </button>
          <button onClick={onDownload}
            style={{ flex: 1, background: "var(--dark-green)",
              color: "var(--beige)", border: "none", borderRadius: 8,
              padding: "8px 8px", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
            ↓ PNG
          </button>
        </div>
      </div>
    </div>
  );
}
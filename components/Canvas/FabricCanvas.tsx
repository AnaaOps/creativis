"use client";
import { useEffect, useRef, useState } from "react";

interface Props {
  spec: any;
  width?: number;
  height?: number;
  onCanvasReady?: (canvas: any) => void;
}

export default function FabricCanvas({ spec, width = 520, height = 520, onCanvasReady }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<any>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const { fabric } = await import("fabric");
        if (!canvasRef.current || fabricRef.current) return;
        const canvas = new (fabric as any).Canvas(canvasRef.current, {
          width, height,
          backgroundColor: spec?.colors?.background || "#6C47FF",
          preserveObjectStacking: true,
        });
        fabricRef.current = canvas;
        onCanvasReady?.(canvas);
        await renderDesign(fabric, canvas, spec, width, height);
        setLoaded(true);
      } catch (e) {
        console.error("Fabric init error:", e);
      }
    }
    init();
    return () => {
      if (fabricRef.current) {
        fabricRef.current.dispose();
        fabricRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!fabricRef.current || !loaded) return;
    async function update() {
      const { fabric } = await import("fabric");
      await renderDesign(fabric, fabricRef.current, spec, width, height);
    }
    update();
  }, [spec, loaded]);

  return (
    <div style={{ borderRadius: 12, overflow: "hidden",
      boxShadow: "0 8px 40px rgba(0,0,0,0.15)", display: "inline-block" }}>
      <canvas ref={canvasRef} />
    </div>
  );
}

async function renderDesign(fabric: any, canvas: any, spec: any, W: number, H: number) {
  if (!canvas) return;
  canvas.clear();
  canvas.setBackgroundColor(spec?.colors?.background || "#6C47FF", () => {});

  const textColor = spec?.colors?.text || "#ffffff";
  const accent = spec?.colors?.accent || "#FFD700";
  const isCenter = !spec?.layout || spec.layout === "centered" || spec.layout === "bold";
  const isLeft = spec?.layout === "left-aligned" || spec?.layout === "editorial";

  const textLeft = isCenter ? W / 2 : 50;
  const textOrigin = isCenter ? "center" : "left";

  // Decorative circles
  const c1 = new fabric.Circle({
    radius: H * 0.32, left: W * 0.58, top: -H * 0.18,
    fill: "rgba(255,255,255,0.07)", selectable: false, evented: false,
  });
  const c2 = new fabric.Circle({
    radius: H * 0.22, left: -H * 0.08, top: H * 0.62,
    fill: "rgba(255,255,255,0.05)", selectable: false, evented: false,
  });
  canvas.add(c1, c2);

  // Mood label
  const moodLabel = new fabric.Text((spec?.mood || "bold").toUpperCase(), {
    left: textLeft, top: H * 0.18,
    originX: textOrigin, originY: "center",
    fontSize: 13, fontWeight: "700", fill: textColor,
    opacity: 0.5, letterSpacing: 20, fontFamily: "Arial",
    selectable: true,
  });
  canvas.add(moodLabel);

  // Headline
  const headline = new fabric.IText(spec?.headline || "Your Headline", {
    left: textLeft, top: H * 0.35,
    originX: textOrigin, originY: "center",
    fontSize: Math.min(54, W / 10),
    fontWeight: "900", fill: textColor,
    fontFamily: "Arial Black, Arial",
    textAlign: isCenter ? "center" : "left",
    width: W * 0.82, splitByGrapheme: false,
    editable: true,
  });
  canvas.add(headline);

  // Subtext
  const subtext = new fabric.IText(spec?.subtext || "Supporting description text", {
    left: textLeft, top: H * 0.53,
    originX: textOrigin, originY: "center",
    fontSize: Math.min(20, W / 28),
    fill: textColor, opacity: 0.8,
    fontFamily: "Arial",
    textAlign: isCenter ? "center" : "left",
    width: W * 0.78, editable: true,
  });
  canvas.add(subtext);

  // CTA Button
  const ctaW = 190, ctaH = 50;
  const ctaLeft = isCenter ? W / 2 - ctaW / 2 : 50;
  const ctaBg = new fabric.Rect({
    left: ctaLeft, top: H * 0.66,
    width: ctaW, height: ctaH,
    fill: accent, rx: 25, ry: 25,
  });
  const ctaTxt = new fabric.Text((spec?.cta || "Get Started") + " →", {
    left: ctaLeft + ctaW / 2, top: H * 0.66 + ctaH / 2,
    originX: "center", originY: "center",
    fontSize: 16, fontWeight: "800",
    fill: isLightColor(accent) ? "#111111" : "#ffffff",
    fontFamily: "Arial",
  });
  const ctaGroup = new fabric.Group([ctaBg, ctaTxt], { selectable: true });
  canvas.add(ctaGroup);

  // Keywords
  if (spec?.keywords?.length > 0) {
    let kLeft = isCenter ? W / 2 - (spec.keywords.slice(0, 3).join("  ").length * 4) : 50;
    spec.keywords.slice(0, 3).forEach((k: string, i: number) => {
      const pill = new fabric.Text(k, {
        left: isCenter ? W / 2 - 80 + i * 80 : 50 + i * 90,
        top: H * 0.82,
        fontSize: 11, fill: textColor, opacity: 0.55,
        fontFamily: "Arial", selectable: true,
      });
      canvas.add(pill);
    });
  }

  canvas.renderAll();
}

function isLightColor(hex: string): boolean {
  try {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 128;
  } catch { return false; }
}
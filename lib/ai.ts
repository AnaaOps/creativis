import { GoogleGenerativeAI } from "@google/generative-ai";
import { generateWithGroq } from "./groq";
import { DESIGN_SPEC_PROMPT } from "./prompts";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

async function generateWithGemini(prompt: string) {
  const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || "gemini-flash-latest" });
  const result = await model.generateContent(
    DESIGN_SPEC_PROMPT + "\n\nUser request: " + prompt + "\n\nReturn ONLY valid JSON:"
  );
  const text = result.response.text();
  return JSON.parse(text.replace(/```json\n?|```\n?/g, "").trim());
}

export async function generateDesign(prompt: string) {
  try {
    return await generateWithGroq(prompt);
  } catch (err) {
    try {
      return await generateWithGemini(prompt);
    } catch (err2) {
      console.error("Groq:", err, "Gemini:", err2);
      throw new Error("Both AI services failed. Please try again.");
    }
  }
}

const VARIATION_CONFIGS = [
  {
    theme: "Variation 1 — BOLD & VIBRANT",
    label: "Bold Energy",
    instruction: `Use BOLD vibrant colors (deep purple, electric blue, hot pink, or fiery orange).
    Layout: LEFT-ALIGNED text, large oversized headline, strong contrast.
    Add a prominent badge or sticker element.
    Colors must be HIGH CONTRAST and energetic. NOT pastel. NOT white background.
    Mood: bold. Font: heavy display font like Bebas Neue or Black Han Sans.`
  },
  {
    theme: "Variation 2 — CLEAN MINIMAL",
    label: "Clean Minimal",
    instruction: `Use a WHITE or very light background with ONE strong accent color.
    Layout: CENTERED with lots of breathing room and whitespace.
    Headline should be elegant, thin weight typography.
    Minimal elements — just text and one accent line or shape.
    Mood: minimal. Colors: white/cream background, dark text, single bright accent.`
  },
  {
    theme: "Variation 3 — DARK LUXURY",
    label: "Dark Premium",
    instruction: `Use a DARK background (near black #0A0A0A, deep navy #0A1628, or dark forest #0A1F0A).
    Gold (#FFD700) or rose gold (#E8B4B8) accent colors.
    Layout: EDITORIAL or SPLIT — asymmetric, sophisticated.
    Typography: serif elegant font like Playfair Display or Cormorant.
    Mood: luxury. Premium feel like high-end brand.`
  },
  {
    theme: "Variation 4 — GRADIENT POP",
    label: "Gradient Pop",
    instruction: `Use a GRADIENT background (e.g. from #FF6B6B to #4ECDC4, or #667EEA to #764BA2).
    Represent the gradient as the dominant background hex at midpoint.
    Layout: CENTERED with floating decorative elements.
    Add visual elements specific to the user's request as emoji or text decorations.
    Mood: playful. Bright, fun, celebratory. Young and energetic feel.`
  },
  {
    theme: "Variation 5 — RETRO VINTAGE",
    label: "Retro Style",
    instruction: `Use retro/vintage color palette (warm cream #FFF8E7, rust #C84B31, mustard #E9C46A, olive #2D6A4F).
    Layout: LEFT-ALIGNED with vintage poster feel.
    Typography: retro serif or slab serif font.
    Add decorative border or frame element in the design description.
    Mood: corporate but warm. Classic timeless feel.`
  },
  {
    theme: "Variation 6 — NEON DARK",
    label: "Neon Glow",
    instruction: `Use a very dark background (#050505 or #0D0D0D) with NEON accent colors.
    Neon colors: electric green #39FF14, neon pink #FF10F0, cyan #00FFFF, or electric blue #7DF9FF.
    Layout: CENTERED with dramatic typography.
    Mood: bold, futuristic, edgy. Night-life or tech feel.
    High visual impact.`
  },
];

export async function generateVariations(
  prompt: string,
  format: string,
  style: string,
  audience: string
) {
  const results = await Promise.allSettled(
    VARIATION_CONFIGS.map((config) =>
      generateDesign(
        `${prompt}

        FORMAT: ${format}
        AUDIENCE: ${audience}

        ${config.instruction}

        CRITICAL: Make this design DISTINCTLY DIFFERENT from others.
        Extract ALL elements user mentioned (objects, people, decorations).
        Put them in visualElements and decorativeElements arrays.
        Return ONLY valid JSON matching the spec format.`
      ).then(spec => ({ ...spec, _theme: config.label }))
    )
  );

  const ok = results
    .map((r, i) => ({ r, i }))
    .filter(({ r }) => r.status === "fulfilled");
  if (!ok.length) {
    console.error((results[0] as PromiseRejectedResult).reason);
    throw new Error("No designs generated. Check GROQ_API_KEY / GEMINI_API_KEY in .env.local and the terminal log.");
  }
  return ok.map(({ r, i }) => ({
      spec: (r as any).value,
      theme: VARIATION_CONFIGS[i]?.label || `Variation ${i + 1}`,
    }));
}
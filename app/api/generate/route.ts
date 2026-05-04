import { NextRequest, NextResponse } from "next/server";
import { generateVariations } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { prompt, format, style, audience } = await req.json();

    console.log("=== GENERATE REQUEST ===");
    console.log("Prompt:", prompt);
    console.log("GEMINI KEY:", !!process.env.GEMINI_API_KEY);
    console.log("GROQ KEY:", !!process.env.GROQ_API_KEY);

    if (!prompt || prompt.trim().length < 3) {
      return NextResponse.json({ error: "Prompt too short" }, { status: 400 });
    }

    const raw = await generateVariations(prompt, format, style, audience);

    const variations = raw.map((item: any, i: number) => ({
      id: `variation-${Date.now()}-${i}`,
      spec: item.spec || item,
      theme: item.theme || `Variation ${i + 1}`,
    }));

    console.log(`Generated ${variations.length} variations`);
    return NextResponse.json({ success: true, variations });

  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: error.message || "Generation failed" },
      { status: 500 }
    );
  }
}
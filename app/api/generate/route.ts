import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { generateVariations } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    // Signed-in users only. Without Supabase keys this is allowed in local development only.
    if (supabase) {
      const token = req.headers.get("authorization")?.replace("Bearer ", "");
      const user = token ? (await supabase.auth.getUser(token)).data.user : null;
      if (!user) return NextResponse.json({ error: "Please sign in (top right) to generate." }, { status: 401 });
    } else if (process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Sign-in is not configured." }, { status: 503 });
    }
    const { prompt, format, style, audience, selectedColors: c } = await req.json();

    console.log("=== GENERATE REQUEST ===");
    console.log("Prompt:", prompt);
    console.log("GEMINI KEY:", !!process.env.GEMINI_API_KEY);
    console.log("GROQ KEY:", !!process.env.GROQ_API_KEY);

    if (!prompt || prompt.trim().length < 3) {
      return NextResponse.json({ error: "Prompt too short" }, { status: 400 });
    }

    const raw = await generateVariations(c ? `${prompt}\nUser-chosen colors, these override any palette below: background ${c.background}, text ${c.text}, accent ${c.accent}` : prompt, format, style, audience);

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
import Groq from "groq-sdk";
import { DESIGN_SPEC_PROMPT } from "./prompts";


export async function generateWithGroq(prompt: string) {
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const completion = await groq.chat.completions.create({
    model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
    messages: [
      {
        role: "system",
        content: DESIGN_SPEC_PROMPT
      },
      {
        role: "user",
        content: `Generate a design spec for this exact request. 
        Read carefully and include ALL mentioned elements, people, objects in the spec.
        Request: ${prompt}
        
        Return ONLY valid JSON, nothing else.`
      },
    ],
    temperature: 0.7,
    response_format: { type: "json_object" },
  });
  const content = completion.choices[0].message.content;
  if (!content) throw new Error("Empty Groq response");
  return JSON.parse(content);
}
import { NextRequest, NextResponse } from "next/server";
import { getGenAI, DEFAULT_MODEL } from "@/lib/llm";
import { getDb } from "@/lib/db";

export async function POST(req: NextRequest) {
  const { prompt, context } = await req.json();

  if (!prompt) {
    return NextResponse.json({ error: "prompt is required" }, { status: 400 });
  }

  const genai = getGenAI();
  const response = await genai.models.generateContent({
    model: DEFAULT_MODEL,
    contents: context
      ? `${context}\n\nUser: ${prompt}`
      : prompt,
  });

  const text = response.text ?? "";

  // Log the interaction
  const db = getDb();
  await db.from("logs").insert({
    type: "chat",
    payload: { prompt, response: text },
  });

  return NextResponse.json({ text });
}

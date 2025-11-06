"use client";

import { getEngine } from "./webllm";

// Basit temizleyici
function clean(str: string) {
  if (!str) return "";
  let out = str.replace(
    /^(here(’|')?s|here is|this is|below is|rewrite(d)?|rewritten|humanized|improved)\s+(version|text)?:?\s*/i,
    ""
  );
  out = out.replace(/^["'“”‘’`]+/, "").replace(/["'“”‘’`]+$/, "");
  out = out.replace(/^>+\s*/gm, "");
  out = out.replace(/\n{3,}/g, "\n\n").trim();
  return out;
}

export async function humanizeWithBrowserLLM({ text }: { text: string }) {
  if (!text?.trim()) return "";

  const engine = await getEngine();
  const modelId =
    (engine as any).getModelId?.() ?? "Llama-3.2-1B-Instruct-q4f32_1-MLC";

  console.log("Using model:", modelId);

  // 🧠 Yeni prompt — tamamen insan gibi yazacak, AI tespiti düşecek
  const prompt = `
Rewrite the following text so it sounds 100% human — like something a real person would say in a natural conversation or presentation.
Keep it fluent and imperfect in a human way. 
Vary sentence length and rhythm; use contractions (I'm, you're, don't, it's).
Avoid robotic patterns or perfect grammar balance.
Add slight personal tone if it feels natural.
Keep the same meaning, but make it sound spontaneous, relaxed, and real.
Do NOT explain, label, or format the answer. 
Return ONLY the rewritten text.

Text:
${text}
`.trim();

  const stream: any = await (engine as any).chat.completions.create({
    model: modelId,
    messages: [
      {
        role: "system",
        content:
          "You are a skilled native English copywriter who writes naturally like a real person, not an AI. Never add explanations.",
      },
      { role: "user", content: prompt },
    ],
    temperature: 1.0,          // daha özgür ve doğal yazım
    top_p: 0.95,
    frequency_penalty: 0.8,    // aynı kalıpları azaltır
    presence_penalty: 0.7,     // farklı sözcükleri teşvik eder
    max_tokens: 500,
    stream: true,
  });

  const chunks: string[] = [];
  for await (const chunk of stream as any) {
    const piece = chunk?.choices?.[0]?.delta?.content;
    if (piece) chunks.push(piece);
  }

  return clean(chunks.join(""));
}

export default humanizeWithBrowserLLM;
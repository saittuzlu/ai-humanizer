"use client";

import * as webllm from "@mlc-ai/web-llm";

// Tek seferlik (singleton) motor kurulumunu yönetiyoruz.
let enginePromise: Promise<webllm.MLCEngine> | null = null;

/** Uygulama boyunca aynı motoru döndürür. */
export function getEngine(
  modelId = "Llama-3.2-1B-Instruct-q4f32_1-MLC"
): Promise<webllm.MLCEngine> {
  if (!enginePromise) {
    enginePromise = webllm.CreateMLCEngine(modelId, {
      initProgressCallback: (p) => {
        // Kurulum/indirme ilerlemesini görmek için konsola yazalım
        console.log("webllm init:", p);
      },
    });
  }
  return enginePromise;
}
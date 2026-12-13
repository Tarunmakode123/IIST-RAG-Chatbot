import {
  FALLBACK_MOCK_RESPONSE,
  MOCK_KNOWLEDGE_BASE,
} from "@/data/mockResponses";
import { ChatQueryRequest, ChatQueryResponse } from "@/types/chat";

/**
 * Service layer abstraction for IIST CampusGPT.
 *
 * Future Backend Integration:
 * Replace the mock implementation inside `askCampusAssistant` with a fetch call
 * to the FastAPI RAG endpoint (backed by Supabase PostgreSQL + pgvector):
 *
 *   const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/chat`, {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(request),
 *   });
 */
export async function askCampusAssistant(
  request: ChatQueryRequest
): Promise<ChatQueryResponse> {
  const start = Date.now();
  const normalized = request.query.trim().toLowerCase();

  // Simulated realistic network + retrieval latency (750ms - 1150ms)
  const simulatedDelay = 750 + Math.floor(Math.random() * 400);
  await new Promise((resolve) => setTimeout(resolve, simulatedDelay));

  // Allow testing the ErrorState UI cleanly in demo mode
  if (normalized === "/error" || normalized === "simulate error") {
    throw new Error(
      "Unable to reach the CampusGPT demo service. Please retry your question."
    );
  }

  // Score mock entries by keyword matches so multi-keyword queries pick the best match
  let bestMatch = null;
  let highestScore = 0;

  for (const entry of MOCK_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length > 5 ? 2 : 1;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = entry;
    }
  }

  const matched = bestMatch ?? FALLBACK_MOCK_RESPONSE;

  return {
    answer: matched.answer,
    sources: matched.sources,
    isDemo: true,
    model: "campusgpt-frontend-demo",
    latencyMs: Date.now() - start,
  };
}

/**
 * Generates a concise conversation title from the first user prompt.
 */
export function deriveConversationTitle(prompt: string): string {
  const cleaned = prompt.trim().replace(/\s+/g, " ");
  if (cleaned.length <= 38) return cleaned;
  return `${cleaned.slice(0, 35)}...`;
}

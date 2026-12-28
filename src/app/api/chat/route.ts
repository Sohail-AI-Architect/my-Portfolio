import { buildSystemPrompt, GROQ_MODEL } from "@/lib/portfolio-context";

const limit = 20;
const windowMs = 60_000;
const maxBytes = 64 * 1024;
const requests = new Map<string, { count: number; until: number }>();

// Per warm instance. Use a shared edge limit for cross-region enforcement.
function retryAfter(headers: Headers): number {
  const ip = (headers.get("x-vercel-forwarded-for") ||
    headers.get("x-forwarded-for") || headers.get("x-real-ip") || "unknown")
    .split(",")[0].trim().slice(0, 64);
  const now = Date.now();
  const entry = requests.get(ip);
  if (entry && entry.until > now) {
    if (entry.count >= limit) return Math.ceil((entry.until - now) / 1000);
    entry.count++;
    return 0;
  }
  if (requests.size >= 5000) {
    for (const [key, record] of requests) {
      if (record.until <= now) requests.delete(key);
    }
    if (requests.size >= 5000) return 60;
  }
  requests.set(ip, { count: 1, until: now + windowMs });
  return 0;
}

function reply(data: { content: string } | { error: string }, status: number, retry?: number) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (retry) headers.set("Retry-After", String(retry));
  return Response.json(data, { status, headers });
}

async function parseMessages(request: Request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let json = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > maxBytes) {
      await reader.cancel();
      return null;
    }
    json += decoder.decode(value, { stream: true });
  }
  const messages: unknown = JSON.parse(json + decoder.decode())?.messages;
  if (!Array.isArray(messages) || !messages.length || messages.length > 20) return null;
  const clean: { role: "user" | "assistant"; content: string }[] = [];
  for (const item of messages) {
    if (!item || (item.role !== "user" && item.role !== "assistant") ||
        typeof item.content !== "string" || item.content.length > 2000 || !item.content.trim()) {
      return null;
    }
    clean.push({ role: item.role, content: item.content.trim() });
  }
  return clean.at(-1)?.role === "user" ? clean : null;
}

export async function POST(request: Request) {
  const wait = retryAfter(request.headers);
  if (wait) return reply({ error: "Too many requests. Please try again shortly." }, 429, wait);

  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply({ error: "Send a JSON request." }, 415);
  }
  const messages = await parseMessages(request).catch(() => null);
  if (!messages) return reply({ error: "Send a question of up to 2,000 characters." }, 400);

  const apiKey = process.env.GROQ_API_KEY?.trim();
  const unavailable = { error: "Chat is unavailable. Explore the projects or contact Sohail directly." };
  if (!apiKey) return reply(unavailable, 503);

  const deadline = AbortSignal.timeout(12_000);
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.any([request.signal, deadline]),
      redirect: "error",
      cache: "no-store",
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [{ role: "system", content: buildSystemPrompt() }, ...messages],
        max_tokens: 1024,
        temperature: 0.3,
      }),
    });
    if (!response.ok) return reply(unavailable, 502);
    const content: unknown = (await response.json())?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim() || content.includes(apiKey) ||
        /\bgsk_[\w-]{16,}|\bBearer\s+[\w.-]{16,}/i.test(content)) {
      return reply(unavailable, 502);
    }
    return reply({ content: content.trim() }, 200);
  } catch {
    // Never echo or log provider response bodies, headers, or exceptions.
    if (deadline.aborted) return reply({ error: "Chat timed out. Please try again." }, 504);
    return reply(unavailable, 502);
  }
}

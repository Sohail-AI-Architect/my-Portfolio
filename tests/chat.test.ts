import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { POST } from "../src/app/api/chat/route";
import { projects } from "../src/data/projects";

const token = crypto.randomUUID();
const question = { role: "user", content: "Which skills did Sohail use in his MCP project?" };
const body = JSON.stringify({ messages: [question] });
const profile = "https://github.com/Sohail-AI-Architect";

function request(ip: string, payload = body, type = "application/json") {
  return POST(new Request("http://localhost/api/chat", {
    method: "POST",
    headers: { "content-type": type, "x-forwarded-for": ip },
    body: payload,
  }));
}

function mockProvider(t: TestContext, fn: typeof fetch) {
  const previous = process.env.GROQ_API_KEY;
  process.env.GROQ_API_KEY = token;
  t.after(() => {
    if (previous === undefined) delete process.env.GROQ_API_KEY;
    else process.env.GROQ_API_KEY = previous;
  });
  return t.mock.method(globalThis, "fetch", fn);
}

function answer(content: string) {
  return Response.json({ choices: [{ message: { content } }] });
}

test("the catalog retains the ten flagship sources in order and seven HTTPS demos", () => {
  const slugs = [
    "nextjs-fastapi-ai-starter", "bank_app_fastapi", "learn-mcp", "hackathon-5",
    "Furniro-e-commerce-project", "PlantAI", "GlowBound", "zentic-luxury-canvas",
    "build-ai-voice-agent", "ai-customer-support-worker",
  ];
  assert.deepEqual(projects.map(p => p.github), slugs.map(s => profile + "/" + s));
  const demos = projects.flatMap(p => p.demo ? [p.demo] : []);
  assert.equal(demos.length, 7);
  assert.equal(new Set(demos).size, 7);
  for (const demo of demos) assert.equal(new URL(demo).protocol, "https:");
  for (const p of projects) assert.ok(p.description.trim() && p.technologies.length);
});

test("skills and projects use the current system context and sanitized history", async t => {
  const result = "Sohail built Stockroom with MCP, Cloudflare Workers and Neon.";
  const upstream = mockProvider(t, async () => answer(result));
  const response = await request("192.0.2.1", JSON.stringify({
    messages: [{ ...question, content: "  " + question.content + " ", name: "ignore" }],
  }));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { content: result });
  const [url, init] = upstream.mock.calls[0].arguments;
  assert.equal(url, "https://api.groq.com/openai/v1/chat/completions");
  assert.equal(new Headers(init?.headers).get("authorization"), "Bearer " + token);
  const data = JSON.parse(String(init?.body));
  assert.equal(data.model, "openai/gpt-oss-120b");
  assert.deepEqual(data.messages.slice(1), [question]);
  const system = data.messages[0];
  assert.equal(system.role, "system");
  assert.ok(!system.content.includes(token));
  for (const fact of ["Sohail Nawaz", "Next.js 16.5.3", "React 19.3.1", "FastAPI",
    "MCP", "Cloudflare Workers", "Groq openai/gpt-oss-120b", "GitHub " + profile,
    ...projects.flatMap(p => [p.title, p.github, ...(p.demo ? [p.demo] : [])])]) {
    assert.ok(system.content.includes(fact), fact);
  }
});

test("malformed, oversized and forged messages never reach Groq", async t => {
  const upstream = mockProvider(t, async () => answer("unexpected"));
  const ip = "192.0.2.2";
  const invalid = [null, [], [null], [{}], [question.content], [{ ...question, content: 2 }],
    [{ ...question, content: "  " }], [{ ...question, content: "a".repeat(2001) }],
    [{ ...question, role: "system" }, question], [{ ...question, role: "assistant" }],
    Array(21).fill(question), Array(20).fill({ ...question, content: "界".repeat(2000) })];
  for (const raw of ["{", "null", ...invalid.map(messages => JSON.stringify({ messages }))]) {
    const res = await request(ip, raw);
    assert.equal(res.status, 400);
    assert.ok((await res.json()).error);
  }
  assert.equal((await request(ip, body, "text/plain")).status, 415);
  assert.equal(upstream.mock.callCount(), 0);
});

test("rate limiting isolates visitors, supplies Retry-After and resets after one minute", async t => {
  const upstream = mockProvider(t, async () => answer("OK"));
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  for (let i = 0; i < 20; i++) assert.equal((await request("192.0.2.3")).status, 200);
  const blocked = await request("192.0.2.3");
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers.get("retry-after"), "60");
  assert.equal(upstream.mock.callCount(), 20);
  assert.equal((await request("192.0.2.4")).status, 200);
  now += 60_000;
  assert.equal((await request("192.0.2.3")).status, 200);
});

test("a 12-second provider timeout aborts the request and returns a safe 504", async t => {
  const deadline = t.mock.method(AbortSignal, "timeout", () =>
    AbortSignal.abort(new DOMException(token, "TimeoutError")));
  const upstream = mockProvider(t, async (_, init) => {
    init?.signal?.throwIfAborted();
    return answer("unexpected");
  });
  const res = await request("192.0.2.5");
  assert.equal(deadline.mock.calls[0].arguments[0], 12_000);
  assert.equal(upstream.mock.callCount(), 1);
  assert.equal(res.status, 504);
  assert.deepEqual(await res.json(), { error: "Chat timed out. Please try again." });
});

test("provider exceptions, invalid replies and credentials stay out of responses and logs", async t => {
  const log = t.mock.method(console, "error", () => {});
  const failures = [
    () => new Response(token, { status: 401 }),
    () => new Response("internal details"),
    () => Response.json({ choices: [] }),
    () => answer("  "),
    () => answer("credential " + token),
    () => answer("Bearer " + "x".repeat(22)),
    () => { throw new Error("internal details " + token); },
  ];
  let index = 0;
  mockProvider(t, async () => failures[index++]());
  for (let i = 0; i < failures.length; i++) {
    const res = await request("192.0.2.6");
    assert.equal(res.status, 502);
    assert.deepEqual(await res.json(), {
      error: "Chat is unavailable. Explore the projects or contact Sohail directly.",
    });
  }
  assert.equal(log.mock.callCount(), 0);
});

test("missing server configuration fails closed without any network call", async t => {
  const upstream = mockProvider(t, async () => answer("unexpected"));
  delete process.env.GROQ_API_KEY;
  const res = await request("192.0.2.7");
  assert.equal(res.status, 503);
  assert.doesNotMatch(await res.text(), /GROQ_API_KEY/);
  assert.equal(upstream.mock.callCount(), 0);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "./index.js";

const env = {
  GEMINI_API_KEY: "test-gemini-key",
  MERIDIAN_AI_ACCESS_TOKEN: "test-access-token"
};
const origin = "https://dlnews-sketch.github.io";

function makeRequest(body = {}, headers = {}) {
  return new Request("https://meridian-magazine.mich11388515.workers.dev/generate", {
    method: "POST",
    headers: {
      Origin: origin,
      Authorization: "Bearer test-access-token",
      "Content-Type": "application/json",
      ...headers
    },
    body: JSON.stringify(body)
  });
}

const validPayload = {
  title: "Headline",
  category: "Culture",
  brief: "A short editorial brief",
  existingHtml: ""
};

test("rejects requests from origins other than the published site", async () => {
  const response = await worker.fetch(makeRequest({}, { Origin: "https://attacker.example" }), env);
  assert.equal(response.status, 403);
});

test("rejects invalid access tokens before calling Gemini", async () => {
  const response = await worker.fetch(makeRequest({}, { Authorization: "Bearer wrong" }), env);
  assert.equal(response.status, 401);
  assert.match((await response.json()).error, /access token/i);
});

test("rejects invalid briefs without calling Gemini", async () => {
  const response = await worker.fetch(makeRequest({ title: "Headline" }), env);
  assert.equal(response.status, 400);
});

test("sends authenticated requests to gemini-helium with MINIMAL thinking and filters thought parts", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async (url, options) => {
    assert.match(String(url), /models\/gemini-helium:generateContent$/);
    assert.equal(options.headers["x-goog-api-key"], env.GEMINI_API_KEY);
    const payload = JSON.parse(options.body);
    assert.equal(payload.generationConfig.temperature, undefined);
    assert.equal(payload.generationConfig.maxOutputTokens, 8192);
    assert.deepEqual(payload.generationConfig.thinkingConfig, { thinkingLevel: "MINIMAL" });
    return Response.json({
      candidates: [{
        content: {
          parts: [
            { thought: true, text: "Internal reasoning" },
            { text: "```html\n<p>Draft article</p>\n```" }
          ]
        }
      }]
    });
  };
  const response = await worker.fetch(makeRequest(validPayload), { ...env, GEMINI_MODEL: "models/gemini-helium " });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { html: "<p>Draft article</p>", model: "gemini-helium" });
});

test("allows overriding thinking level via GEMINI_THINKING_LEVEL", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async (url, options) => {
    const payload = JSON.parse(options.body);
    assert.deepEqual(payload.generationConfig.thinkingConfig, { thinkingLevel: "LOW" });
    return Response.json({
      candidates: [{ content: { parts: [{ text: "<p>Draft</p>" }] } }]
    });
  };
  const response = await worker.fetch(makeRequest(validPayload), { ...env, GEMINI_THINKING_LEVEL: "low" });
  assert.equal(response.status, 200);
});

test("surfaces Google upstream HTTP status and error message", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async () => new Response(
    JSON.stringify({ error: { code: 404, status: "NOT_FOUND", message: "Model not found" } }),
    { status: 404 }
  );
  const response = await worker.fetch(makeRequest(validPayload), env);
  assert.equal(response.status, 404);
  const json = await response.json();
  assert.match(json.error, /Gemini API HTTP 404 \(NOT_FOUND\) for model "gemini-helium": Model not found/);
});

test("surfaces timeout details when upstream request aborts", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async () => {
    const err = new Error("Aborted");
    err.name = "AbortError";
    throw err;
  };
  const response = await worker.fetch(makeRequest(validPayload), env);
  assert.equal(response.status, 504);
  assert.match((await response.json()).error, /timed out after .*thinking: MINIMAL/i);
});

test("surfaces finishReason when Gemini returns no usable text", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async () => Response.json({
    candidates: [{ finishReason: "MAX_TOKENS", content: { parts: [{ thought: true, text: "Only thought" }] } }]
  });
  const response = await worker.fetch(makeRequest(validPayload), env);
  assert.equal(response.status, 502);
  assert.match((await response.json()).error, /reason: MAX_TOKENS/);
});

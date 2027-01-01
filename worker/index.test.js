import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "./index.js";

const env = {
  GEMINI_API_KEY: "test-gemini-key",
  MERIDIAN_AI_ACCESS_TOKEN: "test-access-token"
};
const origin = "https://dlnews-sketch.github.io";

function makeRequest(body = {}, headers = {}) {
  return new Request("https://meridian-gemini.workers.dev/generate", {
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

test("sends authenticated requests to Gemini and returns the generated HTML", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async (url, options) => {
    assert.match(String(url), /models\/gemini-2\.5-flash:generateContent$/);
    assert.equal(options.headers["x-goog-api-key"], env.GEMINI_API_KEY);
    return Response.json({
      candidates: [{ content: { parts: [{ text: "<p>Draft article</p>" }] } }]
    });
  };
  const response = await worker.fetch(makeRequest({
    title: "Headline",
    category: "Culture",
    brief: "A short editorial brief",
    existingHtml: ""
  }), env);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { html: "<p>Draft article</p>" });
});

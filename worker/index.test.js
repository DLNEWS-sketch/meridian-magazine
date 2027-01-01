import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "./index.js";

const env = {
  GEMINI_API_KEY: "test-gemini-key",
  MERIDIAN_AI_ACCESS_TOKEN: "test-access-token"
};
const analyticsEnv = {
  ...env,
  ANALYTICS_ACCESS_TOKEN: "test-analytics-token",
  ANALYTICS_HASH_SECRET: "test-hash-secret"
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

function makeAnalyticsRequest(path, { method = "POST", body, headers = {} } = {}) {
  return new Request(`https://meridian-magazine.mich11388515.workers.dev${path}`, {
    method,
    headers: {
      Origin: origin,
      "Content-Type": "text/plain",
      ...headers
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) })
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

test("records validated page views using a daily hash instead of the browser session ID", async () => {
  let inserted;
  const db = {
    prepare(sql) {
      return {
        bind(...values) {
          return {
            run: async () => {
              inserted = { sql, values };
              return { success: true };
            }
          };
        }
      };
    }
  };
  const sessionId = "e94a56f0-04e7-4e16-a1c8-28091b6f56c4";
  const response = await worker.fetch(makeAnalyticsRequest("/collect", {
    body: {
      sessionId,
      path: "/meridian-magazine/articles/sample-story/",
      referrer: "example.com",
      device: "mobile"
    }
  }), { ...analyticsEnv, ANALYTICS_DB: db });

  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), { recorded: true });
  assert.match(inserted.sql, /INSERT INTO analytics_events/);
  assert.equal(inserted.values[3], "/meridian-magazine/articles/sample-story/");
  assert.notEqual(inserted.values[2], sessionId);
  assert.equal(inserted.values[4], "example.com");
  assert.equal(inserted.values[5], "mobile");
});

test("rejects analytics paths outside the published site", async () => {
  let inserted = false;
  const db = {
    prepare() {
      return { bind: () => ({ run: async () => { inserted = true; } }) };
    }
  };
  const response = await worker.fetch(makeAnalyticsRequest("/collect", {
    body: {
      sessionId: "e94a56f0-04e7-4e16-a1c8-28091b6f56c4",
      path: "https://attacker.example/collect",
      referrer: "",
      device: "desktop"
    }
  }), { ...analyticsEnv, ANALYTICS_DB: db });

  assert.equal(response.status, 400);
  assert.equal(inserted, false);
});

test("protects the analytics report with its separate access token", async () => {
  const response = await worker.fetch(makeAnalyticsRequest("/analytics?days=30", {
    method: "GET"
  }), { ...analyticsEnv, ANALYTICS_DB: {} });

  assert.equal(response.status, 401);
  assert.match((await response.json()).error, /analytics access token/i);
});

test("returns aggregated analytics for supported date ranges", async () => {
  const sqlStatements = [];
  const db = {
    prepare(sql) {
      sqlStatements.push(sql);
      return {
        bind() {
          return {
            first: async () => ({ pageviews: 12, session_days: 8 }),
            all: async () => ({ results: [{ day: "2027-01-01", pageviews: 12, sessions: 8 }] })
          };
        }
      };
    }
  };
  const response = await worker.fetch(makeAnalyticsRequest("/analytics?days=7", {
    method: "GET",
    headers: { Authorization: "Bearer test-analytics-token" }
  }), { ...analyticsEnv, ANALYTICS_DB: db });

  assert.equal(response.status, 200);
  const report = await response.json();
  assert.equal(report.rangeDays, 7);
  assert.deepEqual(report.summary, { pageviews: 12, sessionDays: 8 });
  assert.equal(report.series[0].day, "2027-01-01");
  assert.equal(sqlStatements.length, 5);
});

test("rejects unsupported analytics ranges", async () => {
  const response = await worker.fetch(makeAnalyticsRequest("/analytics?days=365", {
    method: "GET",
    headers: { Authorization: "Bearer test-analytics-token" }
  }), { ...analyticsEnv, ANALYTICS_DB: {} });

  assert.equal(response.status, 400);
});

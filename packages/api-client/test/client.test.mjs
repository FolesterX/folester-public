import test from "node:test";
import assert from "node:assert/strict";
import { FolesterApiError, FolesterClient } from "../src/index.js";

function mockFetch(responseBody, status = 200) {
  const calls = [];
  const fetch = async (url, options) => {
    calls.push({ url, options });
    return new Response(JSON.stringify(responseBody), { status, headers: { "content-type": "application/json" } });
  };
  return { calls, fetch };
}

test("requires a base URL and rejects embedded credentials", () => {
  assert.throws(() => new FolesterClient(), /baseUrl is required/);
  assert.throws(() => new FolesterClient({ baseUrl: "https://user:pass@example.com" }), /Credentials/);
});

test("frames helper encodes query and uses same-origin credentials by default", async () => {
  const { calls, fetch } = mockFetch({ frames: [] });
  const client = new FolesterClient({ baseUrl: "https://api.example.test/", fetch });
  assert.deepEqual(await client.getFrames({ sort: "hot", query: "two words" }), { frames: [] });
  assert.equal(calls[0].url, "https://api.example.test/api/play/frames?sort=hot&q=two+words");
  assert.equal(calls[0].options.credentials, "same-origin");
});

test("NFT helper includes only supplied query values", async () => {
  const { calls, fetch } = mockFetch({ items: [] });
  const client = new FolesterClient({ baseUrl: "https://api.example.test", fetch });
  await client.getNfts({ offset: 10, limit: 20, filter: "Auctions" });
  assert.equal(calls[0].url, "https://api.example.test/api/play/nfts?offset=10&limit=20&filter=Auctions");
});

test("generic request posts JSON and preserves caller-controlled headers", async () => {
  const { calls, fetch } = mockFetch({ ok: true });
  const client = new FolesterClient({ baseUrl: "https://api.example.test", fetch });
  await client.request("/api/example", { method: "POST", body: { value: 3 }, headers: { "x-request-id": "abc" } });
  assert.equal(calls[0].options.method, "POST");
  assert.equal(calls[0].options.headers["content-type"], "application/json");
  assert.equal(calls[0].options.headers["x-request-id"], "abc");
  assert.equal(calls[0].options.body, JSON.stringify({ value: 3 }));
});

test("rejects API paths that could escape the configured origin", async () => {
  const { fetch } = mockFetch({});
  const client = new FolesterClient({ baseUrl: "https://api.example.test", fetch });
  await assert.rejects(client.request("https://attacker.test/path"), TypeError);
  await assert.rejects(client.request("//attacker.test/path"), TypeError);
});

test("preserves structured API error details", async () => {
  const { fetch } = mockFetch({ error: "not_ready", message: "Try later" }, 503);
  const client = new FolesterClient({ baseUrl: "https://api.example.test", fetch });
  await assert.rejects(client.getFrames(), (error) => {
    assert.ok(error instanceof FolesterApiError);
    assert.equal(error.status, 503);
    assert.equal(error.code, "not_ready");
    assert.equal(error.message, "Try later");
    return true;
  });
});

test("surfaces network failures as FolesterApiError", async () => {
  const client = new FolesterClient({ baseUrl: "https://api.example.test", fetch: async () => { throw new Error("offline"); } });
  await assert.rejects(client.getFrames(), (error) => error instanceof FolesterApiError && error.code === "network_error");
});

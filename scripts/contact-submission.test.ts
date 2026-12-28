import assert from "node:assert/strict";
import test from "node:test";
import { handleContactSubmission } from "../lib/contact-submission";

const url = "https://www.graymatterstech.com/api/contact";
const valid = { name: "Synthetic Test", email: "test@example.invalid", phone: "", message: "Synthetic local test only." };
function request(data: unknown, headers: Record<string, string> = {}) {
  return new Request(url, { method: "POST", headers: { "content-type": "application/json", origin: new URL(url).origin, ...headers }, body: JSON.stringify(data) });
}

test("valid input persists once and returns a confirmed receipt", async () => {
  let count = 0;
  const res = await handleContactSubmission(request(valid), async (data) => {
    count++;
    assert.deepEqual(data, { ...valid, phone: undefined });
  });
  assert.equal(res.status, 201);
  assert.equal((await res.json()).success, true);
  assert.equal(count, 1);
});

test("invalid input, malformed input, and cross-origin requests do not write", async () => {
  const neverSave = async () => { assert.fail("Unexpected write"); };
  const invalid = await handleContactSubmission(request({ ...valid, email: "bad" }), neverSave);
  assert.equal(invalid.status, 422);
  assert.ok((await invalid.json()).errors.email.length);
  const malformed = await handleContactSubmission(new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: "{" }), neverSave);
  assert.equal(malformed.status, 400);
  assert.equal((await handleContactSubmission(request(valid, { origin: "https://other.example" }), neverSave)).status, 403);
  assert.equal((await handleContactSubmission(request(valid, { "content-type": "text/plain" }), neverSave)).status, 415);
});

test("native form POST is supported", async () => {
  const res = await handleContactSubmission(new Request(url, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(valid) }), async () => {});
  assert.equal(res.status, 201);
});

test("database failure returns an honest, generic error", async () => {
  const res = await handleContactSubmission(request(valid), async () => { throw new Error("private database detail"); });
  assert.equal(res.status, 503);
  const body = await res.json();
  assert.equal(body.success, false);
  assert.ok(!JSON.stringify(body).includes("private database detail"));
});

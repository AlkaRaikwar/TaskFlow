import test from "node:test";
import assert from "node:assert/strict";
import { asyncHandler } from "../src/middleware/asyncHandler.js";
import { notFound, errorHandler } from "../src/middleware/errorHandler.js";
import { authRateLimit } from "../src/middleware/authRateLimit.js";

test("asyncHandler forwards rejected promises to next", async () => {
  const expected = new Error("controlled failure"); let received;
  asyncHandler(async () => { throw expected; })({}, {}, (error) => { received = error; });
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(received, expected);
});
test("notFound returns a JSON 404 response", () => {
  let statusCode, payload;
  const res = { status(code) { statusCode = code; return this; }, json(value) { payload = value; return this; } };
  notFound({ method: "GET", originalUrl: "/missing" }, res);
  assert.equal(statusCode, 404); assert.match(payload.message, /GET \/missing/);
});
test("errorHandler hides internal messages for server errors", () => {
  let statusCode, payload; const original = console.error; console.error = () => {};
  try {
    const res = { status(code) { statusCode = code; return this; }, json(value) { payload = value; return this; } };
    errorHandler(new Error("database password leaked"), {}, res, () => {});
  } finally { console.error = original; }
  assert.equal(statusCode, 500); assert.equal(payload.message, "Internal server error");
});
test("auth rate limiter allows ten attempts and throttles the eleventh", () => {
  const req = { ip: "test-client-unique" };
  const makeRes = () => ({ headers: {}, statusCode: 200,
    set(key, value) { this.headers[key] = value; return this; },
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; } });
  for (let i = 0; i < 10; i++) {
    const res = makeRes(); let nextCalled = false;
    authRateLimit(req, res, () => { nextCalled = true; }); assert.equal(nextCalled, true);
  }
  const res = makeRes(); let nextCalled = false;
  authRateLimit(req, res, () => { nextCalled = true; });
  assert.equal(nextCalled, false); assert.equal(res.statusCode, 429); assert.ok(res.headers["Retry-After"]);
});

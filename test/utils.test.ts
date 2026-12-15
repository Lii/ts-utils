import assert from "node:assert/strict";
import { test } from "node:test";
import {
  chunk, clamp, debounce, formatBytes, groupBy, memoize, omit, pick,
  range, retry, sleep, slugify, throttle, uniqueBy,
} from "../src/index";

test("clamp keeps a value inside the range", () => {
  assert.equal(clamp(5, 0, 3), 3);
  assert.equal(clamp(-2, 0, 3), 0);
  assert.equal(clamp(2, 0, 3), 2);
  assert.throws(() => clamp(1, 3, 0), RangeError);
});

test("chunk splits an array into pieces", () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(chunk([], 3), []);
  assert.throws(() => chunk([1], 0), RangeError);
});

test("groupBy collects items under their key", () => {
  assert.deepEqual(groupBy([1, 2, 3, 4], (n) => (n % 2 ? "odd" : "even")), {
    odd: [1, 3],
    even: [2, 4],
  });
});

test("uniqueBy keeps the first item for each key", () => {
  const items = [{ id: 1, v: "a" }, { id: 1, v: "b" }, { id: 2, v: "c" }];
  assert.deepEqual(uniqueBy(items, (i) => i.id), [items[0], items[2]]);
});

test("pick and omit copy the right keys", () => {
  const source = { a: 1, b: 2, c: 3 };
  assert.deepEqual(pick(source, ["a", "c"]), { a: 1, c: 3 });
  assert.deepEqual(omit(source, ["a", "c"]), { b: 2 });
  assert.deepEqual(source, { a: 1, b: 2, c: 3 });
});

test("range counts up and down", () => {
  assert.deepEqual(range(0, 4), [0, 1, 2, 3]);
  assert.deepEqual(range(5, 0, -2), [5, 3, 1]);
  assert.throws(() => range(0, 1, 0), RangeError);
});

test("slugify produces URL-safe text", () => {
  assert.equal(slugify("  Hello, World!  "), "hello-world");
  assert.equal(slugify("Crème Brûlée"), "creme-brulee");
});

test("formatBytes picks a readable unit", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(1536), "1.5 KB");
  assert.equal(formatBytes(1048576, 0), "1 MB");
  assert.throws(() => formatBytes(-1), RangeError);
});

test("memoize calls the function once per argument", () => {
  let calls = 0;
  const square = memoize((n: number) => {
    calls++;
    return n * n;
  });
  assert.equal(square(4), 16);
  assert.equal(square(4), 16);
  assert.equal(calls, 1);
});

test("sleep waits at least the given time", async () => {
  const start = Date.now();
  await sleep(30);
  assert.ok(Date.now() - start >= 25);
});

test("retry returns once the task succeeds", async () => {
  let attempts = 0;
  const result = await retry(async () => {
    if (++attempts < 3) throw new Error("not yet");
    return "done";
  }, { delayMs: 1 });
  assert.equal(result, "done");
  assert.equal(attempts, 3);
});

test("retry rethrows the last error", async () => {
  await assert.rejects(retry(async () => { throw new Error("always"); }, { attempts: 2, delayMs: 1 }), /always/);
});

test("debounce runs once after calls stop", async () => {
  let calls = 0;
  const run = debounce(() => { calls++; }, 20);
  run(); run(); run();
  await sleep(60);
  assert.equal(calls, 1);
});

test("throttle drops calls inside the interval", async () => {
  let calls = 0;
  const run = throttle(() => { calls++; }, 40);
  run(); run();
  await sleep(60);
  run();
  assert.equal(calls, 2);
});

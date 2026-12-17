import { test } from "node:test";
import assert from "node:assert/strict";
import { repository } from "../src/application/persistence.ts";
test("invalid snapshots do not reach the screen", () => {
  const initial = [];
  for (const raw of ["{", "null", "42", "[null]"]) {
    const data = repository({ getItem: () => raw }, initial);
    assert.equal(data.load(), initial);
  }
});
test("storage failures allow in-memory use", () => {
  const unavailable = () => {
    throw Error("storage blocked");
  };
  const data = repository({ getItem: unavailable, setItem: unavailable }, []);
  assert.deepEqual(data.load(), []);
  assert.equal(data.save([]), false);
});
test("a saved snapshot survives a new session", () => {
  const memory = new Map();
  const storage = {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, v) => memory.set(key, v),
  };
  const snapshot = [];
  assert.equal(repository(storage, snapshot).save(snapshot), true);
  const loaded = repository(storage, snapshot).load();
  assert.deepEqual(loaded, snapshot);
  assert.notEqual(loaded, snapshot);
});

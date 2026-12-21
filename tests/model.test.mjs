import test from "node:test";
import assert from "node:assert/strict";
import { add, toggle, remove } from "../model.mjs";

const first = Object.freeze({ id: "a", text: "Read", done: false });
const second = Object.freeze({ ...first, id: "b" });
const tasks = Object.freeze([first, second]);

test("add trims text and keeps duplicates independently addressable", () => {
  const one = add(Object.freeze([]), "  Read\t");
  assert.ok(one[0].id != null);
  assert.deepEqual(one, [{ id: one[0].id, text: "Read", done: false }]);
  const two = add(Object.freeze(one), "Read");
  assert.notEqual(two, one);
  assert.ok(two[1].id != null);
  assert.notEqual(two[1].id, one[0].id);
  assert.deepEqual(two, [one[0], { ...one[0], id: two[1].id }]);
});

test("blank input returns an unchanged copy", () => {
  for (const text of ["", " \t\n"]) {
    const result = add(tasks, text);
    assert.notEqual(result, tasks);
    assert.deepEqual(result, tasks);
  }
});

test("toggle flips only the selected ID and is reversible", () => {
  const result = toggle(tasks, "b");
  assert.notEqual(result, tasks);
  assert.deepEqual(result, [first, { ...second, done: true }]);
  assert.deepEqual(toggle(result, "b"), tasks);
});

test("remove keeps the other task with identical text", () => {
  const result = remove(tasks, "a");
  assert.notEqual(result, tasks);
  assert.deepEqual(result, [second]);
});

import { restore } from "../model.mjs";

test("restore preserves Unicode, order and completion", () => {
  const data = [{ id: "a", text: "Thé 🍵", done: true }, second];
  assert.deepEqual(restore(JSON.stringify(data)), data);
  assert.deepEqual(restore(null), []);
  assert.deepEqual(restore("[]"), []);
});

test("invalid storage is rejected before rendering", () => {
  for (const raw of [
    "{",
    "null",
    "{}",
    "[null]",
    JSON.stringify(tasks.map(() => first)),
    ...[
      { id: 1 },
      { text: "" },
      { text: "  " },
      { done: "true" },
      { text: 4 },
    ].map((x) => JSON.stringify([{ ...first, ...x }])),
  ]) {
    assert.throws(() => restore(raw));
  }
});

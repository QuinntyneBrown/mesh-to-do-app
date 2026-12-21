import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";

for (const width of [1280, 375])
  test("task journey at " + width, async () => {
    const browser = await chromium.launch();
    try {
      const p = await browser.newPage({ viewport: { width, height: 820 } });
      p.setDefaultTimeout(2500);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      await p.goto(new URL("../dist/index.html", import.meta.url).href);
      const input = p.getByRole("textbox");
      const button = (name) => p.getByRole("button", { name, exact: true });
      const boxes = p.getByRole("checkbox");
      for (const text of [
        "   ",
        "  Book tickets  ",
        "<img src=x onerror=alert(1)>",
        "Buy tea",
      ]) {
        await input.fill(text);
        await input.press("Enter");
      }
      assert.equal(await boxes.count(), 3);
      assert.equal(await p.locator("li img").count(), 0);
      await boxes.first().press("Space");
      await button("Active").click();
      assert.equal(await boxes.count(), 2);
      await button("Completed").click();
      assert.equal(await boxes.count(), 1);
      await boxes.first().click();
      assert.equal(await boxes.count(), 0);
      await button("All").click();
      await boxes.first().click();
      await p.reload();
      assert.ok(await boxes.first().isChecked());
      await button("Delete Buy tea").press("Enter");
      assert.ok(
        await p.evaluate(() => document.activeElement !== document.body),
      );
      await button("Clear completed").click();
      await p.reload();
      assert.equal(await boxes.count(), 1);
      assert.equal(
        await p.locator("li").innerText(),
        "<img src=x onerror=alert(1)>",
      );
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  });

test("invalid storage is preserved and session-only mode is visible", async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage();
    await p.addInitScript(() =>
      localStorage.setItem("mesh.tasks.v1", "{broken"),
    );
    await p.goto(new URL("../dist/index.html", import.meta.url).href);
    assert.ok(await p.getByRole("alert").isVisible());
    await p.getByRole("textbox").fill("Still usable");
    await p.getByRole("textbox").press("Enter");
    assert.equal(await p.getByRole("checkbox").count(), 1);
    assert.equal(
      await p.evaluate(() => localStorage.getItem("mesh.tasks.v1")),
      "{broken",
    );
  } finally {
    await browser.close();
  }
});

test("keyboard deletion restores focus after each list change", async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage();
    p.setDefaultTimeout(2500);
    await p.goto(new URL("../dist/index.html", import.meta.url).href);
    const input = p.getByRole("textbox");
    for (const title of ["One", "Two", "Three"]) {
      await input.fill(title);
      await input.press("Enter");
    }
    await p.getByRole("button", { name: "Delete Two" }).press("Enter");
    for (const name of ["Delete Three", "Delete One"]) {
      assert.equal(
        await p.evaluate(() =>
          document.activeElement.getAttribute("aria-label"),
        ),
        name,
      );
      await p.keyboard.press("Enter");
    }
    assert.ok(await input.evaluate((el) => el === document.activeElement));
    assert.equal(await p.getByRole("checkbox").count(), 0);
  } finally {
    await browser.close();
  }
});

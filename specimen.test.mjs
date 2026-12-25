import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";

test("the settings switch slides by default and moves immediately with reduced motion", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });
  t.after(() => browser.close());
  const page = await browser.newPage();
  const specimen = new URL("./skills/design-taste/assets/specimen.html", import.meta.url);
  for (const reducedMotion of ["no-preference", "reduce"]) {
    await page.emulateMedia({ reducedMotion });
    await page.goto(specimen.href);
    const toggle = page.getByRole("button", { name: "Weekly summary", exact: true });
    const { start, first, middle, end } = await toggle.evaluate((button) => {
      const position = () => {
        const transform = getComputedStyle(button, "::after").transform;
        return transform === "none" ? 0 : new DOMMatrix(transform).m41;
      };
      const start = position();
      button.click();
      const first = position();
      const animations = button.getAnimations({ subtree: true });
      for (const animation of animations) {
        animation.pause();
        animation.currentTime = animation.effect.getComputedTiming().endTime / 2;
      }
      const middle = position();
      for (const animation of animations) animation.finish();
      return { start, first, middle, end: position() };
    });
    assert.equal(await toggle.getAttribute("aria-pressed"), "true");
    assert.ok(end > start);
    if (reducedMotion === "reduce") {
      assert.equal(first, end);
      assert.equal(middle, end);
    } else {
      assert.ok(start < middle && middle < end);
    }
  }
});

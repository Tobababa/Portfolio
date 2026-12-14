import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:8080";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [],
  report = [];
try {
  for (const width of [390, 1440]) {
    const p = await browser.newPage({ viewport: { width, height: 900 } });
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(base + "/index.html#forside");
    await p.locator(".scroll-reveal").first().waitFor({ state: "attached" });
    await p.evaluate(() => {
      window.revealCounts = {};
      document.addEventListener("animationstart", (e) => {
        if (!e.animationName.startsWith("reveal-")) return;
        const key =
          e.target.dataset.testRevealId ||
          (e.target.dataset.testRevealId = String(
            Object.keys(window.revealCounts).length,
          ));
        window.revealCounts[key] = (window.revealCounts[key] || 0) + 1;
      });
    });
    const before = await p.evaluate(
      () => document.documentElement.scrollHeight,
    );
    await p.locator(".project-grid").scrollIntoViewIfNeeded();
    for (const card of await p.locator(".project-card").all()) {
      await card.scrollIntoViewIfNeeded();
      await p.waitForFunction(
        (el) => el.classList.contains("is-revealing"),
        await card.elementHandle(),
      );
      await card.evaluate(async (el) => {
        await Promise.all(
          el.getAnimations().map((animation) => animation.finished),
        );
      });
    }
    await p.waitForTimeout(1000);
    const cards = await p.locator(".project-card").evaluateAll((els) =>
      els.map((el) => ({
        opacity: getComputedStyle(el).opacity,
        delay: getComputedStyle(el).animationDelay,
        duration: getComputedStyle(el).animationDuration,
        count: window.revealCounts[el.dataset.testRevealId],
      })),
    );
    assert.ok(cards.every((c) => c.opacity === "1" && c.count === 1));
    assert.deepEqual(
      cards.map((c) => c.delay),
      ["0.12s", "0.32s", "0.52s"],
    );
    assert.ok(cards.every((c) => c.duration === "1.2s"));
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollHeight),
      before,
    );
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(100);
    await p.locator(".project-grid").scrollIntoViewIfNeeded();
    await p.waitForTimeout(900);
    assert.ok(
      await p.evaluate(() =>
        Object.values(window.revealCounts).every((n) => n === 1),
      ),
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForFunction(
      () => document.querySelectorAll(".is-revealing").length === 0,
    );
    assert.equal(await p.locator(".is-revealing").count(), 0);
    await p.close();
    report.push({
      width,
      animationOnce: true,
      stagger: true,
      noLayoutShift: true,
      reducedMotion: true,
    });
  }
  for (const mode of [
    "no-js",
    "no-observer",
    "broken-observer",
    "reduced-motion",
  ]) {
    const p = await browser.newPage({
      javaScriptEnabled: mode !== "no-js",
      reducedMotion: mode === "reduced-motion" ? "reduce" : "no-preference",
    });
    if (mode === "no-observer")
      await p.addInitScript(() => {
        delete window.IntersectionObserver;
      });
    if (mode === "broken-observer")
      await p.addInitScript(() => {
        window.IntersectionObserver = class {
          constructor() {
            throw Error("Unavailable");
          }
        };
      });
    await p.goto(base + "/projekter.html");
    assert.equal(await p.locator(".is-revealing").count(), 0);
    assert.ok(
      await p
        .locator(".project-card")
        .evaluateAll((els) =>
          els.every((el) => getComputedStyle(el).opacity === "1"),
        ),
    );
    report.push({ mode, contentVisible: true });
    await p.close();
  }
  const p = await browser.newPage({ reducedMotion: "reduce" });
  for (const width of [390, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    await p.goto(base + "/voksencrap.html");
    await p.evaluate(async () => {
      for (const image of document.images) {
        image.loading = "eager";
        await image.decode().catch(() => {});
      }
      await document.fonts.ready;
    });
    const preview = p.locator(".webapp-preview").first();
    const image = preview.locator("img");
    const geometry = await image.evaluate((img) => ({
      width: img.clientWidth,
      height: img.clientHeight,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      fit: getComputedStyle(img).objectFit,
    }));
    if (width > 1024) {
      assert.equal(geometry.fit, "contain");
      assert.ok(geometry.width < 300);
      assert.ok((await preview.boundingBox()).height >= 600);
    } else assert.equal(geometry.fit, "cover");
    await p.screenshot({
      path: `tmp/voksencrap-dec14-${width}.png`,
      fullPage: true,
    });
    report.push({ width, preview: geometry });
  }
  await p.close();
  assert.deepEqual(errors, []);
} finally {
  await fs.writeFile(
    "tmp/scroll-report.json",
    JSON.stringify({ report, errors }, null, 2),
  );
  await browser.close();
}
console.log(JSON.stringify({ report, errors }, null, 2));

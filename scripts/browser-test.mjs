import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
import assert from "node:assert/strict";
const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:8080";
await fs.mkdir("tmp/screenshots", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
const report = { pages: [], intro: [], accessibility: [], media: {} };
function watch(page) {
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.url().startsWith(base) && r.status() >= 400)
      errors.push(r.status() + " " + r.url());
  });
}
async function loadImages(page) {
  await page.evaluate(async () => {
    for (const image of document.images) {
      image.loading = "eager";
      await image.decode().catch(() => {});
    }
    await document.fonts.ready;
  });
}
try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  watch(page);
  const files = [
    "index.html",
    "projekter.html",
    "voksencrap.html",
    "tattooshop.html",
    "vibe-n.html",
    "om-mig.html",
    "kontakt.html",
  ];
  for (const width of [320, 390, 768, 1024, 1440])
    for (const file of files) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(base + "/" + file);
      await loadImages(page);
      const result = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        images: [...document.images]
          .filter((i) => !i.closest("[hidden]"))
          .every((i) => i.naturalWidth > 0),
        h1: document.querySelectorAll("h1").length,
        language: document.documentElement.lang,
      }));
      assert.equal(
        result.overflow,
        false,
        `Vandret overflow: ${file} ${width}`,
      );
      assert.equal(result.images, true, `Billedfejl: ${file}`);
      assert.equal(result.h1, 1);
      assert.equal(result.language, "da");
      for (const navigation of [".site-nav", ".site-footer nav"])
        assert.deepEqual(
          await page.locator(navigation + " a").allTextContents(),
          ["Projekter", "Kontakt", "Om mig"],
        );
      await page.evaluate(() =>
        window.scrollTo(0, document.documentElement.scrollHeight),
      );
      const footer = await page.locator(".site-footer").boundingBox();
      assert.ok(
        Math.abs(footer.y + footer.height - 900) < 1,
        `Footer når ikke bunden: ${file} ${width}`,
      );
      assert.equal(footer.x, 0);
      assert.equal(footer.width, width);
      await page.evaluate(() => window.scrollTo(0, 0));
      if (["om-mig.html", "kontakt.html"].includes(file)) {
        assert.equal(
          await page
            .getByRole("link", { name: "toa004@edu.zealand.dk", exact: true })
            .getAttribute("href"),
          "mailto:toa004@edu.zealand.dk",
        );
      }
      report.pages.push({ file, width, ...result });
      if ([390, 1440].includes(width))
        await page.screenshot({
          path: `tmp/screenshots/${file.replace(".html", "")}-${width}.png`,
          fullPage: true,
        });
    }
  for (const file of files) {
    await page.goto(base + "/" + file);
    await loadImages(page);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    report.accessibility.push({
      file,
      violations: result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      })),
    });
  }
  await page.goto(base + "/");
  assert.equal(await page.locator("iframe.video-embed").count(), 0);
  assert.equal(
    await page.locator('a[href*="youtube"], a[href*="youtu.be"]').count(),
    0,
  );
  const video = page.locator("video[controls]");
  await video.evaluate(
    (v) =>
      new Promise((resolve, reject) => {
        if (v.readyState >= 1) return resolve();
        v.addEventListener("loadedmetadata", resolve, { once: true });
        v.addEventListener("error", reject, { once: true });
      }),
  );
  report.media = await video.evaluate((v) => ({
    duration: v.duration,
    width: v.videoWidth,
    height: v.videoHeight,
    controls: v.controls,
    autoplay: v.autoplay,
  }));
  await video.evaluate(async (v) => {
    await v.play();
  });
  await page.waitForTimeout(300);
  assert.equal(await video.evaluate((v) => v.paused), false);
  await video.evaluate((v) => {
    v.pause();
    v.currentTime = 20;
  });
  await page.waitForTimeout(200);
  assert.ok((await video.evaluate((v) => v.currentTime)) >= 19.9);
  report.media.playPauseSeek = true;
  assert.ok(report.media.duration > 44 && report.media.duration < 46);
  await page.goto(base + "/voksencrap.html");
  assert.equal(await page.locator("iframe.video-embed").count(), 2);
  await page.goto(base + "/om-mig.html");
  assert.equal(await page.locator(".about-projects").count(), 1);
  assert.ok(
    await page
      .locator(".about-projects")
      .evaluate(
        (el) =>
          el.previousElementSibling.tagName === "P" &&
          el.nextElementSibling.tagName === "P",
      ),
  );
  await page.goto(base + "/");
  await page.keyboard.press("Tab");
  assert.equal(
    await page.evaluate(() => document.activeElement.className),
    "skip-link",
  );
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "forside");
  report.intro.push(
    "Reduceret bevægelse: ingen intro eller automatisk video. Skip-link virker.",
  );
  assert.equal(
    await page.locator("[data-hero-video]").evaluate((v) => v.paused),
    true,
  );
  await context.close();
  // Automatisk intro: indlæsningsbarriere, fokus, resize og navigation.
  for (const width of [390, 1440]) {
    const ctx = await browser.newContext({ viewport: { width, height: 844 } });
    const p = await ctx.newPage();
    watch(p);
    let releaseModel;
    let releasePreview;
    const previewGate = new Promise((resolve) => {
      releasePreview = resolve;
    });
    await p.route("**/lcd-*.webp", async (route) => {
      await previewGate;
      await route.continue().catch(() => {});
    });
    const modelGate = new Promise((resolve) => {
      releaseModel = resolve;
    });
    await p.route("**/camera_obj_web.glb", async (route) => {
      await modelGate;
      await route.continue().catch(() => {});
    });
    await p.goto(base + "/");
    await p.locator('.camera-intro[data-state="loading"]').waitFor();
    assert.equal(await p.locator(".record-button").count(), 0);
    assert.equal(
      await p.locator(".camera-intro img, .camera-fallback").count(),
      0,
    );
    await p.waitForTimeout(350);
    assert.equal(
      await p.locator("#site-content").evaluate((el) => el.inert),
      true,
    );
    assert.equal(
      await p.evaluate(() => document.activeElement.className),
      "intro-skip",
    );
    await p.keyboard.press("Tab");
    assert.equal(
      await p.evaluate(() => document.activeElement.className),
      "intro-skip",
    );
    await p.keyboard.press("Tab");
    assert.equal(
      await p.evaluate(() => document.activeElement.className),
      "intro-skip",
    );
    releaseModel();
    await p.locator(".camera-stage canvas").waitFor({ state: "attached" });
    assert.equal(
      await p.locator(".camera-intro").getAttribute("data-state"),
      "loading",
    );
    releasePreview();
    await p.locator('.camera-intro[data-state="animating"]').waitFor();
    assert.equal(await p.locator(".camera-stage canvas").count(), 1);
    await p.screenshot({ path: `tmp/screenshots/intro-${width}.png` });
    await p.waitForTimeout(1000);
    await p.setViewportSize({
      width: width === 390 ? 844 : 1024,
      height: width === 390 ? 390 : 768,
    });
    await p.locator(".camera-intro").waitFor({ state: "hidden" });
    assert.equal(
      await p.locator("#site-content").evaluate((el) => el.inert),
      false,
    );
    assert.equal(await p.evaluate(() => document.activeElement.id), "forside");
    await p.locator(".site-nav a").first().click();
    await p.locator(".site-name").click();
    assert.equal(await p.locator(".camera-intro").isVisible(), false);
    await p.reload();
    assert.equal(await p.locator(".camera-intro").isVisible(), false);
    await p.goto(base + "/index.html");
    assert.equal(await p.locator(".camera-intro").isVisible(), false);
    for (let replay = 0; replay < 2; replay++) {
      await p.locator("[data-replay-intro]").click();
      await p.locator("[data-replay-intro]").dispatchEvent("click");
      await p.locator('.camera-intro[data-state="animating"]').waitFor();
      assert.equal(await p.locator(".camera-stage canvas").count(), 1);
      await p.locator(".camera-intro").waitFor({ state: "hidden" });
      assert.equal(
        await p.locator("#site-content").evaluate((el) => el.inert),
        false,
      );
      assert.equal(
        await p.evaluate(() => document.activeElement.id),
        "forside",
      );
      assert.equal(await p.locator(".camera-stage canvas").count(), 0);
    }
    report.intro.push(
      `Automatisk orbit/LCD efter modelklar, tastatur, resize, hjem-link, reload og to demo-afspilninger: ${width}px OK`,
    );
    await ctx.close();
  }
  // Modelfejl og spring-over under indlæsning.
  for (const mode of [
    "failure",
    "loading",
    "timeout",
    "webgl",
    "storage",
    "contextloss",
  ]) {
    const ctx = await browser.newContext();
    if (mode === "webgl")
      await ctx.addInitScript(() => {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          if (type.startsWith("webgl")) return null;
          return original.call(this, type, ...args);
        };
      });
    if (mode === "storage")
      await ctx.addInitScript(() => {
        Object.defineProperty(window, "sessionStorage", {
          get() {
            throw new Error("Storage disabled");
          },
        });
      });
    const p = await ctx.newPage();
    p.on("pageerror", (e) => errors.push(e.message));
    if (mode === "failure")
      await p.route("**/camera_obj_web.glb", (r) => r.abort());
    if (mode === "loading" || mode === "timeout")
      await p.route("**/camera_obj_web.glb", async (r) => {
        await new Promise((resolve) =>
          setTimeout(resolve, mode === "timeout" ? 13000 : 1500),
        );
        await r.abort().catch(() => {});
      });
    await p.goto(base + "/");
    if (mode === "contextloss") {
      await p.locator('.camera-intro[data-state="animating"]').waitFor();
      await p.locator("canvas").dispatchEvent("webglcontextlost");
    }
    if (!["failure", "webgl", "timeout", "contextloss"].includes(mode))
      await p.locator(".intro-skip").click();
    await p.locator(".camera-intro").waitFor({ state: "hidden" });
    assert.equal(
      await p.locator("#site-content").evaluate((el) => el.inert),
      false,
    );
    await p.locator(".site-nav a").first().click();
    report.intro.push(mode + ": indhold og navigation OK");
    await ctx.close();
  }
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const p = await noJs.newPage();
  await p.goto(base + "/");
  assert.equal(await p.locator(".camera-intro").isVisible(), false);
  await p.locator("a.btn").first().click();
  assert.ok(p.url().endsWith("projekter.html"));
  report.intro.push("Uden JavaScript: navigation og indhold OK");
  await noJs.close();
  report.errors = errors;
  assert.deepEqual(errors, []);
} finally {
  await fs.writeFile(
    "tmp/browser-report.json",
    JSON.stringify(report, null, 2),
  );
  await browser.close();
}
console.log(
  JSON.stringify(
    {
      responsiveChecks: report.pages.length,
      accessibility: report.accessibility,
      intro: report.intro,
      media: report.media,
      errors,
    },
    null,
    2,
  ),
);

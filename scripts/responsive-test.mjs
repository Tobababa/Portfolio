import { chromium } from "playwright";
import fs from "node:fs/promises";
import assert from "node:assert/strict";
await fs.mkdir("tmp", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = [];
try {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 568, height: 320 },
    { width: 768, height: 1024 },
    { width: 820, height: 1180 },
    { width: 1024, height: 768 },
    { width: 1440, height: 900 },
    { width: 1920, height: 1080 },
    { width: 2560, height: 1440 },
  ])
    for (const file of [
      "index.html",
      "projekter.html",
      "voksencrap.html",
      "tattooshop.html",
      "vibe-n.html",
      "om-mig.html",
      "kontakt.html",
    ]) {
      await p.setViewportSize(viewport);
      await p.goto("http://127.0.0.1:8080/" + file, {
        waitUntil: "domcontentloaded",
      });
      await p.evaluate(async () => {
        for (const image of document.images) {
          image.loading = "eager";
          await image.decode().catch(() => {});
        }
        await document.fonts.ready;
        window.scrollTo(0, document.documentElement.scrollHeight);
      });
      const result = await p.evaluate(() => {
        const footer = document
          .querySelector(".site-footer")
          .getBoundingClientRect();
        return {
          width: innerWidth,
          height: innerHeight,
          overflow: document.documentElement.scrollWidth > innerWidth,
          footerGap: innerHeight - footer.bottom,
          footerLeft: footer.left,
          footerRight: footer.right,
          cardTitles: [...document.querySelectorAll(".project-card h3")].map(
            (h) => ({
              text: h.textContent.trim(),
              lines:
                h.clientHeight / parseFloat(getComputedStyle(h).lineHeight),
            }),
          ),
        };
      });
      results.push({ file, ...result });
      assert.equal(
        result.overflow,
        false,
        `Overflow ${file} ${viewport.width}`,
      );
      assert.ok(
        Math.abs(result.footerGap) < 1,
        `Footer gap ${file} ${viewport.width}x${viewport.height}: ${result.footerGap}`,
      );
      assert.equal(result.footerLeft, 0);
      assert.equal(result.footerRight, viewport.width);
      if (
        [390, 768, 1440].includes(viewport.width) &&
        ["kontakt.html", "projekter.html", "index.html"].includes(file)
      ) {
        await p.evaluate(() => window.scrollTo(0, 0));
        await p.screenshot({
          path: `tmp/responsive-${file}-${viewport.width}.png`,
          fullPage: true,
        });
      }
    }
} finally {
  await fs.writeFile(
    "tmp/responsive-review.json",
    JSON.stringify(results, null, 2),
  );
  await browser.close();
}
console.log({
  checks: results.length,
  wrappedTitles: results
    .filter((r) => r.cardTitles.some((t) => t.lines > 1.1))
    .map((r) => ({ file: r.file, width: r.width, titles: r.cardTitles })),
});

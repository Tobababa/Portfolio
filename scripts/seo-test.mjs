import fs from "node:fs/promises";
import assert from "node:assert/strict";
import sharp from "sharp";
import { pages, metadata, normalizeBase } from "./site-metadata.mjs";

const config = JSON.parse(await fs.readFile("site.config.json", "utf8"));
const base = normalizeBase(config.publicUrl);
const titles = new Set(),
  descriptions = new Set();
const sitemap = await fs.readFile("sitemap.xml", "utf8");
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
assert.equal(locations.length, pages.length);
assert.equal(new Set(locations).size, pages.length);
const robots = await fs.readFile("robots.txt", "utf8");
assert.match(robots, /User-agent: \*\s+Allow: \//);
assert.ok(robots.includes(`Sitemap: ${base}sitemap.xml`));
for (const page of pages) {
  const html = await fs.readFile(page.file, "utf8");
  assert.match(html, /<html lang="da">/);
  assert.match(
    html,
    /name="viewport"\s+content="width=device-width, initial-scale=1"/,
  );
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.equal(title, page.title);
  assert.ok(!titles.has(title));
  titles.add(title);
  const description = html.match(/name="description"\s+content="([^"]+)"/)?.[1];
  assert.equal(description, page.description);
  assert.ok(!descriptions.has(description));
  descriptions.add(description);
  const canonical = metadata(page, base).canonical;
  assert.equal([...html.matchAll(/rel="canonical"/g)].length, 1);
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
  assert.equal(
    html.match(/property="og:url"\s+content="([^"]+)"/)?.[1],
    canonical,
  );
  assert.ok(locations.includes(canonical));
  assert.match(
    html,
    /name="robots"\s+content="index, follow, max-image-preview:large"/,
  );
  const graph = JSON.parse(
    html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
  );
  assert.equal(graph["@context"], "https://schema.org");
  assert.ok(
    graph["@graph"].some(
      (n) =>
        n["@type"] === "Person" &&
        n.name === "Tobias Alstrup" &&
        n.email === "toa004@edu.zealand.dk",
    ),
  );
  assert.ok(
    graph["@graph"].some((n) => n["@type"] === "WebSite" && n.url === base),
  );
  assert.equal(
    graph["@graph"].filter((n) => n["@type"] === "CreativeWork").length,
    ["voksencrap.html", "tattooshop.html", "vibe-n.html"].includes(page.file)
      ? 1
      : 0,
  );
  const imageURL = html.match(/property="og:image"\s+content="([^"]+)"/)[1];
  assert.equal(
    imageURL,
    new URL(`assets/images/social/${page.image}.jpg`, base).href,
  );
  const image = await sharp(
    `assets/images/social/${page.image}.jpg`,
  ).metadata();
  assert.equal(image.width, 1200);
  assert.equal(image.height, 630);
  const headings = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  assert.equal(headings.filter((n) => n === 1).length, 1);
  headings.forEach((level, i) => {
    if (i)
      assert.ok(
        level <= headings[i - 1] + 1,
        `${page.file}: overskrift springer et niveau over`,
      );
  });
}
const subfolder = normalizeBase("https://tobiasalstrup.dk/portfolio");
assert.equal(
  metadata(pages[2], subfolder).canonical,
  "https://tobiasalstrup.dk/portfolio/voksencrap.html",
);
console.log(
  `SEO: ${pages.length} sider, metadata, JSON-LD, syv preview-billeder, sitemap og robots OK.`,
);

import fs from "node:fs/promises";
import path from "node:path";
import { writeMetadata } from "./site-metadata.mjs";
await writeMetadata();
// Produktionsmappen indeholder kun de filer, webhotellet skal bruge.
const target = path.resolve("dist");
await fs.mkdir(target, { recursive: true });
const pages = (await fs.readdir(".")).filter((file) => file.endsWith(".html"));
for (const file of pages) await fs.copyFile(file, path.join(target, file));
for (const file of ["robots.txt", "sitemap.xml"])
  await fs.copyFile(file, path.join(target, file));
for (const dir of ["css", "js", "assets"])
  await fs.cp(dir, path.join(target, dir), { recursive: true });
console.log(
  "Upload indholdet af dist/ til webhotellet. Ingen build eller Node.js kræves på serveren.",
);

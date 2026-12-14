import fs from "node:fs/promises";
import sharp from "sharp";
// Særskilte webudgaver: behold Tobias' originale motiver og naturlige proportioner.
await fs.mkdir("assets/images/social", { recursive: true });
const images = [
  ["portfolio", "hero-poster-2026", "#101821"],
  ["projekter", "tattoo-home-2026", "#101821"],
  ["voksencrap", "voksencrap-reklame-2026", "#513a2d"],
  ["tattooshop", "tattoo-home-2026", "#302939"],
  ["vibe-n", "vibe-home-2026", "#c8a68e"],
  ["om-mig", "silhuet", "#dfcbb9"],
  ["kontakt", "hero-poster-2026", "#101821"],
];
for (const [name, source, background] of images)
  await sharp(`assets/images/${source}.webp`)
    .flatten({ background })
    .resize({ width: 1200, height: 630, fit: "contain", background })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(`assets/images/social/${name}.jpg`);
console.log("Syv delingsbilleder gemt som 1200 × 630 JPEG.");

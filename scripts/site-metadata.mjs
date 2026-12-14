import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";

export const pages = [
  {
    file: "index.html",
    title: "Tobias Alstrup | Film og webdesign",
    description:
      "Tobias Alstrup læser multimediedesign på Zealand i Nykøbing Falster. Se projekter med videoproduktion, videoredigering, lyd, effekter og webdesign.",
    image: "portfolio",
    imageAlt:
      "Filmstill fra Tobias Alstrups VoksenCrap-reklame med en bil på en parkeringsplads.",
  },
  {
    file: "projekter.html",
    title: "Projekter | Tobias Alstrup",
    description:
      "Se Tobias Alstrups projekter: VoksenCrap med film og en webapp, Tattooshop med research og webdesign samt Vibe-N som mobil Figma-prototype.",
    image: "projekter",
    imageAlt:
      "Et udsnit af Tattooshops hjemmesidedesign med inspiration, galleri og booking.",
  },
  {
    file: "voksencrap.html",
    title: "VoksenCrap | Tobias Alstrup",
    description:
      "VoksenCrap kombinerer korte how-to-film og en webapp til unge. Se Tobias Alstrups klipning, lyd og effekter samt gruppens koncept og optagelser.",
    image: "voksencrap",
    imageAlt: "Still fra VoksenCrap-reklamefilmens scene med en bil.",
  },
  {
    file: "tattooshop.html",
    title: "Tattooshop | Tobias Alstrup",
    description:
      "Gruppeprojekt om webdesign til en tatovør i Nykøbing Falster. Se research, personaer og designet fra inspiration til booking i Tobias Alstrups portfolio.",
    image: "tattooshop",
    imageAlt:
      "Tattooshops design med fineline, patchwork, inspiration og booking.",
  },
  {
    file: "vibe-n.html",
    title: "Vibe-N | Tobias Alstrup",
    description:
      "Vibe-N er en mobil Figma-prototype med kulturtilbud til unge i Nykøbing Falster. Se appdesign, navigation og læring i Tobias Alstrups portfolio.",
    image: "vibe-n",
    imageAlt: "Vibe-N-prototypens forside med lokale kulturtilbud.",
  },
  {
    file: "om-mig.html",
    title: "Om mig | Tobias Alstrup",
    description:
      "Mød Tobias Alstrup, multimediedesignstuderende på Zealand i Nykøbing Falster med interesse for filmisk formidling, klipning, lyd, effekter og hjemmesider.",
    image: "om-mig",
    imageAlt: "Tobias Alstrups egen silhuet fra et filmstill.",
  },
  {
    file: "kontakt.html",
    title: "Kontakt | Tobias Alstrup",
    description:
      "Kontakt Tobias Alstrup på toa004@edu.zealand.dk om film, videoredigering og webdesign. Multimediedesignstuderende på Zealand i Nykøbing Falster.",
    image: "kontakt",
    imageAlt: "Filmstill fra et af Tobias Alstrups filmprojekter.",
  },
];
const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
export function normalizeBase(value) {
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  )
    throw new Error(
      "publicUrl skal være en offentlig HTTPS-adresse uden login, query eller hash.",
    );
  url.pathname = url.pathname.replace(/\/?$/, "/");
  return url.href;
}
export function metadata(page, base) {
  const url = (path) => new URL(path, base).href;
  const canonical = url(page.file === "index.html" ? "" : page.file);
  const personId = url("om-mig.html#tobias-alstrup");
  const websiteId = url("#website");
  const person = {
    "@type": "Person",
    "@id": personId,
    name: "Tobias Alstrup",
    url: url("om-mig.html"),
    description:
      "Multimediedesignstuderende på Zealand i Nykøbing Falster med fokus på videoproduktion, klipning, lyd og effekter samt webdesign.",
    email: "toa004@edu.zealand.dk",
    knowsAbout: [
      "Videoproduktion",
      "Videoredigering",
      "Lyd",
      "Visuelle effekter",
      "Webdesign",
    ],
    affiliation: { "@type": "EducationalOrganization", name: "Zealand" },
  };
  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: base,
    name: "Tobias Alstrup – Film og webdesign",
    inLanguage: "da-DK",
    publisher: { "@id": personId },
  };
  const workDescriptions = {
    "voksencrap.html":
      "Gruppeprojekt med korte how-to-film og en webapp til unge, der er flyttet hjemmefra. Tobias Alstrup stod for klipning, lyd og effekter; koncept, storyboard og optagelser var fælles.",
    "tattooshop.html":
      "Gruppeprojekt med research, personaer og hjemmesidedesign til en tatovør i Nykøbing Falster. Tobias Alstrups præcise individuelle bidrag og den endelige webversion skal bekræftes.",
    "vibe-n.html":
      "Gruppeprojekt: en mobil Figma-prototype, der samler kulturtilbud til unge i Nykøbing Falster. Tobias Alstrups præcise individuelle bidrag skal bekræftes.",
  };
  const webPage = {
    "@type":
      page.file === "om-mig.html"
        ? "ProfilePage"
        : page.file === "kontakt.html"
          ? "ContactPage"
          : page.file === "projekter.html"
            ? "CollectionPage"
            : "WebPage",
    "@id": canonical + "#webpage",
    url: canonical,
    name: page.title,
    description: page.description,
    inLanguage: "da-DK",
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
  };
  const graph = [person, website, webPage];
  if (workDescriptions[page.file]) {
    const workId = canonical + "#projekt";
    webPage.mainEntity = { "@id": workId };
    graph.push({
      "@type": "CreativeWork",
      "@id": workId,
      name: page.title.split(" | ")[0],
      url: canonical,
      description: workDescriptions[page.file],
      inLanguage: "da-DK",
      image: url(`assets/images/social/${page.image}.jpg`),
    });
  } else if (page.file === "projekter.html") {
    webPage.mainEntity = {
      "@type": "ItemList",
      itemListElement: Object.keys(workDescriptions).map((file, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: pages.find((p) => p.file === file).title.split(" | ")[0],
        url: url(file),
      })),
    };
  } else webPage.mainEntity = { "@id": personId };
  return {
    canonical,
    graph,
    html: `<!-- Site-metadata: genereret med npm run metadata -->
    <link rel="canonical" href="${escape(canonical)}">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <meta property="og:locale" content="da_DK">
    <meta property="og:site_name" content="Tobias Alstrup">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${escape(page.title)}">
    <meta property="og:description" content="${escape(page.description)}">
    <meta property="og:url" content="${escape(canonical)}">
    <meta property="og:image" content="${url(`assets/images/social/${page.image}.jpg`)}">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${escape(page.imageAlt)}">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replaceAll("<", "\\u003c")}</script>
    <!-- /Site-metadata -->`,
  };
}
export async function writeMetadata() {
  const { publicUrl } = JSON.parse(
    await fs.readFile("site.config.json", "utf8"),
  );
  const base = normalizeBase(publicUrl);
  for (const page of pages) {
    let html = await fs.readFile(page.file, "utf8");
    html = html
      .replace(
        /<title>[\s\S]*?<\/title>/,
        `<title>${escape(page.title)}</title>`,
      )
      .replace(
        /(<meta\s+name="description"\s+content=")[^"]*/,
        `$1${escape(page.description)}`,
      )
      .replace(/\s*<!-- Site-metadata:[\s\S]*?<!-- \/Site-metadata -->/, "")
      .replace("</head>", `${metadata(page, base).html}\n  </head>`);
    await fs.writeFile(page.file, html);
  }
  const locs = pages
    .map(
      (page) =>
        `  <url><loc>${escape(metadata(page, base).canonical)}</loc></url>`,
    )
    .join("\n");
  await fs.writeFile(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs}\n</urlset>\n`,
  );
  await fs.writeFile(
    "robots.txt",
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", base).href}\n`,
  );
  console.log(`Metadata, JSON-LD, sitemap og robots genereret til ${base}`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await writeMetadata();

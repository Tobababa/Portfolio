import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { HtmlValidate } from "html-validate";
import * as cssTree from "css-tree";
const pages = (await fs.readdir(".")).filter((file) => file.endsWith(".html"));
const validator = new HtmlValidate({ extends: ["html-validate:recommended"] });
let failures = 0;
for (const file of pages) {
  const source = await fs.readFile(file, "utf8");
  const result = await validator.validateString(source, file);
  if (!result.valid) {
    failures++;
    console.error(
      file,
      result.results.flatMap((r) => r.messages),
    );
  }
  for (const match of source.matchAll(
    /(?:href|src|poster)="([^"#]+)(?:#[^"]*)?"/g,
  )) {
    const url = match[1];
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    try {
      await fs.access(path.resolve(path.dirname(file), url));
    } catch {
      failures++;
      console.error("Manglende fil:", file, url);
    }
  }
}
for (const file of await fs.readdir("css")) {
  const errors = [];
  cssTree.parse(await fs.readFile("css/" + file, "utf8"), {
    positions: true,
    onParseError: (error) => errors.push(error.message),
  });
  if (errors.length) {
    failures++;
    console.error(file, errors);
  }
}
for (const dir of ["js", "scripts"])
  for (const file of (await fs.readdir(dir)).filter((f) => /\.m?js$/.test(f)))
    execFileSync(process.execPath, ["--check", dir + "/" + file]);
if (failures) process.exitCode = 1;
else
  console.log(
    "HTML, CSS, JavaScript og lokale filreferencer: OK (" +
      pages.length +
      " sider).",
  );

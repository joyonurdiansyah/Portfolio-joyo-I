import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const mapping = JSON.parse(
  await fs.readFile(path.join(root, "scripts", "img-map.json"), "utf8")
);

const targets = [
  "src/sections/Hero.jsx",
  "src/sections/Projects.jsx",
  "src/sections/Certifications.jsx",
];

let replacedCount = 0;
let missing = [];

for (const file of targets) {
  const abs = path.join(root, file);
  let content = await fs.readFile(abs, "utf8");
  let fileCount = 0;

  for (const [oldPath, newPath] of Object.entries(mapping)) {
    if (content.includes(oldPath)) {
      const count = content.split(oldPath).length - 1;
      content = content.split(oldPath).join(newPath);
      fileCount += count;
      replacedCount += count;
    }
  }

  await fs.writeFile(abs, content);
  console.log(`${file}: ${fileCount} refs updated`);
}

// Verify every referenced path now exists in public
const refs = [];
const srcRoot = path.join(root, "src");
for (const file of targets) {
  const abs = path.join(root, file);
  const content = await fs.readFile(abs, "utf8");
  const re = /(?:src|image):\s*["'](\/projects\/[^"']+|hero-bg[^"']+)["']/g;
  let m;
  while ((m = re.exec(content))) {
    if (!m[1].includes("/projects/") && !m[1].includes("hero-bg")) continue;
    refs.push(m[1]);
  }
}

for (const ref of refs) {
  const p = path.join(publicDir(root), ref);
  try {
    await fs.access(p);
  } catch {
    missing.push(ref);
  }
}

console.log(`\ntotal refs updated: ${replacedCount}`);
console.log(`referenced files verified: ${refs.length}`);
console.log(missing.length ? `MISSING: ${missing.join(", ")}` : "ALL referenced files exist ✓");

function publicDir() {
  return path.join(root, "public");
}
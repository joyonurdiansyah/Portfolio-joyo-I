import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const files = [
  "src/sections/Hero.jsx",
  "src/sections/Projects.jsx",
  "src/sections/Certifications.jsx",
];

const refs = [];
for (const f of files) {
  const c = await fs.readFile(path.join(root, f), "utf8");
  const re = /["'](\/(?:projects|hero-bg)[^"']+)["']/g;
  let m;
  while ((m = re.exec(c))) refs.push(m[1]);
}

const missing = [];
for (const r of refs) {
  try {
    await fs.access(path.join(root, "public", r));
  } catch {
    missing.push(r);
  }
}

console.log("refs found:", refs.length);
console.log("missing:", missing.length ? missing.join("\n  ") : "NONE ✓");
console.log("sample:", refs.slice(0, 5).join(" | "));
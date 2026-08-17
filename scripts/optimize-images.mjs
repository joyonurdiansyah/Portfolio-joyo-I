import sharp from "sharp";
import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const IMAGE_RE = /\.(jpe?g|png|webp)$/i;

const LIMITS = {
  profile: { max: 900, quality: 82 },
  hero: { max: 1600, quality: 78 },
  default: { max: 1200, quality: 80 },
};

function limitFor(relPath) {
  if (relPath.includes("porto/foto-profile")) return LIMITS.profile;
  if (relPath === "hero-bg.jpg" || relPath === "hero-bg.webp")
    return LIMITS.hero;
  return LIMITS.default;
}

function slug(name) {
  return name
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

async function walk(dir) {
  let entries = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) entries = entries.concat(await walk(full));
    else if (IMAGE_RE.test(entry.name)) entries.push(full);
  }
  return entries;
}

const files = await walk(publicDir);
const mapping = {}; // old public-relative path -> new public-relative path
let totalBefore = 0;
let totalAfter = 0;
let skipped = [];

for (const abs of files) {
  const rel = path.relative(publicDir, abs).replace(/\\/g, "/");
  const { max, quality } = limitFor(rel);
  const dir = path.dirname(abs);
  const ext = path.extname(abs);
  const base = path.basename(abs, ext);
  const newName = slug(base) + ".webp";
  const newAbs = path.join(dir, newName);

  const before = (await fs.stat(abs)).size;
  totalBefore += before;

  try {
    let img = sharp(abs, { failOn: "error" }).rotate();
    const meta = await img.metadata();
    const w = meta.width || 0;
    const h = meta.height || 0;
    const longest = Math.max(w, h);
    if (longest > max) {
      const scale = max / longest;
      img = img.resize(Math.round(w * scale), Math.round(h * scale));
    }
    const webpQuality = ext.toLowerCase() === ".png" ? Math.min(quality + 4, 88) : quality;
    const buffer = await img.webp({ quality: webpQuality, effort: 6 }).toBuffer();
    await fs.writeFile(newAbs, buffer);

    const oldRel = "/" + rel;
    const newRel = "/" + path.relative(publicDir, newAbs).replace(/\\/g, "/");
    mapping[oldRel] = newRel;

    await fs.unlink(abs); // remove original after successful webp
    totalAfter += buffer.length;
    console.log(
      `✓ ${rel}  ${(before / 1024).toFixed(0)} KB -> ${newName}  ${(buffer.length / 1024).toFixed(0)} KB`
    );
  } catch (err) {
    skipped.push({ rel, err: err.message });
    console.log(`✗ SKIP ${rel}: ${err.message}`);
  }
}

await fs.writeFile(
  path.join(root, "scripts", "img-map.json"),
  JSON.stringify(mapping, null, 2)
);

console.log("\n=== SUMMARY ===");
console.log(`files processed: ${files.length}`);
console.log(`skipped: ${skipped.length}`);
console.log(`total: ${(totalBefore / 1048576).toFixed(2)} MB -> ${(totalAfter / 1048576).toFixed(2)} MB`);
console.log(`reduction: ${((1 - totalAfter / totalBefore) * 100).toFixed(0)}%`);
if (skipped.length) {
  console.log("\nskipped details:");
  for (const s of skipped) console.log(`  ${s.rel}: ${s.err}`);
}
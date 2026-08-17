import sharp from "sharp";
import { promises as fs } from "node:fs";
import path from "node:path";

const dir = "public/projects/web";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function replaceFile(abs, buf, attempts = 20) {
  for (let i = 0; i < attempts; i++) {
    try {
      await fs.unlink(abs);
    } catch {
      await sleep(300);
      continue;
    }
    try {
      await fs.writeFile(abs, buf);
      return true;
    } catch {
      await sleep(300);
    }
  }
  return false;
}

const files = (await fs.readdir(dir)).filter((f) => f.endsWith(".webp"));

for (const f of files) {
  const abs = path.join(dir, f);
  const meta = await sharp(abs).metadata();
  const longest = Math.max(meta.width, meta.height);
  if (longest > 800) {
    const scale = 800 / longest;
    const w = Math.round(meta.width * scale);
    const h = Math.round(meta.height * scale);
    const buf = await sharp(abs).resize(w, h).webp({ quality: 80, effort: 6 }).toBuffer();
    const ok = await replaceFile(abs, buf);
    if (ok) {
      console.log(`${f}  ${meta.width}x${meta.height} -> ${w}x${h}  ${(buf.length / 1024).toFixed(0)}KB`);
    } else {
      console.log(`${f}  SKIP (file locked)`);
    }
  } else {
    console.log(`${f}  already small`);
  }
}

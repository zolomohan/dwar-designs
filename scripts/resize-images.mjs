// Runs after `next build`: writes each picture in out/ at every width that
// src/image-loader.ts can ask for.
import { readdir } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { imageWidths } from "../image-widths.mjs";

const folder = "out/_next/static/media";
const files = (await readdir(folder)).filter((f) => /\.(jpe?g|png)$/.test(f));
if (files.length === 0) throw new Error(`No pictures found in ${folder}`);

const jobs = files.flatMap((file) => imageWidths.map((width) => [file, width]));
const total = jobs.length;

async function work() {
  for (let job = jobs.pop(); job; job = jobs.pop()) {
    const [file, width] = job;
    const { name } = path.parse(file);
    await sharp(path.join(folder, file))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(folder, `${name}-${width}.webp`));
  }
}

sharp.concurrency(1);
await Promise.all(Array.from({ length: availableParallelism() }, work));
console.log(`Resized ${files.length} pictures into ${total} files.`);

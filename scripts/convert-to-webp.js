import sharp from "sharp";
import { join, dirname } from "path";
import { existsSync, statSync, renameSync } from "fs";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pubDir = join(__dirname, "..", "public");

const files = [
  { src: "bg.png",                dest: "bg.webp",                quality: 80 },
  { src: "Vlogo.png",             dest: "Vlogo.webp",             quality: 90 },
  { src: "dash.png",              dest: "dash.webp",              quality: 85 },
  { src: "RegistrationImage.jpg", dest: "RegistrationImage.webp", quality: 85 },
];

async function convert() {
  for (const f of files) {
    const srcPath = join(pubDir, f.src);
    if (!existsSync(srcPath)) { console.log(`SKIP (not found): ${f.src}`); continue; }
    const destPath = join(pubDir, f.dest);
    const tmpPath = destPath + ".tmp";
    try {
      await sharp(srcPath).webp({ quality: f.quality }).toFile(tmpPath);
      renameSync(tmpPath, destPath);
      const srcKB = Math.round(statSync(srcPath).size / 1024);
      const destKB = Math.round(statSync(destPath).size / 1024);
      console.log(`✓ ${f.src} (${srcKB}KB) -> ${f.dest} (${destKB}KB)`);
    } catch (e) {
      console.error(`✗ ${f.src}: ${e.message}`);
    }
  }
  console.log("Done.");
}

convert();

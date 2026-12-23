import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const scanDirs = [
  path.join(publicDir, 'images'),
  path.join(publicDir, 'projects'),
];
const outJsonPath = path.join(rootDir, 'src', 'data', 'imagePlaceholders.json');

const MAX_EDGE = 2048;
const SUPPORTED_EXT = new Set(['.webp', '.jpg', '.jpeg', '.png']);

function collectFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full));
    } else if (SUPPORTED_EXT.has(path.extname(entry.name).toLowerCase())) {
      results.push(full);
    }
  }
  return results.sort();
}

async function run() {
  const files = scanDirs.flatMap(collectFiles);
  const placeholders = {};

  for (const fullPath of files) {
    const ext = path.extname(fullPath).toLowerCase();
    const dir = path.dirname(fullPath);
    const baseName = path.basename(fullPath, ext);
    const targetWebpName = `${baseName}.webp`;
    const targetWebpPath = path.join(dir, targetWebpName);

    const inputBuffer = fs.readFileSync(fullPath);
    const image = sharp(inputBuffer);
    const meta = await image.metadata();
    const width = meta.width ?? 1200;
    const height = meta.height ?? 900;
    const needsResize = width > MAX_EDGE || height > MAX_EDGE;
    const needsConvert = ext !== '.webp';

    let finalBuffer = inputBuffer;
    let finalWidth = width;
    let finalHeight = height;

    if (needsResize || needsConvert) {
      const pipeline = sharp(inputBuffer).rotate();
      if (needsResize) {
        pipeline.resize({
          width: width >= height ? MAX_EDGE : undefined,
          height: height > width ? MAX_EDGE : undefined,
          withoutEnlargement: true,
        });
      }
      finalBuffer = await pipeline.webp({ quality: 84 }).toBuffer();
      const outMeta = await sharp(finalBuffer).metadata();
      finalWidth = outMeta.width ?? width;
      finalHeight = outMeta.height ?? height;

      fs.writeFileSync(targetWebpPath, finalBuffer);
      if (needsConvert && fs.existsSync(fullPath) && fullPath !== targetWebpPath) {
        fs.unlinkSync(fullPath);
      }
      console.log(`Optimized ${path.relative(publicDir, fullPath)} -> ${path.relative(publicDir, targetWebpPath)} (${finalWidth}x${finalHeight})`);
    }

    const thumbBuf = await sharp(finalBuffer)
      .resize({ width: 24 })
      .blur(2)
      .webp({ quality: 45 })
      .toBuffer();

    const webPath = '/' + path.relative(publicDir, targetWebpPath).replace(/\\/g, '/');
    placeholders[webPath] = {
      width: finalWidth,
      height: finalHeight,
      blurDataUrl: `data:image/webp;base64,${thumbBuf.toString('base64')}`,
    };
  }

  fs.mkdirSync(path.dirname(outJsonPath), { recursive: true });
  fs.writeFileSync(outJsonPath, JSON.stringify(placeholders, null, 2));
  console.log(`Wrote ${Object.keys(placeholders).length} blurred placeholders to src/data/imagePlaceholders.json`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

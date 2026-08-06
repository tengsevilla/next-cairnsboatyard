/**
 * One-off re-encode of the photos in public/.
 *
 * The originals are copied to _originals/ (gitignored) before anything is
 * written. Git history is the real archive - `git show <rev>:public/x.jpg`
 * recovers any original byte-for-byte.
 *
 *   node scripts/optimize-images.mjs          # dry run, prints the plan
 *   node scripts/optimize-images.mjs --apply  # actually rewrite the files
 */
import sharp from "sharp";
import { readdirSync, statSync, mkdirSync, copyFileSync, renameSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";

const APPLY = process.argv.includes("--apply");
const PUBLIC = "public";
const ARCHIVE = "_originals";

/**
 * maxEdge is the long edge in px. Each entry says how the file is actually used,
 * because that - not the source resolution - is what sets the target.
 */
const RULES = [
  // Carousel thumbnails, rendered at most ~360px wide.
  { match: /^public[\\/]services[\\/]maintenance-.*\.jpe?g$/i, maxEdge: 1280, quality: 78 },
  // Masonry tiles (~350px) AND full-screen lightbox slides on /gallery, which
  // yet-another-react-lightbox serves as a plain <img> straight from public/.
  // 1600 keeps the lightbox sharp on a laptop; 800 would look soft.
  { match: /^public[\\/]facility[\\/].*\.jpe?g$/i, maxEdge: 1600, quality: 78 },
  // Banner hero on /services, /services/details and /gallery.
  { match: /^public[\\/]hero-services-min-2\.jpg$/i, maxEdge: 2048, quality: 78 },
  // Full-bleed hero on /home.
  { match: /^public[\\/]hero-min\.jpg$/i, maxEdge: 1920, quality: 78 },
  // Inline photo on /home, rendered ~400px wide.
  { match: /^public[\\/]hero-3-min\.jpg$/i, maxEdge: 960, quality: 80 },
  // Yard manager portrait, rendered 100x100.
  { match: /^public[\\/]yardmanager\.jpg$/i, maxEdge: 600, quality: 80 },
  // WhatsApp glyph, rendered 24x24.
  { match: /^public[\\/]icon-whatsapp\.png$/i, maxEdge: 96 },
  // Header logo, rendered ~200x48.
  { match: /^public[\\/]newlogo\.png$/i, maxEdge: 600 },
  // Referenced by absolute URL from the EmailJS templates - keep the path and
  // dimensions generous, just strip the bloat.
  { match: /^public[\\/]logo\.png$/i, maxEdge: 367 },
  // Open Graph card. Must stay 1200x630 and stay a .png: app/layout.tsx
  // advertises that exact URL to crawlers.
  { match: /^public[\\/]og-boat-yard\.png$/i, maxEdge: 1200 },
  // contact-Us-bg.jpeg is already efficient (127KB) - deliberately not listed.
];

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const kb = (n) => `${String(Math.round(n / 1024)).padStart(6)}KB`;

const files = walk(PUBLIC).filter((f) => /\.(jpe?g|png)$/i.test(f));
let before = 0;
let after = 0;
let touched = 0;

for (const file of files) {
  const rule = RULES.find((r) => r.match.test(file));
  const size = statSync(file).size;
  before += size;

  if (!rule) {
    after += size;
    continue;
  }

  const meta = await sharp(file).metadata();
  const isPng = /\.png$/i.test(file);

  if (!APPLY) {
    console.log(
      `${kb(size)}  ${`${meta.width}x${meta.height}`.padEnd(11)} -> max ${rule.maxEdge}  ${file}`
    );
    touched++;
    continue;
  }

  // Archive the original before touching anything.
  const archived = join(ARCHIVE, relative(PUBLIC, file));
  if (!existsSync(archived)) {
    mkdirSync(dirname(archived), { recursive: true });
    copyFileSync(file, archived);
  }

  // sharp refuses to write to the file it is reading.
  const tmp = `${file}.tmp`;

  const pipeline = sharp(file)
    // Bake EXIF orientation into the pixels. These are phone photos and sharp
    // strips metadata on output - without this, rotated shots come out sideways.
    .rotate()
    .resize({
      width: rule.maxEdge,
      height: rule.maxEdge,
      fit: "inside",
      withoutEnlargement: true,
    });

  await (isPng
    ? pipeline.png({ compressionLevel: 9, palette: true, effort: 10 })
    : pipeline.jpeg({ quality: rule.quality, mozjpeg: true, chromaSubsampling: "4:4:4" })
  ).toFile(tmp);

  const newSize = statSync(tmp).size;

  // Never let an "optimisation" make a file bigger.
  if (newSize >= size) {
    const { unlinkSync } = await import("node:fs");
    unlinkSync(tmp);
    after += size;
    console.log(`${kb(size)} -> ${kb(newSize)}  SKIPPED (would grow)  ${file}`);
    continue;
  }

  renameSync(tmp, file);
  const out = await sharp(file).metadata();
  after += newSize;
  touched++;
  console.log(
    `${kb(size)} -> ${kb(newSize)}  ${`${meta.width}x${meta.height}`.padEnd(11)} -> ${`${out.width}x${out.height}`.padEnd(11)}  ${file}`
  );
}

console.log(
  `\n${APPLY ? "REWROTE" : "WOULD REWRITE"} ${touched} files` +
    (APPLY
      ? `\npublic/: ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(1)}MB ` +
        `(${Math.round((1 - after / before) * 100)}% smaller)`
      : "\nRe-run with --apply to write.")
);

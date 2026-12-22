#!/usr/bin/env node
/**
 * CardFilter Official Card Artwork Importer (macOS zero-dependency)
 *
 * Normalizes official card-face images (PNG/JPG/WebP/AVIF) to standard ISO/IEC 7810 ID-1
 * card aspect ratio (640x404, 1.586:1) into `public/cards/<slug>.webp` (or `.png` if `cwebp`
 * is not installed), then automatically runs `scripts/sync-card-artworks.mjs`.
 *
 * Usage:
 *   # Single file
 *   npm run cards:import-art -- ~/Downloads/kast-card.png kast-card
 *
 *   # Batch import a folder where filenames are <slug>.<ext>
 *   npm run cards:import-art -- ~/Downloads/card-art-batch/
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const ROOT = process.cwd();
const PUBLIC_CARDS_DIR = path.join(ROOT, "public", "cards");
const SYNC_SCRIPT = path.join(ROOT, "scripts", "sync-card-artworks.mjs");
const TARGET_W = 640;
const TARGET_H = 404;
const VALID_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

function hasCmd(cmd) {
  const res = spawnSync("which", [cmd], { stdio: "ignore" });
  return res.status === 0;
}

function normalizeSlug(raw) {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getDimensionsSips(filePath) {
  const out = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", filePath], {
    encoding: "utf8",
  });
  const wMatch = out.match(/pixelWidth:\s*(\d+)/);
  const hMatch = out.match(/pixelHeight:\s*(\d+)/);
  if (!wMatch || !hMatch) return null;
  return { w: Number(wMatch[1]), h: Number(hMatch[1]) };
}

function processSingleImage(inputPath, slug, useSips, useCwebp) {
  const cleanSlug = normalizeSlug(slug);
  if (!cleanSlug) {
    throw new Error(`Invalid slug for ${inputPath}`);
  }
  fs.mkdirSync(PUBLIC_CARDS_DIR, { recursive: true });

  const ext = path.extname(inputPath).toLowerCase();
  if (!useSips) {
    // Fallback on non-macOS: copy directly as-is
    const dest = path.join(PUBLIC_CARDS_DIR, `${cleanSlug}${ext}`);
    fs.copyFileSync(inputPath, dest);
    console.log(`  [copied] ${path.basename(inputPath)} -> public/cards/${path.basename(dest)}`);
    return;
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cardfilter-art-"));
  try {
    const tmpPng = path.join(tmpDir, `${cleanSlug}.png`);
    // Convert to PNG first so sips can inspect/crop/resize uniformly
    execFileSync("sips", ["-s", "format", "png", inputPath, "--out", tmpPng], {
      stdio: "ignore",
    });

    const dims = getDimensionsSips(tmpPng);
    if (dims && dims.w > 0 && dims.h > 0) {
      const targetRatio = TARGET_W / TARGET_H;
      const srcRatio = dims.w / dims.h;
      let cropW = dims.w;
      let cropH = dims.h;
      if (Math.abs(srcRatio - targetRatio) > 0.03) {
        if (srcRatio > targetRatio) {
          cropW = Math.round(dims.h * targetRatio);
        } else {
          cropH = Math.round(dims.w / targetRatio);
        }
        execFileSync("sips", ["-c", String(cropH), String(cropW), tmpPng], {
          stdio: "ignore",
        });
      }
      execFileSync("sips", ["-z", String(TARGET_H), String(TARGET_W), tmpPng], {
        stdio: "ignore",
      });
    }

    if (useCwebp) {
      const destWebp = path.join(PUBLIC_CARDS_DIR, `${cleanSlug}.webp`);
      execFileSync("cwebp", ["-quiet", "-q", "88", tmpPng, "-o", destWebp], {
        stdio: "ignore",
      });
      console.log(`  [webp ${TARGET_W}x${TARGET_H}] ${path.basename(inputPath)} -> public/cards/${cleanSlug}.webp`);
    } else {
      const destPng = path.join(PUBLIC_CARDS_DIR, `${cleanSlug}.png`);
      fs.copyFileSync(tmpPng, destPng);
      console.log(`  [png  ${TARGET_W}x${TARGET_H}] ${path.basename(inputPath)} -> public/cards/${cleanSlug}.png`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("-h") || args.includes("--help")) {
    console.log("Usage:");
    console.log("  npm run cards:import-art -- <image-file> [slug]");
    console.log("  npm run cards:import-art -- <directory-of-slug-images>");
    process.exit(0);
  }

  const inputArg = path.resolve(args[0]);
  if (!fs.existsSync(inputArg)) {
    console.error(`Error: path not found: ${inputArg}`);
    process.exit(1);
  }

  const useSips = hasCmd("sips");
  const useCwebp = hasCmd("cwebp");
  const stat = fs.statSync(inputArg);
  let imported = 0;

  if (stat.isDirectory()) {
    const entries = fs.readdirSync(inputArg).sort();
    for (const file of entries) {
      const ext = path.extname(file).toLowerCase();
      if (!VALID_EXTS.has(ext)) continue;
      if (file.startsWith(".") || file.startsWith("_")) continue;
      const slug = path.basename(file, ext);
      processSingleImage(path.join(inputArg, file), slug, useSips, useCwebp);
      imported += 1;
    }
  } else {
    const ext = path.extname(inputArg).toLowerCase();
    if (!VALID_EXTS.has(ext)) {
      console.error(`Error: unsupported image extension "${ext}". Supported: ${[...VALID_EXTS].join(", ")}`);
      process.exit(1);
    }
    const slug = args[1] || path.basename(inputArg, ext);
    processSingleImage(inputArg, slug, useSips, useCwebp);
    imported = 1;
  }

  if (imported === 0) {
    console.log("No valid images found to import.");
    return;
  }

  console.log(`\nImported ${imported} card artwork file(s). Running cards:sync-art...`);
  execFileSync(process.execPath, [SYNC_SCRIPT], { stdio: "inherit" });
}

main();

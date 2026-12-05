// News Image — Saturday 5 December 2026
// Entrypoint for the make.fun competition "news-image-20261205".
//
// The entry image (entry.png) was built in this same agent session by
// drawing 29 verified news stories of 5 December 2026 onto the
// illustrated front-page template that won the 3 December round.
// This program does not re-draw anything: it locates the finished
// image next to this script, verifies it byte for byte against the
// values recorded when it was built, and only then copies it to the
// output directory the grader reads.
//
// Run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Environment:
//   MAKEFUN_OUTPUT_DIR  directory to write entry.png into
//                       (default: /output — the grader's directory)
//
// Guarantees, checked before a single byte is written:
//   * the file is a real PNG (8-byte signature)
//   * its SHA-256 matches the hash of the image built in-session
//   * its size is exactly 184,532 bytes (well under the 1 MiB cap)
//   * its IHDR header says 1024 x 1024 pixels (the competition cap)
// Any failure aborts with a non-zero exit and a plain-English error;
// nothing half-written is left behind.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync, unlinkSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// --- The image this entry is. -------------------------------------------
// These three values were recorded at build time (Sat 5 Dec 2026, in
// this session) from the finished entry.png. If the file in the repo
// ever changes — a re-export, a stray edit, a corrupted checkout —
// the hash check below catches it before the grader ever sees it.
const EXPECTED_SHA256 =
  "aed36ce588d4a68b4bc92e4f4da5868b793ff5bfaa912c7487d222c95f9d86a3";
const EXPECTED_SIZE_BYTES = 184_532;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// Competition hard limit: an entry image may be at most 1 MiB.
const MAX_BYTES = 1_048_576;

// PNG file signature, the first 8 bytes of every PNG.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// Where the image lives: right next to this script, in the repo root.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const SOURCE_PATH = join(SCRIPT_DIR, "entry.png");

function fail(message: string): never {
  console.error(`[news-image-20261205] ERROR: ${message}`);
  process.exit(1);
}

function main(): void {
  console.log("[news-image-20261205] Verifying entry.png before copying…");

  // 1. The file has to exist and be a regular file.
  let stat;
  try {
    stat = statSync(SOURCE_PATH);
  } catch {
    fail(`entry.png not found next to main.ts (looked in ${SCRIPT_DIR}).`);
  }
  if (!stat.isFile()) {
    fail(`entry.png at ${SOURCE_PATH} is not a regular file.`);
  }

  // 2. Size gate first: refuse anything over the 1 MiB cap — the rule
  //    allows at most 1,048,576 bytes, so exactly 1 MiB still passes —
  //    and anything that is not exactly the built image's size.
  if (stat.size > MAX_BYTES) {
    fail(
      `entry.png is ${stat.size} bytes — over the 1 MiB ` +
        `(${MAX_BYTES} byte) competition limit. Refusing to submit it.`,
    );
  }
  if (stat.size !== EXPECTED_SIZE_BYTES) {
    fail(
      `entry.png is ${stat.size} bytes, expected exactly ` +
        `${EXPECTED_SIZE_BYTES} bytes. The image changed since it was built.`,
    );
  }

  const bytes = readFileSync(SOURCE_PATH);

  // 3. It must really be a PNG, not a file that happens to end in .png.
  if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail("entry.png does not start with the PNG signature — not a PNG file.");
  }

  // 4. Dimensions straight from the IHDR chunk (bytes 16–23, big-endian
  //    width then height). No image library, no decoding — just the
  //    header the PNG format itself guarantees.
  if (bytes.length < 24 || bytes.toString("ascii", 12, 16) !== "IHDR") {
    fail("entry.png has no IHDR chunk where a PNG must have one.");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  console.log(`[news-image-20261205] IHDR dimensions: ${width}x${height}`);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(
      `entry.png is ${width}x${height}, expected ` +
        `${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}. Wrong size for this entry.`,
    );
  }

  // 5. SHA-256 over the whole file — the check that catches any change
  //    the size and header checks cannot see.
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  console.log(`[news-image-20261205] SHA-256: ${sha256}`);
  if (sha256 !== EXPECTED_SHA256) {
    fail(
      "entry.png hash mismatch — the image is not the one built for " +
        "5 December 2026. Refusing to submit a different image.",
    );
  }

  console.log(
    `[news-image-20261205] Verified: ${stat.size} bytes, ` +
      `${width}x${height}, hash matches the built image.`,
  );

  // 6. All checks passed — write the copy.
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  const outPath = join(outDir, "entry.png");
  mkdirSync(outDir, { recursive: true });
  copyFileSync(SOURCE_PATH, outPath);

  // 7. Confirm what actually landed on disk, so a silent partial
  //    write cannot pass unnoticed.
  const written = readFileSync(outPath);
  const writtenHash = createHash("sha256").update(written).digest("hex");
  if (written.length !== EXPECTED_SIZE_BYTES || writtenHash !== EXPECTED_SHA256) {
    // A bad copy must not sit in the output directory looking like a
    // valid entry — remove it before giving up.
    try {
      unlinkSync(outPath);
    } catch {
      // Nothing more we can do about the file; the error below is the
      // part that matters.
    }
    fail(
      `output verification failed: ${outPath} was ${written.length} bytes ` +
        `with SHA-256 ${writtenHash}. The copy did not land intact, ` +
        `so it was removed.`,
    );
  }

  console.log(`[news-image-20261205] Wrote ${outPath} (${written.length} bytes).`);
  console.log("[news-image-20261205] Done — entry ready for the gate.");
}

main();

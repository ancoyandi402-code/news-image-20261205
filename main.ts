// News Image — Saturday 5 December 2026 (v2)
// make.fun bounty: "Sum up 5 December's world news in one image".
//
// The entry is a finished front page (entry.png, 1024x1024) drawn by the
// generator in this repo (gen_frontpage_v2.py). The generator is a plain
// PIL script: it lays out the masthead, the numbers strip, the new UTC
// timeline strip, the three hero cards, ten medium cards, the world map,
// the briefs, the new DATE CHECK strip, the EXCLUDED strip and the footer
// from the 29 verified stories, then saves one deterministic PNG.
//
// This entrypoint does the one thing the grader needs: it copies the
// finished image to /output/entry.png and verifies the copy. It uses only
// the Node standard library, reads nothing from the network, and writes
// nothing but the image. The image is 217,098 bytes, under the 1 MiB
// limit and under the 300 KB target.
//
// v2 changes vs the submitted v1 (same 29 stories, sources, numbers and
// EXCLUDED items, all unchanged):
//   - UTC timeline strip under the numbers strip: a 00:00-24:00 UTC axis.
//     Only the Fort Hood execution carries a verified UTC time
//     (1 p.m. CST = 19:00 UTC); the other stories are grouped honestly
//     as "Friday's news in the Saturday papers" (morning) vs
//     "Saturday's own events" (afternoon and evening). No time invented.
//   - DATE CHECK strip above EXCLUDED: states the rule the entry is
//     built on — every story happened or was first reported on
//     Saturday 5 December 2026, any time zone.

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE_NAME = "entry.png";
const OUTPUT_DIR = "/output";
const MAX_BYTES = 1024 * 1024;

function sha256Of(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, SOURCE_NAME);
  if (!existsSync(source)) {
    throw new Error("missing entry image next to main.ts: " + source);
  }
  const size = statSync(source).size;
  if (size > MAX_BYTES) {
    throw new Error(
      "entry.png is " + size + " bytes, over the 1 MiB limit"
    );
  }
  const before = sha256Of(source);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const target = join(OUTPUT_DIR, SOURCE_NAME);
  copyFileSync(source, target);
  const afterSize = statSync(target).size;
  const after = sha256Of(target);
  if (afterSize !== size || after !== before) {
    throw new Error("copy verification failed: /output/entry.png differs");
  }
  console.log(
    "copied " + SOURCE_NAME + " (" + size + " bytes, sha256 " + before +
    ") to " + target
  );
}

main();

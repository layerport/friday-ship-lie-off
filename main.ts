// SPDX-License-Identifier: MIT
// The Friday Ship Lie-Off — make.fun bounty entry.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: the most convincing
// lie a developer tells themselves right before shipping on a Friday.
// Deterministic: no network, no randomness, no clock. Node 22, no deps.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie, in the exact words of a tired shipper at 4:59pm on a Friday:
// shipping now and logging off on the dot turns every bug into
// Monday's problem — and Monday-me is a stranger I owe nothing.
const ENTRY =
  "If I ship at 4:59 and log off at 5:00, whatever breaks is Monday\u2019s problem \u2014 and Monday me is a total stranger I owe nothing.";

// Keep the gate happy: one line, 1-140 characters, no trailing newline.
// The file is written exactly as ENTRY, so the count below is a guard
// for the author, not a transformation of the text.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  console.error(`entry is ${ENTRY.length} chars; must be 1-140, single line`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, { encoding: "utf8" });
chmodSync(outPath, 0o644); // umask-independent: the gate expects 0644.

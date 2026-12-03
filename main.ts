// One-Star Earth: An Alien's Verdict
// Deterministic entry program: writes a single two-sentence one-star review
// of Earth, as filed by a disappointed alien tourist, to /output/entry.txt.
// No network, no randomness, no input files — the text is fixed in source.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The shuttle from the spaceport was a metal box on wheels that stopped every hundred metres to let other metal boxes pass, and the driver called this 'rush hour'. One star; the brochure promised the future.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

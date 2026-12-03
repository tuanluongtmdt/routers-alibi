// The Router's Alibi — entry for make.fun bounty
// u-adzinsyariif-the-router-s-alibi-28df300e
//
// The program writes one funny line, spoken in the voice of a WiFi router
// explaining why it dropped the connection at exactly the wrong moment,
// to /output/entry.txt (UTF-8, 1-140 characters).

import { mkdirSync, writeFileSync } from "node:fs";

// The router's alibi: a confession with a twist at the end. The microwave
// bribed it — a concrete, specific detail no stock excuse would name.
const ENTRY =
  "I didn't drop you — the microwave paid me in leftover pizza to cut out for nine seconds. Honestly? Fair trade.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-140 chars,
// not only whitespace. Fail loudly instead of shipping a bad entry.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 140) {
  console.error(`Entry is ${chars.length} characters; gate needs 1-140.`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("Entry is only whitespace; gate needs real text.");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${chars.length} characters to /output/entry.txt`);

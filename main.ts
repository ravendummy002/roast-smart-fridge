// Roast the Smart Fridge — one line roasting a smart fridge.
// make.fun entry for
// u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9.
// Writes the roast, one line, to /output/entry.txt.
//
// The roast works because the fridge is wrong in the most
// specific way possible: it texts that the milk is gone while
// its owner is holding the milk. The fridge has Wi-Fi, a camera
// and total confidence — and still cannot see what is in front
// of it. Smart appliance, dumb witness.

import * as fs from "node:fs";

const roast =
  "My smart fridge texts me that I'm out of milk while I'm holding the milk. It has Wi-Fi, a camera, and the confidence of a man who never opened a fridge.";

const LIMIT = 160;

if (roast.length < 1 || roast.length > LIMIT) {
  throw new Error(`roast must be 1-${LIMIT} characters; got ${roast.length}`);
}
if (roast.trim() === "" || roast.includes("\n")) {
  throw new Error("roast must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", roast, "utf8");
console.log(`wrote /output/entry.txt (${roast.length} characters)`);
console.log(roast);

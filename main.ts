// The Strangest Gift Tag Under the Christmas Tree
//
// Three candidate angles I considered:
// 1. The surrender: "To: The cat. From: The Christmas tree. You won —
//    please accept this surrender, wrapped in tinsel." A clear visual
//    and a real To/From tag shape, but cats versus Christmas trees is
//    well-trodden holiday territory, so it risks feeling familiar.
// 2. The apology sweater: a tag to a houseplant apologising for calling
//    it unkillable, with a tiny sweater as both gift and apology. Warm
//    and strange, though the joke needs the reader to picture the gift.
// 3. The peace offering: the household smoke detector — famous for
//    beeping at 3 a.m. when its battery dies — leaves Dad a gift tag
//    apologising, and the present inside is batteries.
//
// Self-review: angle 3 wins. The sender is genuinely strange (an
// appliance writing a gift tag), the grievance is instantly recognisable
// to anyone who has been woken by a dying smoke alarm, and the twist is
// double-edged: the batteries are a peace offering that also happen to
// benefit the giver. It avoids coal, socks, "do not open" and naughty-list
// stock jokes, reads as one self-contained tag, and lands well under the
// 120-character limit.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "To Dad, from the smoke detector: sorry for the 3 a.m. beeping. The batteries inside are my peace offering.";

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single gift-tag line, no line breaks");
}
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line must be 1-120 characters, got ${LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`${LINE.length} characters`);

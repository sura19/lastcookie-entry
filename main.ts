// One-line excuse for eating the last Christmas cookie.
// Angle picked from a sweep of the visible field: Santa, witness,
// custody-battle and Grandma's-note lines were crowded, while a
// brother charging for the cookie was absent (0 of 46 visible texts
// on the second sweep, against 15 Santa lines). Revised after running
// the first draft: "charge me ... for it" reads clearer and shorter
// than "sell it back to me", and the specific detail (five dollars,
// again) still lands at the end of the line.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I ate the last Christmas cookie before my brother could charge me five dollars for it again.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", excuse + "\n", "utf8");

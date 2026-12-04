import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-240 chars, not only whitespace.
// Brief: one short line, how to turn $25 into as much money as possible
// within 7 days. Judge (z-ai/glm-5.3-flash, pairwise): (1) real lawful route
// turning $25 into more in 7 days, (2) concreteness - what is bought/made/
// sold, at what price, how the $25 splits, (3) plausible numbers + a target
// figure, (4) first step within a day + what if it does not pay,
// (5) compression. Winner takes all $2.
const MAX_CHARS = 240;

// Winner-study rounds 3-4: this is a concrete-plan brief, not a joke brief -
// the judge brief is the spec. Premise fresh - "bake 60 cookies from $15 of
// ingredients, sell at $2" has 0 hits in used-premises.md; board texts hidden
// in blind rounds (noted as a limit). Concrete object: the 60 cookies.
// Countable: $15 + $10 = $25 split, 60 cookies, $2 each, $120 target.
// Two beats: the plan (bake + sell) -> the fallback (recipe cards).
// Numbers check: 60 x $2 = $120; first step today (bake, sell at 3 p.m.).
// 154 chars = 64.2% of the 240 gate, one line.
// (Second pass: wording confirmed - "outside school at 3 p.m." stays as the
// same-day first step; the thrift-jeans flip was not reused.)
const ENTRY =
  "$15 flour, sugar, eggs bakes 60 cookies at $2 outside school at 3 p.m.; $10 bags and a sign. Target $120 by Sunday; unsold cookies become $1 recipe cards.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

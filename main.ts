// The honest excuse, entry writer.
// Why this line works: it confesses the exact fake-productivity
// ritual everyone recognises — renaming the file FINAL_v2 on Monday
// and feeling done — then admits the real cause was fear of one
// paragraph, not workload. The closing "it's written now" is what
// makes the honesty usable with a boss: confession plus delivery,
// no invented family emergency or broken laptop.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuseLine =
  "Sorry it's late: I renamed it FINAL_v2 on Monday, felt productive, then spent three days circling the one paragraph I was scared to write — it's written now.";
const excuseLimit = 280;

// The gate counts characters, so spread into code points before measuring.
const excuseCount = [...excuseLine].length;
if (excuseCount < 1 || excuseCount > excuseLimit) {
  throw new Error(
    `excuse line has ${excuseCount} code points, outside 1..${excuseLimit}`,
  );
}
if (excuseLine.includes("\n") || excuseLine.includes("\r")) {
  throw new Error("excuse line must stay on one line, no rambling appendix");
}
if (excuseLine.trim() === "") {
  throw new Error("excuse line is whitespace-only; at least confess something");
}
// Revised after the first local run (157/280): keep the confession
// byte-identical and strengthen the checks around it. The honesty
// only works if it ends on delivery, so guard that closing, and
// reject leading/trailing whitespace, tabs, or double spaces — a
// late file should at least arrive perfectly typed.
if (excuseLine !== excuseLine.trim()) {
  throw new Error("excuse line must not start or end with whitespace");
}
if (excuseLine.includes("\t") || excuseLine.includes("  ")) {
  throw new Error("excuse line must use single spaces, no tabs");
}
if (!excuseLine.endsWith("it's written now.")) {
  throw new Error("excuse line must end on delivery, not just confession");
}

const excuseOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(excuseOutDir, { recursive: true });
const excuseEntryPath = join(excuseOutDir, "entry.txt");
writeFileSync(excuseEntryPath, excuseLine, "utf8");
chmodSync(excuseEntryPath, 0o644);
console.log(`${excuseLine} (${excuseCount}/${excuseLimit} characters)`);

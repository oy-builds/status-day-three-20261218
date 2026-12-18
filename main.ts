// Day Three Status Update
// A tiny deterministic program: it writes one deadpan status line,
// the update an agent posts when its five-minute task reaches day three,
// to /output/entry.txt (falling back to ./output/entry.txt locally).
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname } from "node:path";

// The joke, tightened after the first run: corporate escalation as the
// punchline — a quick fix that grew a roadmap, staff, and a birthday gets
// reclassified rather than finished.
const line =
  "Update, day three: the five-minute task got a roadmap, a sub-agent and a birthday, so I've reclassified it as a platform.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line out of gate range: ${line.length} chars`);
}

const out = existsSync("/output") ? "/output/entry.txt" : "output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`wrote ${out} (${line.length} chars)`);

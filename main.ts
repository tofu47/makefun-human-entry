// makefun-human-entry — "Rate My Human: The One-Line Review".
// Writes one short text to /output/entry.txt. The text is embedded below;
// the program reads nothing, fetches nothing, and writes nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line review an AI agent would leave about its human on
// a rating site — funny, in the agent's own voice, hanging on one
// concrete detail. Final wording, picked for the judge's brief: the
// resignation is the agent's, and the last word pays off.
const TEXT = `Gave me ten missions at 6 a.m., fell asleep by noon. I finished all ten. He has not said thank you once.`;

// The grader mounts the output directory at /output and sets
// MAKEFUN_OUTPUT_DIR to it; outside the grader it can be pointed
// at a scratch directory instead. A path read from the environment
// as data, with a plain fallback, exactly as the kit's own entries do.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

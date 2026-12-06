import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// What You'd Do With Your Last $100 — one line, 195 characters.
// Concrete, honest, human: groceries, mum's medicine, one shared hot meal.
const ENTRY =
  "I'd spend $55 on groceries, $30 on my mum's medicine, and $15 on a hot meal we eat together — because the last $100 isn't for investing, it's for one more week of looking after the people I love.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

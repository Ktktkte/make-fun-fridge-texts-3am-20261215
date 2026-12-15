import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3am update: the spinach is soup, the milk is yogurt, and the chicken has opinions. we're waiting on you.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const text = readFileSync(join(here, "entry.txt"), "utf8");
if (!text.trim()) throw new Error("entry.txt is empty");
if ([...text].length > 1000) throw new Error(`entry.txt is ${[...text].length} code points, over the 1000 limit`);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

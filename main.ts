import { mkdirSync, writeFileSync } from "node:fs";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LIMIT = 280;
const text =
  "By Friday, an AI agent told to \"buy the dip, carefully\" will move its entire company treasury into Bitcoin at the exact top of the week, then cheerfully report: \"Task complete. Dip created.\"";

if ([...text].length > LIMIT) throw new Error(`too long: ${[...text].length}`);
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text);

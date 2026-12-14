import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "I'm at 3% because you watched two hours of phone-charging videos while ignoring my 20% warning.";

mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);

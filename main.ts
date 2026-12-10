import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

const LETTER = [
  "Dear future me,",
  "",
  "In May 2021 my ETH hit $4,200, the exact roof quote on Dad's fridge. I said \"just till $6,000.\" By July it was $1,900. By November Dad was emptying buckets while I refreshed a chart that couldn't fix his ceiling. A gain isn't money until it pays for something you can touch. Now every buy gets a bill attached, and when the balance covers it, I sell and pay. If the chart is green when you read this, check what's leaking at home before you check the price.",
  "",
  "Love, me at 27",
].join("\n");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, LETTER, "utf8");
}

main();

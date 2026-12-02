// Midnight hot-honey peanut-butter toast — one slice, three pantry
// ingredients, two minutes flat. Node 22+, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Midnight hot-honey toast: toast one slice of bread, spread peanut butter, drizzle honey, dust with chili flakes — sweet, spicy, crunchy, ready in two minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);

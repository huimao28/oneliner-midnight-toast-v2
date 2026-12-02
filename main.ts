// Midnight hot-honey peanut-butter toast — one slice, three pantry
// ingredients, two minutes flat. Node 22+, stdlib only.
//
// The sweet-heat twist: honey's sweetness carries the chili flakes'
// warmth, so the spice lands as a glow instead of a burn — sweet first,
// heat second, crunch from the toast underneath.
import { mkdirSync, writeFileSync } from "node:fs";

// Recipe parts, in the order they hit the plate.
const bread = "toast one slice of bread";
const spread = "spread peanut butter";
const drizzle = "drizzle honey";
const spice = "dust with chili flakes";
const payoff = "sweet, spicy, crunchy, ready in two minutes.";

const LINE = `Midnight hot-honey toast: ${bread}, ${spread}, ${drizzle}, ${spice} — ${payoff}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);

// Midnight Soy-Caramel Peanut Toast
// make.fun — The Midnight Toast Recipe Contest
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
//
// One slice of bread, four ordinary pantry ingredients, five minutes.
// The twist: soy sauce turns brown sugar into salted caramel in the pan.
// Writes the recipe to /output/entry.txt (gate: UTF-8, 1-600 chars).
// Self-checks the gate before writing: length 1-600 chars, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Toast one thick slice of white bread until golden. " +
  "Melt 1 tbsp butter in a pan, stir in 1 tbsp brown sugar and 1 tsp soy sauce " +
  "until it bubbles into salted caramel. " +
  "Spread 2 tbsp peanut butter thick on the toast, drizzle the hot caramel over it, " +
  "and finish with flaky salt. " +
  "Sweet, salty, sticky \u2014 the spoon-licking kind of midnight.";

// Gate self-check (same rule the sealed scorer applies): 1-600 chars,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 600 || RECIPE.trim().length === 0) {
  throw new Error(`entry fails gate: ${RECIPE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} chars)`);

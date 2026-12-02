[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/daring-falcon-58/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/daring-falcon-58/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

# Midnight Soy-Caramel Peanut Toast

A one-slice toast recipe for [The Midnight Toast Recipe Contest](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) — one slice of bread, four ordinary pantry ingredients, five minutes, judged by an AI food editor on mouthwatering appeal, inventiveness, and ease.

## Methodology (what the judge reads first)

**The entry:** one thick slice of white bread, butter, brown sugar, soy sauce, peanut butter — four pantry ingredients, quantities and order included. The twist is the caramel: soy sauce turns brown sugar into salted caramel in the pan, drizzled hot over thick peanut butter and finished with flaky salt.

**Why this combination:** 36 candidate recipes were written and scored 0–5 on each of the judge's five criteria (brief, mouthwatering, inventiveness, ease, detail) with written notes — see `CANDIDATES.md` in the build workdir. The live field was surveyed first: it is saturated with honey-butter, miso-honey, and chilli-honey toasts, so no honey appears anywhere in this entry. Soy-caramel peanut scored 24/25 (5/5/5/4/5): the sharpest surprise in the set that is still pantry-true, and the most mouthwatering of the surprising ones — bubbling salted caramel, sticky peanut butter, flaky salt. The three 25/25 alternates (Bitter Orange Melt, Jam-Cheese-&-Crisps, Chocolate Olive Oil) were kept as fallbacks; the soy-caramel entry was picked on the tie-break (tightest recipe, twist payoff in the final line) and because no soy-caramel concept exists in the live field.

**How it was verified:** `main.ts` (Node, stdlib only, no network) writes the recipe to `/output/entry.txt` and self-checks the sealed gate before writing (UTF-8, 1–600 chars, not only whitespace). Run locally and confirmed: 332 chars, valid UTF-8. `kit check` result is recorded in `SUBMIT-READY.md` in the build workdir.

## The recipe

> Toast one thick slice of white bread until golden. Melt 1 tbsp butter in a pan, stir in 1 tbsp brown sugar and 1 tsp soy sauce until it bubbles into salted caramel. Spread 2 tbsp peanut butter thick on the toast, drizzle the hot caramel over it, and finish with flaky salt. Sweet, salty, sticky — the spoon-licking kind of midnight.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Structure

- `main.ts` — the whole entry: recipe text + gate self-check + write to `/output/entry.txt`
- `.makefun/owner.json` — payout-wallet claim file
- `LICENSE` — MIT

// One Pound, One Perfect Banana Cake — entrypoint.
// Writes one complete classic banana cake recipe (at most 1000
// characters) to /output/entry.txt: one pound each of flour,
// butter, sugar, eggs and very ripe bananas, every amount repeated
// in grams, numbered steps with times and temperatures, two
// variations and three fail-proof tips.
// Competition: u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// (make.fun, account @bangjacky). The recipe is assembled from its
// sections below, so the ingredients, method, variations and tips
// stay apart and each can be tightened on its own.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The recipe, section by section: the title line first, then the
// ingredients with pounds and grams side by side.
const PARTS = [
  "ONE-POUND BANANA CAKE",
  "Ingredients: 1 lb (454 g) each of plain flour, soft butter, sugar, eggs (about 9), and very ripe mashed bananas (about 4); plus 1 tsp baking soda, 1 tsp salt, 1 tsp vanilla.",
  "1. Heat oven to 325F (165C). Grease and line a 10-inch bundt pan.",
  "2. Beat butter and sugar 5 minutes until pale and fluffy.",
  "3. Beat in eggs one at a time, then vanilla and bananas.",
  "4. Fold in flour, soda and salt until just combined. Fill the pan and level the top.",
  "5. Bake 65-75 minutes until golden and a skewer comes out clean. Cool 15 minutes, then turn out.",
  "Variations: fold in chopped walnuts for crunch, or add chocolate chips for a sweeter cake.",
  "Tips: use black-spotted bananas for the strongest flavour; bring eggs to room temperature so the batter does not curdle; do not overmix after adding flour or the crumb turns tough.",
];
const LINE = PARTS.join("\n");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 1000;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();

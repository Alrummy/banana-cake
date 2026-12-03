const fs = require('fs');
const path = require('path');

// The angle: a true pound cake, where even the bananas are weighed in pounds.
const text = 'ONE-POUND BANANA CAKE (1 loaf, about 2 lb batter). You need: 1 lb ripe bananas (about 3, black spots = sweetest), 0.5 lb plain flour, 0.5 lb sugar, 0.25 lb melted butter, 2 eggs, 1 tsp baking soda, 0.5 tsp salt, 1 tsp vanilla, 0.25 lb chopped walnuts (optional). Steps: 1) Heat oven to 175C, grease a loaf tin. 2) Mash bananas with a fork, stir in butter, sugar, eggs, vanilla. 3) Fold in flour, soda, salt until just mixed - lumps are fine. 4) Fold in walnuts, pour into tin. 5) Bake 55-60 min until a skewer comes out clean. Cool 15 min before slicing. Variations: A) Swap walnuts for 0.25 lb chocolate chips. B) Add 1 tsp cinnamon + 0.1 lb raisins for a spiced loaf. Tips: 1) Overripe bananas = more sugar, so cut sugar to 0.4 lb if bananas are very black. 2) Do not overmix or the crumb turns rubbery. 3) Day-2 slices toast beautifully with butter.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');

// Data pohon: diambil dari RedemptionTree (aset SVG, slot buah, achievement)

export const FRUITS_PER_TREE = 9;

export const CARD_ART_SRC = "/pohon-tebus/bg-card2.png"; // 870 x 1200

export const TREE_ASSETS = [
  "/pohon-tebus/pohon-tebus-1.svg",
  "/pohon-tebus/pohon-tebus-2.svg",
  "/pohon-tebus/pohon-tebus-3.svg",
  "/pohon-tebus/pohon-tebus-4.svg",
  "/pohon-tebus/pohon-tebus-5.svg",
  "/pohon-tebus/pohon-tebus-6.svg",
  "/pohon-tebus/pohon-tebus-7.svg",
] as const;

export const MAX_TREES = TREE_ASSETS.length;
export const MAX_REDEMPTIONS = MAX_TREES * FRUITS_PER_TREE;

// [left %, top %, rotate deg]
type Slot = readonly [number, number, number];

export const FRUIT_SLOTS_BY_TREE: readonly (readonly Slot[])[] = [
  [[39,34,-8],[51,31,5],[62,35,8],[32,46,-5],[46,44,6],[59,45,-4],[70,49,7],[41,56,-6],[56,57,5]],
  [[36,29,-7],[48,24,5],[61,27,8],[71,34,-5],[42,37,6],[55,35,-4],[64,42,7],[35,47,-6],[51,49,5]],
  [[38,34,-8],[50,30,5],[62,34,8],[29,43,-5],[44,41,6],[57,42,-4],[69,45,7],[39,51,-6],[54,52,5]],
  [[38,29,-8],[50,24,5],[62,28,8],[29,38,-5],[43,36,6],[56,36,-4],[69,40,7],[38,47,-6],[54,48,5]],
  [[38,30,-8],[50,26,5],[62,30,8],[29,39,-5],[43,37,6],[56,38,-4],[69,42,7],[38,49,-6],[54,50,5]],
  [[35,29,-8],[48,25,5],[61,28,8],[25,37,-5],[40,34,6],[54,34,-4],[68,38,7],[35,47,-6],[52,47,5]],
  [[35,28,-8],[48,24,5],[62,28,8],[25,37,-5],[40,34,6],[54,35,-4],[69,39,7],[35,47,-6],[52,48,5]],
];

export interface TreeSpecies {
  level: number;
  name: string;
  subtitle: string;
  japanese: string;
  funFact: string;
  strength: string;
  signature: string;
  image: string;
}

export const TREE_SPECIES: TreeSpecies[] = [
  { level: 1, name: "SEED", subtitle: "FIRST STEP", japanese: "これは始まりへの一歩", funFact: "Every meaningful change starts with one small action.", strength: "Consistency", signature: "START SMALL", image: TREE_ASSETS[0] },
  { level: 2, name: "SPROUT", subtitle: "NEW GROWTH", japanese: "小さな芽が育っていく", funFact: "Small habits become stronger when repeated.", strength: "Habit", signature: "KEEP GOING", image: TREE_ASSETS[1] },
  { level: 3, name: "SAPLING", subtitle: "GROWING STRONG", japanese: "少しずつ大きくなる", funFact: "Growth is built from many tiny decisions.", strength: "Patience", signature: "STAY ROOTED", image: TREE_ASSETS[2] },
  { level: 4, name: "YOUNG TREE", subtitle: "GROWING BALANCE", japanese: "自然とのバランス", funFact: "Healthy growth needs balance between action and rest.", strength: "Balance", signature: "GROW WELL", image: TREE_ASSETS[3] },
  { level: 5, name: "GROVE", subtitle: "GROWING IMPACT", japanese: "一人の行動が広がっていく", funFact: "One sustainable action can inspire another person.", strength: "Impact", signature: "INSPIRE", image: TREE_ASSETS[4] },
  { level: 6, name: "FOREST", subtitle: "EARTH GUARDIAN", japanese: "地球を守る力", funFact: "Collective actions create a bigger environmental impact.", strength: "Care", signature: "PROTECT", image: TREE_ASSETS[5] },
  { level: 7, name: "ANCIENT TREE", subtitle: "EARTH LEGACY", japanese: "未来へ残す自然", funFact: "The strongest legacy is the one that lasts beyond us.", strength: "Legacy", signature: "LEAVE GREEN", image: TREE_ASSETS[6] },
];

export function getTreeSpecies(treeNumber: number): TreeSpecies {
  const index = Math.min(Math.max(treeNumber, 1), MAX_TREES) - 1;
  return TREE_SPECIES[index];
}
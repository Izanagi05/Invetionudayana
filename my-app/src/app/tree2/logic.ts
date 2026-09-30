import type { Redemption } from "../../lib/redemptions";
import { FRUITS_PER_TREE, MAX_REDEMPTIONS, MAX_TREES } from "./treeData";

export interface CompletedTree {
  id: string;
  username: string;
  treeNumber: number;
  redeemedSins: number;
  completedAt: string;
}

// 1 aksi penebusan = 1 buah. 1 pohon = 9 buah. Total 7 pohon.
export const REDEMPTIONS_PER_TREE = FRUITS_PER_TREE;

const TREE_HISTORY_KEY = "karmaBumiTreeHistory";
const TREE_GROWTH_EVENT_KEY = "karmaBumiTreeGrowthEvent";

export interface TreeGrowthEvent {
  username: string;
  redemptionCount: number;
  treeNumber: number;
  fruitCount: number;
  occurredAt: string;
}

export interface TreePlot {
  id: string;
  treeNumber: number;
  fruitCount: number;
  status: "growing" | "waiting";
}

/** Pohon aktif & jumlah buah, sama seperti logic RedemptionTree */
function getFruitState(redeemedCount: number) {
  const count = Math.min(Math.max(redeemedCount, 0), MAX_REDEMPTIONS);
  const activeTreeIndex =
    count === 0
      ? 0
      : Math.min(Math.floor((count - 1) / FRUITS_PER_TREE), MAX_TREES - 1);
  const fruitCount = count === 0 ? 0 : ((count - 1) % FRUITS_PER_TREE) + 1;
  const completedCount = Math.min(
    Math.floor(count / FRUITS_PER_TREE),
    MAX_TREES,
  );
  return { count, activeTreeIndex, fruitCount, completedCount };
}

function readTreeHistory(): CompletedTree[] {
  const value = localStorage.getItem(TREE_HISTORY_KEY);
  if (!value) return [];

  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? (parsed as CompletedTree[]) : [];
  } catch {
    localStorage.removeItem(TREE_HISTORY_KEY);
    return [];
  }
}

export function getTreeHistory(username: string): CompletedTree[] {
  return readTreeHistory().filter((tree) => tree.username === username);
}

export function syncTreeHistory(
  username: string,
  redeemedCount: number,
): CompletedTree[] {
  const allTrees = readTreeHistory();
  const userTrees = allTrees.filter((tree) => tree.username === username);
  const { completedCount } = getFruitState(redeemedCount);
  const missingTrees = Array.from(
    { length: Math.max(completedCount - userTrees.length, 0) },
    (_, index) => ({
      id: `tree-${Date.now()}-${userTrees.length + index + 1}`,
      username,
      treeNumber: userTrees.length + index + 1,
      redeemedSins: (userTrees.length + index + 1) * FRUITS_PER_TREE,
      completedAt: new Date().toISOString(),
    }),
  );

  if (missingTrees.length === 0) return userTrees;

  localStorage.setItem(
    TREE_HISTORY_KEY,
    JSON.stringify([...allTrees, ...missingTrees]),
  );
  return [...userTrees, ...missingTrees];
}

export function getTreeProgress(redemptions: Redemption[]) {
  const { count, activeTreeIndex, fruitCount, completedCount } = getFruitState(
    redemptions.length,
  );
  return {
    redeemedCount: count,
    treeNumber: activeTreeIndex + 1,
    fruitCount,
    progressPercent: Math.round((fruitCount / FRUITS_PER_TREE) * 100),
    completedCount,
    isTreeFull: fruitCount === FRUITS_PER_TREE,
    isAllComplete: completedCount >= MAX_TREES,
  };
}

/** Pohon aktif + 2 pohon berikutnya */
export function getTreeForest(redeemedCount: number): TreePlot[] {
  const { activeTreeIndex, fruitCount } = getFruitState(redeemedCount);

  return [0, 1, 2]
    .map((offset) => activeTreeIndex + offset)
    .filter((index) => index < MAX_TREES)
    .map((index, position) => ({
      id: `tree-plot-${index + 1}`,
      treeNumber: index + 1,
      fruitCount: position === 0 ? fruitCount : 0,
      status: position === 0 ? ("growing" as const) : ("waiting" as const),
    }));
}

export function recordTreeGrowth(username: string, redeemedCount: number): void {
  const { count, activeTreeIndex, fruitCount } = getFruitState(redeemedCount);
  const event: TreeGrowthEvent = {
    username,
    redemptionCount: count,
    treeNumber: activeTreeIndex + 1,
    fruitCount,
    occurredAt: new Date().toISOString(),
  };
  localStorage.setItem(TREE_GROWTH_EVENT_KEY, JSON.stringify(event));
}

export function getRecentTreeGrowth(username: string): TreeGrowthEvent | null {
  const value = localStorage.getItem(TREE_GROWTH_EVENT_KEY);
  if (!value) return null;

  try {
    const event = JSON.parse(value) as TreeGrowthEvent;
    const isRecent = Date.now() - new Date(event.occurredAt).getTime() < 120_000;
    return event.username === username && isRecent ? event : null;
  } catch {
    localStorage.removeItem(TREE_GROWTH_EVENT_KEY);
    return null;
  }
}
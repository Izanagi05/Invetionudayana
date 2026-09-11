import type { Redemption } from "../../lib/redemptions";

export type TreeStage = "seed" | "sprout" | "young" | "mature";

export interface CompletedTree {
  id: string;
  username: string;
  treeNumber: number;
  redeemedSins: number;
  completedAt: string;
}

export const REDEMPTIONS_PER_TREE = 4;
const TREE_HISTORY_KEY = "karmaBumiTreeHistory";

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
  const completedCount = Math.floor(redeemedCount / REDEMPTIONS_PER_TREE);
  const missingTrees = Array.from(
    { length: Math.max(completedCount - userTrees.length, 0) },
    (_, index) => ({
      id: `tree-${Date.now()}-${userTrees.length + index + 1}`,
      username,
      treeNumber: userTrees.length + index + 1,
      redeemedSins: (userTrees.length + index + 1) * REDEMPTIONS_PER_TREE,
      completedAt: new Date().toISOString(),
    }),
  );

  if (missingTrees.length === 0) return userTrees;

  const nextTrees = [...allTrees, ...missingTrees];
  localStorage.setItem(TREE_HISTORY_KEY, JSON.stringify(nextTrees));
  return [...userTrees, ...missingTrees];
}

export function getTreeStage(progress: number): TreeStage {
  if (progress >= 3) return "mature";
  if (progress >= 2) return "young";
  if (progress >= 1) return "sprout";
  return "seed";
}

export function getTreeProgress(redemptions: Redemption[]) {
  const redeemedCount = redemptions.length;
  const progress = redeemedCount % REDEMPTIONS_PER_TREE;
  return {
    redeemedCount,
    progress,
    progressPercent: Math.round((progress / REDEMPTIONS_PER_TREE) * 100),
    stage: getTreeStage(progress),
    completedCount: Math.floor(redeemedCount / REDEMPTIONS_PER_TREE),
  };
}

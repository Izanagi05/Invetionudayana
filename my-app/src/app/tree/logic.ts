import type { Redemption } from "../../lib/redemptions";

export type TreeStage = "seed" | "sprout" | "growing" | "mature" | "bloom";

export interface CompletedTree {
  id: string;
  username: string;
  treeNumber: number;
  redeemedSins: number;
  completedAt: string;
}

export const REDEMPTIONS_PER_TREE = 4;
const TREE_HISTORY_KEY = "karmaBumiTreeHistory";
const TREE_GROWTH_EVENT_KEY = "karmaBumiTreeGrowthEvent";

export interface TreeGrowthEvent {
  username: string;
  redemptionCount: number;
  treeNumber: number;
  stage: TreeStage;
  occurredAt: string;
}

export interface TreePlot {
  id: string;
  treeNumber: number;
  stage: TreeStage;
  status: "growing" | "waiting";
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
  if (progress >= 2) return "growing";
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

export function getTreeForest(redeemedCount: number): TreePlot[] {
  const completedCount = Math.floor(redeemedCount / REDEMPTIONS_PER_TREE);
  const currentProgress = redeemedCount % REDEMPTIONS_PER_TREE;

  return [
    {
      id: `tree-plot-${completedCount + 1}`,
      treeNumber: completedCount + 1,
      stage: getTreeStage(currentProgress),
      status: "growing",
    },
    {
      id: `tree-plot-${completedCount + 2}`,
      treeNumber: completedCount + 2,
      stage: "sprout",
      status: "waiting",
    },
    {
      id: `tree-plot-${completedCount + 3}`,
      treeNumber: completedCount + 3,
      stage: "growing",
      status: "waiting",
    },
  ];
}

export function recordTreeGrowth(username: string, redeemedCount: number): void {
  const progress = redeemedCount % REDEMPTIONS_PER_TREE;
  const event: TreeGrowthEvent = {
    username,
    redemptionCount: redeemedCount,
    treeNumber: Math.floor(redeemedCount / REDEMPTIONS_PER_TREE) + 1,
    stage: getTreeStage(progress),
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

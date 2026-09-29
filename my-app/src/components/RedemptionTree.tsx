"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toPng } from "html-to-image";

// ============================================================================
// ASSETS
// ============================================================================

// Background artwork milik card
// Ukuran asset: 870 x 1200
const ACHIEVEMENT_ART_SRC =
  "/pohon-tebus/bg-card2.png";

// ============================================================================
// TYPES
// ============================================================================

export interface RedemptionOption {
  id: string;
  label: string;
  points: number;
}

export interface RedemptionResult
  extends RedemptionOption {
  fruitId: string;
  fruitIndex: number;
  treeIndex: number;
}

export interface RedemptionTreeProps {
  redemptions?: RedemptionOption[];
  initialFruitCount?: number;
  onRedeem?: (
    data: RedemptionResult,
  ) => void;
  treeSrc?: string;
}

// ============================================================================
// DEFAULT REDEMPTIONS
// ============================================================================

const DEFAULT_REDEMPTIONS: RedemptionOption[] = [
  {
    id: "plant-tree",
    label: "TANAM POHON",
    points: 18,
  },
  {
    id: "bike",
    label: "BIKE TO WORK",
    points: 12,
  },
  {
    id: "solar",
    label: "SOLAR PANEL",
    points: 30,
  },
  {
    id: "no-meat",
    label: "NO MEAT DAY",
    points: 10,
  },
];

// ============================================================================
// TREE ASSETS
// ============================================================================

const TREE_ASSETS = [
  "/pohon-tebus/pohon-tebus-1.svg",
  "/pohon-tebus/pohon-tebus-2.svg",
  "/pohon-tebus/pohon-tebus-3.svg",
  "/pohon-tebus/pohon-tebus-4.svg",
  "/pohon-tebus/pohon-tebus-5.svg",
  "/pohon-tebus/pohon-tebus-6.svg",
  "/pohon-tebus/pohon-tebus-7.svg",
] as const;

// ============================================================================
// FRUIT POSITIONS
// ============================================================================

const FRUIT_SLOTS_BY_TREE = [
  [
    {
      left: "39%",
      top: "34%",
      rotate: -8,
    },
    {
      left: "51%",
      top: "31%",
      rotate: 5,
    },
    {
      left: "62%",
      top: "35%",
      rotate: 8,
    },
    {
      left: "32%",
      top: "46%",
      rotate: -5,
    },
    {
      left: "46%",
      top: "44%",
      rotate: 6,
    },
    {
      left: "59%",
      top: "45%",
      rotate: -4,
    },
    {
      left: "70%",
      top: "49%",
      rotate: 7,
    },
    {
      left: "41%",
      top: "56%",
      rotate: -6,
    },
    {
      left: "56%",
      top: "57%",
      rotate: 5,
    },
  ],

  [
    {
      left: "36%",
      top: "29%",
      rotate: -7,
    },
    {
      left: "48%",
      top: "24%",
      rotate: 5,
    },
    {
      left: "61%",
      top: "27%",
      rotate: 8,
    },
    {
      left: "71%",
      top: "34%",
      rotate: -5,
    },
    {
      left: "42%",
      top: "37%",
      rotate: 6,
    },
    {
      left: "55%",
      top: "35%",
      rotate: -4,
    },
    {
      left: "64%",
      top: "42%",
      rotate: 7,
    },
    {
      left: "35%",
      top: "47%",
      rotate: -6,
    },
    {
      left: "51%",
      top: "49%",
      rotate: 5,
    },
  ],

  [
    {
      left: "38%",
      top: "34%",
      rotate: -8,
    },
    {
      left: "50%",
      top: "30%",
      rotate: 5,
    },
    {
      left: "62%",
      top: "34%",
      rotate: 8,
    },
    {
      left: "29%",
      top: "43%",
      rotate: -5,
    },
    {
      left: "44%",
      top: "41%",
      rotate: 6,
    },
    {
      left: "57%",
      top: "42%",
      rotate: -4,
    },
    {
      left: "69%",
      top: "45%",
      rotate: 7,
    },
    {
      left: "39%",
      top: "51%",
      rotate: -6,
    },
    {
      left: "54%",
      top: "52%",
      rotate: 5,
    },
  ],

  [
    {
      left: "38%",
      top: "29%",
      rotate: -8,
    },
    {
      left: "50%",
      top: "24%",
      rotate: 5,
    },
    {
      left: "62%",
      top: "28%",
      rotate: 8,
    },
    {
      left: "29%",
      top: "38%",
      rotate: -5,
    },
    {
      left: "43%",
      top: "36%",
      rotate: 6,
    },
    {
      left: "56%",
      top: "36%",
      rotate: -4,
    },
    {
      left: "69%",
      top: "40%",
      rotate: 7,
    },
    {
      left: "38%",
      top: "47%",
      rotate: -6,
    },
    {
      left: "54%",
      top: "48%",
      rotate: 5,
    },
  ],

  [
    {
      left: "38%",
      top: "30%",
      rotate: -8,
    },
    {
      left: "50%",
      top: "26%",
      rotate: 5,
    },
    {
      left: "62%",
      top: "30%",
      rotate: 8,
    },
    {
      left: "29%",
      top: "39%",
      rotate: -5,
    },
    {
      left: "43%",
      top: "37%",
      rotate: 6,
    },
    {
      left: "56%",
      top: "38%",
      rotate: -4,
    },
    {
      left: "69%",
      top: "42%",
      rotate: 7,
    },
    {
      left: "38%",
      top: "49%",
      rotate: -6,
    },
    {
      left: "54%",
      top: "50%",
      rotate: 5,
    },
  ],

  [
    {
      left: "35%",
      top: "29%",
      rotate: -8,
    },
    {
      left: "48%",
      top: "25%",
      rotate: 5,
    },
    {
      left: "61%",
      top: "28%",
      rotate: 8,
    },
    {
      left: "25%",
      top: "37%",
      rotate: -5,
    },
    {
      left: "40%",
      top: "34%",
      rotate: 6,
    },
    {
      left: "54%",
      top: "34%",
      rotate: -4,
    },
    {
      left: "68%",
      top: "38%",
      rotate: 7,
    },
    {
      left: "35%",
      top: "47%",
      rotate: -6,
    },
    {
      left: "52%",
      top: "47%",
      rotate: 5,
    },
  ],

  [
    {
      left: "35%",
      top: "28%",
      rotate: -8,
    },
    {
      left: "48%",
      top: "24%",
      rotate: 5,
    },
    {
      left: "62%",
      top: "28%",
      rotate: 8,
    },
    {
      left: "25%",
      top: "37%",
      rotate: -5,
    },
    {
      left: "40%",
      top: "34%",
      rotate: 6,
    },
    {
      left: "54%",
      top: "35%",
      rotate: -4,
    },
    {
      left: "69%",
      top: "39%",
      rotate: 7,
    },
    {
      left: "35%",
      top: "47%",
      rotate: -6,
    },
    {
      left: "52%",
      top: "48%",
      rotate: 5,
    },
  ],
] as const;

// ============================================================================
// CONSTANTS
// ============================================================================

const FRUITS_PER_TREE = 9;
const MAX_TREES = TREE_ASSETS.length;
const MAX_FRUIT = FRUITS_PER_TREE;
const MAX_REDEMPTIONS =
  MAX_TREES * FRUITS_PER_TREE;

// ============================================================================
// ACHIEVEMENT
// ============================================================================

interface TreeAchievement {
  id: string;
  level: number;
  name: string;
  subtitle: string;
  japanese: string;
  funFact: string;
  strength: string;
  signature: string;
  image: string;
}

const TREE_ACHIEVEMENTS: TreeAchievement[] = [
  {
    id: "tree-1",
    level: 1,
    name: "SEED",
    subtitle: "FIRST STEP",
    japanese: "これは始まりへの一歩",
    funFact:
      "Every meaningful change starts with one small action.",
    strength: "Consistency",
    signature: "START SMALL",
    image: TREE_ASSETS[0],
  },

  {
    id: "tree-2",
    level: 2,
    name: "SPROUT",
    subtitle: "NEW GROWTH",
    japanese: "小さな芽が育っていく",
    funFact:
      "Small habits become stronger when repeated.",
    strength: "Habit",
    signature: "KEEP GOING",
    image: TREE_ASSETS[1],
  },

  {
    id: "tree-3",
    level: 3,
    name: "SAPLING",
    subtitle: "GROWING STRONG",
    japanese: "少しずつ大きくなる",
    funFact:
      "Growth is built from many tiny decisions.",
    strength: "Patience",
    signature: "STAY ROOTED",
    image: TREE_ASSETS[2],
  },

  {
    id: "tree-4",
    level: 4,
    name: "YOUNG TREE",
    subtitle: "GROWING BALANCE",
    japanese: "自然とのバランス",
    funFact:
      "Healthy growth needs balance between action and rest.",
    strength: "Balance",
    signature: "GROW WELL",
    image: TREE_ASSETS[3],
  },

  {
    id: "tree-5",
    level: 5,
    name: "GROVE",
    subtitle: "GROWING IMPACT",
    japanese: "一人の行動が広がっていく",
    funFact:
      "One sustainable action can inspire another person.",
    strength: "Impact",
    signature: "INSPIRE",
    image: TREE_ASSETS[4],
  },

  {
    id: "tree-6",
    level: 6,
    name: "FOREST",
    subtitle: "EARTH GUARDIAN",
    japanese: "地球を守る力",
    funFact:
      "Collective actions create a bigger environmental impact.",
    strength: "Care",
    signature: "PROTECT",
    image: TREE_ASSETS[5],
  },

  {
    id: "tree-7",
    level: 7,
    name: "ANCIENT TREE",
    subtitle: "EARTH LEGACY",
    japanese: "未来へ残す自然",
    funFact:
      "The strongest legacy is the one that lasts beyond us.",
    strength: "Legacy",
    signature: "LEAVE GREEN",
    image: TREE_ASSETS[6],
  },
];

// ============================================================================
// COMPONENT
// ============================================================================

export default function RedemptionTree({
  redemptions = DEFAULT_REDEMPTIONS,
  initialFruitCount = 0,
  onRedeem,
  treeSrc,
}: RedemptionTreeProps) {
  // ==========================================================================
  // STATE
  // ==========================================================================

  const [redemptionCount, setRedemptionCount] =
    useState(() =>
      Math.min(
        Math.max(
          initialFruitCount,
          0,
        ),
        MAX_REDEMPTIONS,
      ),
    );

  const [newFruitIndex, setNewFruitIndex] =
    useState<number | null>(null);

  const [isStretching, setIsStretching] =
    useState(false);

  const [selectedAchievement, setSelectedAchievement] =
    useState<TreeAchievement | null>(
      null,
    );

  const [isSharing, setIsSharing] =
    useState(false);

  const achievementModalRef =
    useRef<HTMLDivElement | null>(
      null,
    );

  // ==========================================================================
  // TREE STATE
  // ==========================================================================

  const activeTreeIndex =
    redemptionCount === 0
      ? 0
      : Math.min(
          Math.floor(
            (redemptionCount - 1) /
              FRUITS_PER_TREE,
          ),
          MAX_TREES - 1,
        );

  const fruitCount =
    redemptionCount === 0
      ? 0
      : ((redemptionCount - 1) %
          FRUITS_PER_TREE) +
        1;

  const activeTreeSrc =
    treeSrc ??
    TREE_ASSETS[
      activeTreeIndex
    ];

  const activeSlots =
    FRUIT_SLOTS_BY_TREE[
      activeTreeIndex
    ];

  // ==========================================================================
  // COMPLETED TREES
  // ==========================================================================

  const completedTreeCount =
    Math.min(
      Math.floor(
        redemptionCount /
          FRUITS_PER_TREE,
      ),
      MAX_TREES,
    );

  const nextAchievement =
    completedTreeCount <
    MAX_TREES
      ? TREE_ACHIEVEMENTS[
          completedTreeCount
        ]
      : null;

  // ==========================================================================
  // NEW FRUIT EFFECT
  // ==========================================================================

  useEffect(() => {
    if (
      newFruitIndex === null
    ) {
      return;
    }

    const timer =
      window.setTimeout(() => {
        setNewFruitIndex(
          null,
        );
      }, 800);

    return () => {
      window.clearTimeout(
        timer,
      );
    };
  }, [newFruitIndex]);

  // ==========================================================================
  // MODAL EFFECT
  // ==========================================================================

  useEffect(() => {
    if (
      !selectedAchievement
    ) {
      return;
    }

    const handleEscape = (
      event: KeyboardEvent,
    ) => {
      if (
        event.key ===
        "Escape"
      ) {
        setSelectedAchievement(
          null,
        );
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape,
    );

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape,
      );

      document.body.style.overflow =
        previousOverflow;
    };
  }, [selectedAchievement]);

  // ==========================================================================
  // REDEEM
  // ==========================================================================

  const handleRedeem = (
    redemption: RedemptionOption,
  ) => {
    if (
      redemptionCount >=
      MAX_REDEMPTIONS
    ) {
      return;
    }

    const nextRedemptionIndex =
      redemptionCount;

    const treeIndex =
      Math.min(
        Math.floor(
          nextRedemptionIndex /
            FRUITS_PER_TREE,
        ),
        MAX_TREES - 1,
      );

    const fruitIndex =
      nextRedemptionIndex %
      FRUITS_PER_TREE;

    const result: RedemptionResult = {
      ...redemption,

      fruitId:
        `${redemption.id}-${treeIndex}-${fruitIndex}-${Date.now()}`,

      fruitIndex,
      treeIndex,
    };

    setRedemptionCount(
      (previous) =>
        Math.min(
          previous + 1,
          MAX_REDEMPTIONS,
        ),
    );

    setNewFruitIndex(
      fruitIndex,
    );

    setIsStretching(
      true,
    );

    window.setTimeout(() => {
      setIsStretching(
        false,
      );
    }, 650);

    onRedeem?.(result);
  };

  // ==========================================================================
  // DOWNLOAD
  // ==========================================================================

  const downloadAchievement =
    async (
      achievement: TreeAchievement,
    ) => {
      if (
        !achievementModalRef.current
      ) {
        return;
      }

      try {
        const dataUrl =
          await toPng(
            achievementModalRef.current,
            {
              cacheBust: true,
              pixelRatio: 2,
              backgroundColor:
                "#e7f7ee",
            },
          );

        const link =
          document.createElement(
            "a",
          );

        link.download =
          `${achievement.name
            .toLowerCase()
            .replace(
              /\s+/g,
              "-",
            )}-achievement.png`;

        link.href =
          dataUrl;

        document.body.appendChild(
          link,
        );

        link.click();

        document.body.removeChild(
          link,
        );
      } catch (error) {
        console.error(
          "Failed to save achievement:",
          error,
        );
      }
    };

  // ==========================================================================
  // SHARE
  // ==========================================================================

  const shareAchievement =
    async (
      achievement: TreeAchievement,
    ) => {
      if (
        !achievementModalRef.current
      ) {
        return;
      }

      setIsSharing(
        true,
      );

      try {
        const dataUrl =
          await toPng(
            achievementModalRef.current,
            {
              cacheBust: true,
              pixelRatio: 2,
              backgroundColor:
                "#e7f7ee",
            },
          );

        const response =
          await fetch(
            dataUrl,
          );

        const blob =
          await response.blob();

        const filename =
          `${achievement.name
            .toLowerCase()
            .replace(
              /\s+/g,
              "-",
            )}-achievement.png`;

        const file =
          new File(
            [blob],
            filename,
            {
              type: "image/png",
            },
          );

        const extendedNavigator =
          navigator as Navigator & {
            canShare?: (
              data: ShareData,
            ) => boolean;
          };

        if (
          typeof navigator.share ===
          "function"
        ) {
          const shareData: ShareData =
            {
              title:
                `${achievement.name} Achievement`,

              text:
                `I unlocked ${achievement.name} — ${achievement.subtitle} 🌱`,

              files: [
                file,
              ],
            };

          const canShare =
            extendedNavigator.canShare
              ? extendedNavigator.canShare(
                  shareData,
                )
              : true;

          if (
            canShare
          ) {
            await navigator.share(
              shareData,
            );

            return;
          }
        }

        const link =
          document.createElement(
            "a",
          );

        link.download =
          filename;

        link.href =
          dataUrl;

        document.body.appendChild(
          link,
        );

        link.click();

        document.body.removeChild(
          link,
        );
      } catch (error) {
        const shareError =
          error as {
            name?: string;
          };

        if (
          shareError.name !==
          "AbortError"
        ) {
          console.error(
            "Share failed:",
            error,
          );
        }
      } finally {
        setIsSharing(
          false,
        );
      }
    };

  // ==========================================================================
  // CAPTION
  // ==========================================================================

  const achievementCaption =
    useMemo(() => {
      if (
        !selectedAchievement
      ) {
        return "";
      }

      return [
        "🌱 Achievement Unlocked",
        "",
        selectedAchievement.name,
        selectedAchievement.subtitle,
        "",
        "Growing one action at a time.",
        "#SINVive #EcoHero #GreenJourney",
      ].join(
        "\n",
      );
    }, [
      selectedAchievement,
    ]);

  // ==========================================================================
  // COPY CAPTION
  // ==========================================================================

  const copyCaption =
    async () => {
      try {
        await navigator.clipboard.writeText(
          achievementCaption,
        );
      } catch (error) {
        console.error(
          "Failed to copy caption:",
          error,
        );
      }
    };

  // ==========================================================================
  // RENDER
  // ==========================================================================

  return (
    <section className="redemption-tree">
      <style>{`

        /* ====================================================================
           BASE
        ==================================================================== */

        .redemption-tree {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;

          display: flex;
          flex-direction: column;

          gap: 42px;

          color: #174f42;

          cursor: default;
        }

        /* ====================================================================
           TREE STAGE
        ==================================================================== */

        .redemption-tree__stage {
          position: relative;

          width: 100%;
          min-height: 620px;

          display: flex;

          align-items: center;
          justify-content: center;

          overflow: hidden;

          border-radius: 28px;

          background:
            radial-gradient(
              circle at 50% 42%,
              rgba(255,255,255,1) 0%,
              rgba(251,253,252,1) 55%,
              rgba(243,248,245,1) 100%
            );

          box-shadow:
            0 20px 60px
            rgba(20,70,50,0.06);

          cursor: default;
        }

        .redemption-tree__tree-wrap {
          position: relative;

          width:
            min(
              650px,
              90vw
            );

          transform-origin:
            center bottom;

          will-change:
            transform;

          cursor:
            default;
        }

        .redemption-tree__tree-wrap--stretch {
          animation:
            treeStretch
            650ms
            cubic-bezier(
              .22,
              .61,
              .36,
              1
            );
        }

        .redemption-tree__tree {
          display: block;

          width: 100%;
          height: auto;

          user-select: none;

          -webkit-user-select:
            none;

          -webkit-user-drag:
            none;

          pointer-events:
            none;
        }

        /* ====================================================================
           FRUIT
        ==================================================================== */

        .redemption-tree__fruit-layer {
          position: absolute;

          inset: 0;

          z-index: 5;

          pointer-events: none;
        }

        .redemption-tree__fruit {
          position: absolute;

          width:
            clamp(
              22px,
              3.3vw,
              42px
            );

          aspect-ratio:
            1 / 1;

          transform:
            translate(
              -50%,
              -50%
            )
            rotate(
              var(--fruit-rotation)
            );

          transform-origin:
            center bottom;

          filter:
            drop-shadow(
              0 5px 5px
              rgba(
                0,
                0,
                0,
                .15
              )
            );
        }

        .redemption-tree__fruit--new {
          animation:
            fruitPop
            760ms
            cubic-bezier(
              .18,
              .89,
              .32,
              1.28
            );
        }

        .redemption-tree__fruit-body {
          position: relative;

          width: 100%;
          height: 100%;

          border-radius:
            48%
            48%
            52%
            52%;

          background:
            radial-gradient(
              circle at 35% 30%,
              #fff3c9 0%,
              #f4d98d 25%,
              #dbaa5a 65%,
              #b77c34 100%
            );

          border:
            2px solid
            rgba(
              58,
              76,
              29,
              .9
            );
        }

        .redemption-tree__fruit-body::before {
          content: "";

          position: absolute;

          width: 28%;
          height: 30%;

          left: 20%;
          top: 15%;

          border-radius:
            50%;

          background:
            rgba(
              255,
              255,
              255,
              .65
            );

          transform:
            rotate(-20deg);
        }

        .redemption-tree__fruit-stem {
          position: absolute;

          left: 50%;
          top: -20%;

          width: 3px;
          height: 25%;

          border-radius:
            999px;

          background:
            #5c3b18;

          transform:
            translateX(-50%)
            rotate(-8deg);
        }

        .redemption-tree__fruit-leaf {
          position: absolute;

          left: 53%;
          top: -19%;

          width: 42%;
          height: 20%;

          border-radius:
            100%
            0
            100%
            0;

          background:
            #59a83f;

          transform:
            rotate(-18deg);
        }

        /* ====================================================================
           COUNTER
        ==================================================================== */

        .redemption-tree__counter {
          position: absolute;

          right: 18px;
          bottom: 18px;

          z-index: 10;

          display: flex;

          align-items: center;

          gap: 9px;

          padding:
            9px 13px;

          border:
            1px solid
            rgba(
              7,
              67,
              46,
              .1
            );

          border-radius:
            999px;

          background:
            rgba(
              255,
              255,
              255,
              .84
            );

          box-shadow:
            0 10px 30px
            rgba(
              13,
              74,
              49,
              .08
            );

          backdrop-filter:
            blur(10px);
        }

        .redemption-tree__counter-label {
          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            9px;

          font-weight:
            700;

          letter-spacing:
            .12em;

          color:
            rgba(
              7,
              67,
              46,
              .55
            );
        }

        .redemption-tree__counter-value {
          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            13px;

          font-weight:
            800;

          color:
            #14704b;
        }

        /* ====================================================================
           CONTENT
        ==================================================================== */

        .redemption-tree__content {
          display:
            flex;

          flex-direction:
            column;

          gap:
            20px;
        }

        .redemption-tree__heading {
          display:
            flex;

          flex-direction:
            column;

          gap:
            8px;
        }

        .redemption-tree__eyebrow {
          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            10px;

          font-weight:
            700;

          letter-spacing:
            .16em;

          color:
            #68b88d;
        }

        .redemption-tree__title {
          margin:
            0;

          font-size:
            clamp(
              26px,
              4vw,
              44px
            );

          line-height:
            1;

          font-weight:
            950;

          letter-spacing:
            -1px;

          color:
            #174f42;
        }

        .redemption-tree__description {
          max-width:
            540px;

          margin:
            0;

          font-size:
            14px;

          line-height:
            1.6;

          color:
            rgba(
              23,
              79,
              66,
              .62
            );
        }

        /* ====================================================================
           BUTTONS
        ==================================================================== */

        .redemption-tree__buttons {
          display:
            grid;

          grid-template-columns:
            repeat(
              2,
              minmax(
                0,
                1fr
              )
            );

          gap:
            10px;
        }

        .redemption-tree__button {
          min-height:
            66px;

          display:
            flex;

          align-items:
            center;

          justify-content:
            space-between;

          gap:
            16px;

          padding:
            14px 16px;

          border:
            1px solid
            rgba(
              23,
              79,
              66,
              .16
            );

          border-radius:
            12px;

          background:
            linear-gradient(
              135deg,
              #fffef0 0%,
              #f4f3d7 100%
            );

          color:
            #174f42;

          cursor:
            pointer;

          box-shadow:
            0 8px 0
            rgba(
              23,
              79,
              66,
              .06
            );

          transition:
            transform .18s ease,
            border-color .18s ease,
            box-shadow .18s ease;
        }

        .redemption-tree__button:hover:not(:disabled) {
          transform:
            translateY(-2px);

          border-color:
            #174f42;

          box-shadow:
            0 11px 0
            rgba(
              23,
              79,
              66,
              .08
            );
        }

        .redemption-tree__button:active:not(:disabled) {
          transform:
            translateY(1px)
            scale(.985);
        }

        .redemption-tree__button:disabled {
          opacity:
            .38;

          cursor:
            not-allowed;
        }

        .redemption-tree__button-label {
          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            11px;

          font-weight:
            700;

          letter-spacing:
            .04em;

          text-align:
            left;
        }

        .redemption-tree__button-points {
          flex-shrink:
            0;

          padding:
            6px 9px;

          border-radius:
            999px;

          background:
            #b9e5c1;

          color:
            #176050;

          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            11px;

          font-weight:
            900;
        }

        /* ====================================================================
           ACHIEVEMENT
        ==================================================================== */

        .achievement-section {
          display:
            flex;

          flex-direction:
            column;

          gap:
            20px;

          cursor:
            default;
        }

        .achievement-heading {
          display:
            flex;

          align-items:
            flex-end;

          justify-content:
            space-between;

          gap:
            20px;
        }

        .achievement-heading__left {
          display:
            flex;

          flex-direction:
            column;

          gap:
            7px;
        }

        .achievement-eyebrow {
          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            10px;

          font-weight:
            800;

          letter-spacing:
            .16em;

          color:
            #68b88d;
        }

        .achievement-title {
          margin:
            0;

          font-size:
            clamp(
              24px,
              3vw,
              36px
            );

          line-height:
            1;

          letter-spacing:
            -1px;

          font-weight:
            950;

          color:
            #174f42;
        }

        .achievement-description {
          margin:
            0;

          max-width:
            600px;

          font-size:
            13px;

          line-height:
            1.55;

          color:
            rgba(
              23,
              79,
              66,
              .58
            );
        }

        .achievement-progress {
          flex-shrink:
            0;

          padding:
            8px 12px;

          border-radius:
            999px;

          background:
            #dff1df;

          color:
            #176050;

          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            11px;

          font-weight:
            900;
        }

        /* ====================================================================
           GRID
        ==================================================================== */

        .achievement-grid {
          display:
            grid;

          grid-template-columns:
            repeat(
              4,
              minmax(
                0,
                1fr
              )
            );

          gap:
            20px;
        }

        /* ====================================================================
           CARD WRAPPER
        ==================================================================== */

        .achievement-card-wrap {
          position:
            relative;

          min-width:
            0;

          cursor:
            pointer;

          user-select:
            none;

          transform:
            rotate(
              var(--card-rotation)
            );

          transition:
            transform .28s
              cubic-bezier(
                .16,
                1,
                .3,
                1
              ),
            filter .28s ease,
            opacity .25s ease;
        }

        .achievement-card-wrap:hover {
          transform:
            rotate(0deg)
            translateY(-6px)
            scale(1.025);

          filter:
            drop-shadow(
              0 18px 18px
              rgba(
                20,
                70,
                50,
                .18
              )
            );
        }

        /* ====================================================================
           CARD
        ==================================================================== */

        .achievement-card-back {
          position:
            absolute;

          inset:
            0;

          transform:
            translate(
              7px,
              7px
            );

          background:
            #4e9b7c;

          border:
            2px solid
            #174f42;

          border-radius:
            7px;

          z-index:
            0;

          pointer-events:
            none;
        }

        .achievement-card {
          position:
            relative;

          z-index:
            1;

          min-width:
            0;

          padding:
            13px 13px 12px;

          background:
            linear-gradient(
              135deg,
              #fffef0 0%,
              #f4f3d7 100%
            );

          border:
            2px solid
            #174f42;

          border-radius:
            7px;

          box-sizing:
            border-box;

          overflow:
            hidden;

          box-shadow:
            0 4px 0
            rgba(
              23,
              79,
              66,
              .08
            );

          cursor:
            pointer;
        }

        /* ====================================================================
           CARD HEADER
        ==================================================================== */

        .achievement-card__header {
          position:
            relative;

          z-index:
            10;

          display:
            flex;

          align-items:
            center;

          justify-content:
            space-between;

          gap:
            8px;

          margin-bottom:
            6px;
        }

        .achievement-card__label {
          display:
            inline-flex;

          align-items:
            center;

          padding:
            4px 9px;

          border-radius:
            999px;

          background:
            #b9dfa9;

          color:
            #174f42;

          font-size:
            8px;

          font-weight:
            950;

          letter-spacing:
            .9px;

          text-transform:
            uppercase;
        }

        .achievement-card__level {
          width:
            24px;

          height:
            24px;

          display:
            flex;

          align-items:
            center;

          justify-content:
            center;

          flex-shrink:
            0;

          border-radius:
            50%;

          background:
            #dcefe0;

          border:
            1px solid
            rgba(
              23,
              79,
              66,
              .1
            );

          color:
            #176050;

          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            9px;

          font-weight:
            900;
        }

        /* ====================================================================
           ART CONTAINER
        ==================================================================== */

        .achievement-card__art {
          position:
            relative;

          width:
            100%;

          aspect-ratio:
            870 / 930;

          margin:
            0 0 -42px;

          overflow:
            hidden;

          border-radius:
            8px;

          background:
            #eaf5df;

          isolation:
            isolate;

          cursor:
            pointer;
        }

        /*
          ==============================================================
          LAYER 1
          BACKGROUND 870 x 1200
          ==============================================================
        */

        .achievement-card__art-background {
          position:
            absolute;

          inset:
            0;

          z-index:
            1;

          width:
            100%;

          height:
            100%;

          display:
            block;

          object-fit:
            cover;

          object-position:
            center center;

          user-select:
            none;

          pointer-events:
            none;
        }

        /*
          ==============================================================
          LAYER 2
          TREE DI DEPAN BACKGROUND
          ==============================================================
        */

        .achievement-card__tree-overlay {
          position:
            absolute;

          left:
            50%;

          bottom:
            16%;

          z-index:
            5;

          width:
            88%;

          height:
            76%;

          display:
            block;

          transform:
            translateX(-50%);

          object-fit:
            contain;

          object-position:
            center bottom;

          user-select:
            none;

          pointer-events:
            none;

          filter:
            drop-shadow(
              0 10px 7px
              rgba(
                20,
                70,
                50,
                .13
              )
            );
        }

        /*
          ==============================================================
          LAYER 3
          ART -> CAPTION FADE
          ==============================================================
        */

        .achievement-card__art-fade {
          position:
            absolute;

          left:
            0;

          right:
            0;

          bottom:
            0;

          height:
            42%;

          z-index:
            8;

          pointer-events:
            none;

          background:
            linear-gradient(
              to bottom,
              rgba(
                244,
                243,
                215,
                0
              ) 0%,

              rgba(
                244,
                243,
                215,
                .05
              ) 15%,

              rgba(
                244,
                243,
                215,
                .24
              ) 32%,

              rgba(
                244,
                243,
                215,
                .53
              ) 51%,

              rgba(
                244,
                243,
                215,
                .82
              ) 69%,

              #f4f3d7 90%,

              #f4f3d7 100%
            );
        }

        /*
          ==============================================================
          LAYER 4
          SOFT LIGHT
          ==============================================================
        */

        .achievement-card__art-soft-light {
          position:
            absolute;

          left:
            0;

          right:
            0;

          bottom:
            0;

          height:
            23%;

          z-index:
            9;

          pointer-events:
            none;

          background:
            radial-gradient(
              ellipse at center bottom,

              rgba(
                255,
                255,
                240,
                .75
              ) 0%,

              rgba(
                255,
                255,
                240,
                .24
              ) 40%,

              rgba(
                255,
                255,
                240,
                0
              ) 76%
            );
        }

        /* ====================================================================
           CAPTION
        ==================================================================== */

        .achievement-card__caption {
          position:
            relative;

          z-index:
            20;

          padding:
            0 2px 1px;

          background:
            linear-gradient(
              to bottom,
              rgba(
                244,
                243,
                215,
                0
              ) 0%,

              #f4f3d7 18%
            );
        }

        .achievement-card__name {
          color:
            #145648;

          font-size:
            clamp(
              15px,
              1.45vw,
              21px
            );

          line-height:
            1.02;

          font-weight:
            950;

          letter-spacing:
            -.5px;

          text-transform:
            uppercase;
        }

        .achievement-card__subtitle {
          margin-top:
            4px;

          color:
            #61988d;

          font-size:
            8px;

          font-weight:
            800;

          letter-spacing:
            .6px;

          text-transform:
            uppercase;
        }

        .achievement-card__rows {
          margin-top:
            8px;

          display:
            flex;

          flex-direction:
            column;
        }

        .achievement-card__row {
          min-height:
            31px;

          display:
            grid;

          grid-template-columns:
            22px
            minmax(
              0,
              1fr
            )
            auto;

          align-items:
            center;

          gap:
            7px;

          border-top:
            1px solid
            rgba(
              23,
              79,
              66,
              .13
            );
        }

        .achievement-card__icon {
          width:
            18px;

          height:
            18px;

          display:
            flex;

          align-items:
            center;

          justify-content:
            center;

          border-radius:
            50%;

          background:
            #c9e8e9;

          font-size:
            9px;
        }

        .achievement-card__icon--yellow {
          background:
            #f7df9f;
        }

        .achievement-card__row-label {
          min-width:
            0;

          font-size:
            7px;

          font-weight:
            950;

          letter-spacing:
            .55px;

          color:
            #176050;

          text-transform:
            uppercase;
        }

        .achievement-card__row-value {
          min-width:
            0;

          max-width:
            92px;

          overflow:
            hidden;

          text-overflow:
            ellipsis;

          white-space:
            nowrap;

          text-align:
            right;

          color:
            #176050;

          font-size:
            8px;

          font-weight:
            900;
        }

        /* ====================================================================
           LOCKED
        ==================================================================== */

        .achievement-card-wrap--locked {
          cursor:
            not-allowed;

          filter:
            grayscale(
              .88
            );

          opacity:
            .56;
        }

        .achievement-card-wrap--locked:hover {
          transform:
            rotate(
              var(--card-rotation)
            );

          filter:
            grayscale(
              .92
            );

          opacity:
            .62;
        }

        .achievement-card-wrap--locked
          .achievement-card {
          cursor:
            not-allowed;
        }

        .achievement-lock {
          position:
            absolute;

          inset:
            0;

          z-index:
            50;

          display:
            flex;

          flex-direction:
            column;

          align-items:
            center;

          justify-content:
            center;

          gap:
            7px;

          background:
            rgba(
              239,
              243,
              229,
              .66
            );

          backdrop-filter:
            blur(2.2px);

          cursor:
            not-allowed;
        }

        .achievement-lock__circle {
          width:
            42px;

          height:
            42px;

          display:
            flex;

          align-items:
            center;

          justify-content:
            center;

          border-radius:
            50%;

          background:
            rgba(
              255,
              255,
              240,
              .9
            );

          border:
            2px solid
            #174f42;

          box-shadow:
            0 6px 12px
            rgba(
              20,
              70,
              50,
              .13
            );

          font-size:
            18px;
        }

        .achievement-lock__text {
          padding:
            4px 8px;

          border-radius:
            999px;

          background:
            #d8e6d3;

          color:
            #557d70;

          font-size:
            7px;

          font-family:
            "JetBrains Mono",
            monospace;

          font-weight:
            900;

          letter-spacing:
            .08em;

          text-transform:
            uppercase;
        }

        /* ====================================================================
           UNLOCK ANIMATION
        ==================================================================== */

        .achievement-card-wrap--unlocked {
          animation:
            achievementReveal
            550ms
            cubic-bezier(
              .16,
              1,
              .3,
              1
            );
        }

        @keyframes achievementReveal {
          0% {
            opacity:
              0;

            transform:
              rotate(
                var(--card-rotation)
              )
              translateY(
                20px
              )
              scale(
                .91
              );
          }

          70% {
            opacity:
              1;

            transform:
              rotate(
                var(--card-rotation)
              )
              translateY(
                -3px
              )
              scale(
                1.015
              );
          }

          100% {
            opacity:
              1;

            transform:
              rotate(
                var(--card-rotation)
              )
              translateY(
                0
              )
              scale(
                1
              );
          }
        }

        /* ====================================================================
           MODAL
        ==================================================================== */

        .achievement-modal-overlay {
          position:
            fixed;

          inset:
            0;

          z-index:
            99999;

          display:
            flex;

          align-items:
            center;

          justify-content:
            center;

          padding:
            24px;

          background:
            rgba(
              12,
              48,
              39,
              .45
            );

          backdrop-filter:
            blur(12px);

          animation:
            modalFadeIn
            .2s ease;

          cursor:
            default;

          user-select:
            none;
        }

        .achievement-modal {
          width:
            min(
              920px,
              100%
            );

          max-height:
            calc(
              100vh - 48px
            );

          display:
            flex;

          flex-direction:
            column;

          overflow:
            hidden;

          border:
            2px solid
            #174f42;

          border-radius:
            18px;

          background:
            #ecf8ee;

          box-shadow:
            0 30px 100px
            rgba(
              12,
              48,
              39,
              .28
            );

          animation:
            modalPop
            .32s
            cubic-bezier(
              .16,
              1,
              .3,
              1
            );

          cursor:
            default;
        }

        .achievement-modal__topbar {
          min-height:
            66px;

          display:
            flex;

          align-items:
            center;

          justify-content:
            space-between;

          gap:
            15px;

          padding:
            12px 16px;

          border-bottom:
            1px solid
            rgba(
              23,
              79,
              66,
              .11
            );

          background:
            rgba(
              255,
              255,
              255,
              .45
            );

          cursor:
            default;
        }

        .achievement-modal__topbar-left {
          display:
            flex;

          flex-direction:
            column;

          gap:
            3px;
        }

        .achievement-modal__eyebrow {
          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            8px;

          font-weight:
            900;

          letter-spacing:
            .14em;

          color:
            #68b88d;
        }

        .achievement-modal__heading {
          margin:
            0;

          font-size:
            17px;

          font-weight:
            950;

          color:
            #174f42;
        }

        .achievement-modal__back {
          min-height:
            38px;

          display:
            inline-flex;

          align-items:
            center;

          justify-content:
            center;

          gap:
            7px;

          padding:
            7px 12px;

          border:
            2px solid
            #174f42;

          border-radius:
            999px;

          background:
            #fffef0;

          color:
            #174f42;

          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            9px;

          font-weight:
            900;

          cursor:
            pointer;

          transition:
            transform .18s ease,
            box-shadow .18s ease;
        }

        .achievement-modal__back:hover {
          transform:
            translateY(-2px);

          box-shadow:
            0 5px 0
            rgba(
              23,
              79,
              66,
              .13
            );
        }

        .achievement-modal__body {
          overflow:
            auto;

          padding:
            24px;

          cursor:
            default;
        }

        .achievement-modal__layout {
          display:
            grid;

          grid-template-columns:
            minmax(
              280px,
              390px
            )
            minmax(
              0,
              1fr
            );

          gap:
            28px;

          align-items:
            center;
        }

        /* ====================================================================
           MODAL EXPORT CARD
        ==================================================================== */

        .achievement-export-card {
          position:
            relative;

          width:
            100%;

          max-width:
            390px;

          margin:
            0 auto;

          padding:
            17px;

          background:
            linear-gradient(
              135deg,
              #fffef0 0%,
              #f4f3d7 100%
            );

          border:
            3px solid
            #174f42;

          border-radius:
            14px;

          box-sizing:
            border-box;

          overflow:
            hidden;

          box-shadow:
            12px 12px 0
            #4e9b7c;

          transform:
            rotate(
              -1deg
            );

          cursor:
            default;
        }

        .achievement-export-card__decor-a {
          position:
            absolute;

          width:
            95px;

          height:
            95px;

          right:
            -32px;

          top:
            -34px;

          border-radius:
            50%;

          background:
            rgba(
              91,
              180,
              139,
              .15
            );

          pointer-events:
            none;
        }

        .achievement-export-card__decor-b {
          position:
            absolute;

          width:
            52px;

          height:
            52px;

          left:
            -18px;

          bottom:
            25px;

          border-radius:
            50%;

          background:
            rgba(
              91,
              180,
              139,
              .08
            );

          pointer-events:
            none;
        }

        .achievement-export-card__label {
          position:
            relative;

          z-index:
            20;

          display:
            inline-flex;

          align-items:
            center;

          padding:
            6px 11px;

          border-radius:
            999px;

          background:
            #b9dfa9;

          color:
            #174f42;

          font-size:
            10px;

          font-weight:
            950;

          letter-spacing:
            1px;

          text-transform:
            uppercase;
        }

        .achievement-export-card__japanese {
          position:
            relative;

          z-index:
            20;

          margin-top:
            9px;

          color:
            #246956;

          font-size:
            10px;

          font-weight:
            900;
        }

        /* ====================================================================
           MODAL ART
        ==================================================================== */

        .achievement-export-card__art {
          position:
            relative;

          width:
            100%;

          aspect-ratio:
            870 / 1200;

          margin:
            10px 0 -58px;

          overflow:
            hidden;

          border-radius:
            11px;

          background:
            #eaf5df;

          isolation:
            isolate;
        }

        /* BACKGROUND 870x1200 */

        .achievement-export-card__art-background {
          position:
            absolute;

          inset:
            0;

          z-index:
            1;

          width:
            100%;

          height:
            100%;

          display:
            block;

          object-fit:
            cover;

          object-position:
            center center;

          user-select:
            none;

          pointer-events:
            none;
        }

        /* TREE DI DEPAN */

        .achievement-export-card__tree-overlay {
          position:
            absolute;

          left:
            50%;

          bottom:
            6%;

          z-index:
            5;

          width:
            88%;

          height:
            70%;

          display:
            block;

          transform:
            translateX(-50%);

          object-fit:
            contain;

          object-position:
            center bottom;

          user-select:
            none;

          pointer-events:
            none;

          filter:
            drop-shadow(
              0 12px 8px
              rgba(
                20,
                70,
                50,
                .15
              )
            );
        }

        /* ART -> CAPTION */

        .achievement-export-card__art-fade {
          position:
            absolute;

          left:
            0;

          right:
            0;

          bottom:
            0;

          height:
            39%;

          z-index:
            8;

          pointer-events:
            none;

          background:
            linear-gradient(
              to bottom,
              rgba(
                244,
                243,
                215,
                0
              ) 0%,

              rgba(
                244,
                243,
                215,
                .07
              ) 15%,

              rgba(
                244,
                243,
                215,
                .28
              ) 35%,

              rgba(
                244,
                243,
                215,
                .58
              ) 53%,

              rgba(
                244,
                243,
                215,
                .82
              ) 70%,

              #f4f3d7 90%,

              #f4f3d7 100%
            );
        }

        .achievement-export-card__soft-light {
          position:
            absolute;

          left:
            0;

          right:
            0;

          bottom:
            0;

          height:
            21%;

          z-index:
            9;

          pointer-events:
            none;

          background:
            radial-gradient(
              ellipse at center bottom,
              rgba(
                255,
                255,
                240,
                .76
              ) 0%,

              rgba(
                255,
                255,
                240,
                .18
              ) 42%,

              rgba(
                255,
                255,
                240,
                0
              ) 76%
            );
        }

        /* ====================================================================
           EXPORT CAPTION
        ==================================================================== */

        .achievement-export-card__caption {
          position:
            relative;

          z-index:
            20;

          padding:
            0 2px 1px;

          background:
            linear-gradient(
              to bottom,
              rgba(
                244,
                243,
                215,
                0
              ) 0%,

              #f4f3d7 18%
            );
        }

        .achievement-export-card__name {
          color:
            #145648;

          font-size:
            clamp(
              27px,
              4vw,
              43px
            );

          line-height:
            .95;

          font-weight:
            950;

          letter-spacing:
            -1.2px;

          text-transform:
            uppercase;
        }

        .achievement-export-card__subtitle {
          margin-top:
            6px;

          color:
            #58978a;

          font-size:
            11px;

          font-weight:
            900;

          letter-spacing:
            1px;

          text-transform:
            uppercase;
        }

        .achievement-export-card__rows {
          margin-top:
            12px;

          border-top:
            1px solid
            rgba(
              23,
              79,
              66,
              .16
            );
        }

        .achievement-export-card__row {
          min-height:
            47px;

          display:
            grid;

          grid-template-columns:
            32px
            1fr
            auto;

          align-items:
            center;

          gap:
            9px;

          border-bottom:
            1px solid
            rgba(
              23,
              79,
              66,
              .13
            );
        }

        .achievement-export-card__row-icon {
          width:
            27px;

          height:
            27px;

          display:
            flex;

          align-items:
            center;

          justify-content:
            center;

          border-radius:
            50%;

          background:
            #c9e8e9;

          font-size:
            13px;
        }

        .achievement-export-card__row-icon--yellow {
          background:
            #f7df9f;
        }

        .achievement-export-card__row-left {
          display:
            flex;

          flex-direction:
            column;

          gap:
            1px;
        }

        .achievement-export-card__row-label {
          font-size:
            9px;

          color:
            #176050;

          font-weight:
            950;

          letter-spacing:
            .8px;
        }

        .achievement-export-card__row-small {
          font-size:
            8px;

          color:
            #6c998d;

          font-weight:
            700;
        }

        .achievement-export-card__row-value {
          padding:
            6px 9px;

          border-radius:
            999px;

          background:
            #d4edf0;

          color:
            #176050;

          font-size:
            clamp(
              9px,
              1.4vw,
              12px
            );

          font-weight:
            900;
        }

        .achievement-export-card__row-value--green {
          background:
            #b9e5c1;
        }

        /* ====================================================================
           MODAL SIDE
        ==================================================================== */

        .achievement-modal__side {
          display:
            flex;

          flex-direction:
            column;

          gap:
            14px;

          cursor:
            default;
        }

        .achievement-modal__side-label {
          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            9px;

          font-weight:
            900;

          letter-spacing:
            .15em;

          color:
            #68b88d;
        }

        .achievement-modal__side-title {
          margin:
            0;

          font-size:
            clamp(
              28px,
              4vw,
              46px
            );

          line-height:
            .95;

          font-weight:
            950;

          letter-spacing:
            -1.5px;

          color:
            #174f42;
        }

        .achievement-modal__side-text {
          margin:
            0;

          font-size:
            14px;

          line-height:
            1.65;

          color:
            rgba(
              23,
              79,
              66,
              .62
            );
        }

        .achievement-modal__quote {
          padding:
            13px 14px;

          border-left:
            4px solid
            #68b88d;

          border-radius:
            0 10px 10px 0;

          background:
            #e4f3df;

          color:
            #246956;

          font-size:
            12px;

          line-height:
            1.5;

          font-weight:
            800;
        }

        .achievement-modal__actions {
          display:
            grid;

          grid-template-columns:
            repeat(
              2,
              minmax(
                0,
                1fr
              )
            );

          gap:
            9px;

          margin-top:
            4px;
        }

        .achievement-modal__button {
          min-height:
            48px;

          display:
            flex;

          align-items:
            center;

          justify-content:
            center;

          gap:
            8px;

          padding:
            10px 13px;

          border:
            2px solid
            #174f42;

          border-radius:
            10px;

          background:
            #fffef0;

          color:
            #174f42;

          font-family:
            "JetBrains Mono",
            monospace;

          font-size:
            9px;

          font-weight:
            950;

          letter-spacing:
            .03em;

          cursor:
            pointer;

          transition:
            transform .18s ease,
            box-shadow .18s ease;
        }

        .achievement-modal__button:hover:not(:disabled) {
          transform:
            translateY(-2px);

          box-shadow:
            0 5px 0
            rgba(
              23,
              79,
              66,
              .14
            );
        }

        .achievement-modal__button:active:not(:disabled) {
          transform:
            translateY(1px);
        }

        .achievement-modal__button--primary {
          background:
            #b9e5c1;
        }

        .achievement-modal__button:disabled {
          opacity:
            .5;

          cursor:
            wait;
        }

        .achievement-modal__socials {
          display:
            flex;

          flex-wrap:
            wrap;

          gap:
            7px;

          padding-top:
            3px;
        }

        .achievement-modal__social {
          padding:
            6px 9px;

          border-radius:
            999px;

          background:
            rgba(
              23,
              79,
              66,
              .07
            );

          color:
            #588f82;

          font-size:
            8px;

          font-weight:
            800;
        }

        /* ====================================================================
           ANIMATIONS
        ==================================================================== */

        @keyframes treeStretch {
          0% {
            transform:
              scaleX(1)
              scaleY(1);
          }

          18% {
            transform:
              scaleX(.975)
              scaleY(1.035);
          }

          36% {
            transform:
              scaleX(1.025)
              scaleY(.98);
          }

          54% {
            transform:
              scaleX(.985)
              scaleY(1.018);
          }

          72% {
            transform:
              scaleX(1.01)
              scaleY(.995);
          }

          100% {
            transform:
              scaleX(1)
              scaleY(1);
          }
        }

        @keyframes fruitPop {
          0% {
            opacity:
              0;

            transform:
              translate(
                -50%,
                -50%
              )
              translateY(
                -28px
              )
              scale(
                .15
              )
              rotate(
                var(--fruit-rotation)
              );
          }

          35% {
            opacity:
              1;

            transform:
              translate(
                -50%,
                -50%
              )
              translateY(
                5px
              )
              scale(
                1.18
              )
              rotate(
                var(--fruit-rotation)
              );
          }

          55% {
            transform:
              translate(
                -50%,
                -50%
              )
              translateY(
                -3px
              )
              scale(
                .92
              )
              rotate(
                var(--fruit-rotation)
              );
          }

          75% {
            transform:
              translate(
                -50%,
                -50%
              )
              translateY(
                1px
              )
              scale(
                1.04
              )
              rotate(
                var(--fruit-rotation)
              );
          }

          100% {
            opacity:
              1;

            transform:
              translate(
                -50%,
                -50%
              )
              translateY(
                0
              )
              scale(
                1
              )
              rotate(
                var(--fruit-rotation)
              );
          }
        }

        @keyframes modalFadeIn {
          from {
            opacity:
              0;
          }

          to {
            opacity:
              1;
          }
        }

        @keyframes modalPop {
          from {
            opacity:
              0;

            transform:
              translateY(
                18px
              )
              scale(
                .96
              );
          }

          to {
            opacity:
              1;

            transform:
              translateY(
                0
              )
              scale(
                1
              );
          }
        }

        /* ====================================================================
           TABLET
        ==================================================================== */

        @media (max-width: 900px) {
          .achievement-grid {
            grid-template-columns:
              repeat(
                2,
                minmax(
                  0,
                  1fr
                )
              );
          }

          .achievement-modal__layout {
            grid-template-columns:
              minmax(
                260px,
                340px
              )
              minmax(
                0,
                1fr
              );
          }
        }

        /* ====================================================================
           MOBILE
        ==================================================================== */

        @media (max-width: 700px) {
          .redemption-tree {
            gap:
              32px;
          }

          .redemption-tree__stage {
            min-height:
              500px;

            border-radius:
              22px;
          }

          .redemption-tree__tree-wrap {
            width:
              96%;
          }

          .redemption-tree__buttons {
            grid-template-columns:
              1fr;
          }

          .achievement-heading {
            align-items:
              flex-start;

            flex-direction:
              column;
          }

          .achievement-grid {
            grid-template-columns:
              repeat(
                2,
                minmax(
                  0,
                  1fr
                )
              );

            gap:
              14px;
          }

          .achievement-card__art {
            margin-bottom:
              -34px;
          }

          .achievement-card__tree-overlay {
            width:
              91%;

            height:
              75%;
          }

          .achievement-modal-overlay {
            padding:
              10px;
          }

          .achievement-modal {
            max-height:
              calc(
                100vh - 20px
              );

            border-radius:
              15px;
          }

          .achievement-modal__topbar {
            min-height:
              58px;
          }

          .achievement-modal__body {
            padding:
              15px;
          }

          .achievement-modal__layout {
            grid-template-columns:
              1fr;
          }

          .achievement-export-card {
            max-width:
              390px;
          }
        }

        @media (max-width: 440px) {
          .achievement-grid {
            grid-template-columns:
              1fr;
          }

          .achievement-card__art {
            margin-bottom:
              -40px;
          }

          .achievement-card__tree-overlay {
            width:
              90%;

            height:
              76%;
          }

          .achievement-modal__actions {
            grid-template-columns:
              1fr;
          }
        }

        /* ====================================================================
           REDUCED MOTION
        ==================================================================== */

        @media (prefers-reduced-motion: reduce) {
          .redemption-tree__tree-wrap--stretch,
          .redemption-tree__fruit--new,
          .achievement-card-wrap--unlocked {
            animation:
              none;
          }

          .achievement-card-wrap,
          .achievement-modal__button,
          .achievement-modal__back {
            transition:
              none;
          }
        }

      `}</style>

      {/* ====================================================================
          TREE
      ==================================================================== */}

      <div className="redemption-tree__stage">
        <div
          className={`
            redemption-tree__tree-wrap
            ${
              isStretching
                ? "redemption-tree__tree-wrap--stretch"
                : ""
            }
          `}
        >
          <img
            key={activeTreeSrc}
            src={activeTreeSrc}
            alt={`Pohon level ${
              activeTreeIndex + 1
            }`}
            className="redemption-tree__tree"
            draggable={false}
          />

          <div className="redemption-tree__fruit-layer">
            {Array.from(
              {
                length:
                  fruitCount,
              },
              (_, index) => {
                const slot =
                  activeSlots[
                    index
                  ];

                if (!slot) {
                  return null;
                }

                const isNew =
                  index ===
                  newFruitIndex;

                return (
                  <div
                    key={`${activeTreeIndex}-${index}`}
                    className={`
                      redemption-tree__fruit
                      ${
                        isNew
                          ? "redemption-tree__fruit--new"
                          : ""
                      }
                    `}
                    style={
                      {
                        left:
                          slot.left,
                        top:
                          slot.top,
                        "--fruit-rotation":
                          `${slot.rotate}deg`,
                      } as React.CSSProperties
                    }
                  >
                    <div className="redemption-tree__fruit-stem" />

                    <div className="redemption-tree__fruit-leaf" />

                    <div className="redemption-tree__fruit-body" />
                  </div>
                );
              },
            )}
          </div>
        </div>

        <div className="redemption-tree__counter">
          <span className="redemption-tree__counter-label">
            BUAH TUMBUH
          </span>

          <span className="redemption-tree__counter-value">
            {fruitCount}/
            {MAX_FRUIT}
          </span>
        </div>
      </div>

      {/* ====================================================================
          REDEMPTION
      ==================================================================== */}

      <div className="redemption-tree__content">
        <div className="redemption-tree__heading">
          <span className="redemption-tree__eyebrow">
            MISSION REDEMPTION
          </span>

          <h2 className="redemption-tree__title">
            Bayar dosa. Tumbuhkan
            perjalananmu.
          </h2>

          <p className="redemption-tree__description">
            Pilih tindakan penebusan
            untuk menumbuhkan buah baru.
            Setiap pohon yang selesai akan
            membuka achievement card baru.
          </p>
        </div>

        <div className="redemption-tree__buttons">
          {redemptions.map(
            (redemption) => {
              const isFull =
                redemptionCount >=
                MAX_REDEMPTIONS;

              return (
                <button
                  key={
                    redemption.id
                  }
                  type="button"
                  disabled={
                    isFull
                  }
                  className="redemption-tree__button"
                  onClick={() =>
                    handleRedeem(
                      redemption,
                    )
                  }
                >
                  <span className="redemption-tree__button-label">
                    {
                      redemption.label
                    }
                  </span>

                  <span className="redemption-tree__button-points">
                    +
                    {
                      redemption.points
                    }
                  </span>
                </button>
              );
            },
          )}
        </div>
      </div>

      {/* ====================================================================
          ACHIEVEMENT GRID
      ==================================================================== */}

      <section className="achievement-section">
        <div className="achievement-heading">
          <div className="achievement-heading__left">
            <span className="achievement-eyebrow">
              TREE ACHIEVEMENTS
            </span>

            <h2 className="achievement-title">
              Koleksi Pohonmu
            </h2>

            <p className="achievement-description">
              Selesaikan satu pohon untuk
              membuka achievement card
              berikutnya.
            </p>
          </div>

          <div className="achievement-progress">
            {
              completedTreeCount
            }
            /
            {
              MAX_TREES
            }{" "}
            UNLOCKED
          </div>
        </div>

        <div className="achievement-grid">
          {TREE_ACHIEVEMENTS.map(
            (
              achievement,
              index,
            ) => {
              const unlocked =
                index <
                completedTreeCount;

              const rotations = [
                -1.4,
                1.2,
                -0.8,
                1.5,
                -1.1,
                0.9,
                -1.3,
              ];

              return (
                <div
                  key={
                    achievement.id
                  }
                  className={`
                    achievement-card-wrap
                    ${
                      unlocked
                        ? "achievement-card-wrap--unlocked"
                        : "achievement-card-wrap--locked"
                    }
                  `}
                  style={
                    {
                      "--card-rotation":
                        `${
                          rotations[
                            index
                          ] ??
                          0
                        }deg`,
                    } as React.CSSProperties
                  }
                  role={
                    unlocked
                      ? "button"
                      : undefined
                  }
                  tabIndex={
                    unlocked
                      ? 0
                      : -1
                  }
                  onClick={() => {
                    if (
                      unlocked
                    ) {
                      setSelectedAchievement(
                        achievement,
                      );
                    }
                  }}
                  onKeyDown={(
                    event,
                  ) => {
                    if (
                      !unlocked
                    ) {
                      return;
                    }

                    if (
                      event.key ===
                        "Enter" ||
                      event.key ===
                        " "
                    ) {
                      event.preventDefault();

                      setSelectedAchievement(
                        achievement,
                      );
                    }
                  }}
                >
                  <div className="achievement-card-back" />

                  <div className="achievement-card">
                    {/* HEADER */}

                    <div className="achievement-card__header">
                      <span className="achievement-card__label">
                        {unlocked
                          ? "TREE ACHIEVEMENT"
                          : "LOCKED"}
                      </span>

                      <span className="achievement-card__level">
                        L
                        {
                          achievement.level
                        }
                      </span>
                    </div>

                    {/* ======================================================
                        BACKGROUND + TREE
                    ====================================================== */}

                    <div className="achievement-card__art">

                      {/* BACKGROUND 870x1200 */}

                      <img
                        src={
                          ACHIEVEMENT_ART_SRC
                        }
                        alt=""
                        className="achievement-card__art-background"
                        draggable={
                          false
                        }
                      />

                      {/* TREE DI DEPAN BACKGROUND */}

                      <img
                        src={
                          achievement.image
                        }
                        alt=""
                        className="achievement-card__tree-overlay"
                        draggable={
                          false
                        }
                      />

                      {/* FADE */}

                      <div className="achievement-card__art-fade" />

                      {/* SOFT LIGHT */}

                      <div className="achievement-card__art-soft-light" />
                    </div>

                    {/* CAPTION */}

                    <div className="achievement-card__caption">
                      <div className="achievement-card__name">
                        {
                          achievement.name
                        }
                      </div>

                      <div className="achievement-card__subtitle">
                        {
                          achievement.subtitle
                        }
                      </div>

                      <div className="achievement-card__rows">
                        <div className="achievement-card__row">
                          <span className="achievement-card__icon">
                            🌱
                          </span>

                          <span className="achievement-card__row-label">
                            FUN FACT
                          </span>

                          <span className="achievement-card__row-value">
                            ECO
                          </span>
                        </div>

                        <div className="achievement-card__row">
                          <span className="achievement-card__icon">
                            💪
                          </span>

                          <span className="achievement-card__row-label">
                            STRENGTH
                          </span>

                          <span className="achievement-card__row-value">
                            {
                              achievement.strength
                            }
                          </span>
                        </div>

                        <div className="achievement-card__row">
                          <span className="achievement-card__icon achievement-card__icon--yellow">
                            ✦
                          </span>

                          <span className="achievement-card__row-label">
                            SIGNATURE
                          </span>

                          <span className="achievement-card__row-value">
                            {
                              achievement.signature
                            }
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* LOCK */}

                    {!unlocked && (
                      <div className="achievement-lock">
                        <div className="achievement-lock__circle">
                          🔒
                        </div>

                        <div className="achievement-lock__text">
                          FINISH TREE{" "}
                          {
                            achievement.level
                          }
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            },
          )}
        </div>

        {/* NEXT */}

        {nextAchievement && (
          <div
            style={{
              padding:
                "11px 14px",

              border:
                "1px solid rgba(23,79,66,.12)",

              borderRadius:
                12,

              background:
                "#edf7e8",

              color:
                "#4b8172",

              fontSize:
                11,

              lineHeight:
                1.5,

              fontWeight:
                700,

              cursor:
                "default",
            }}
          >
            🌱 Berikutnya:{" "}
            <strong
              style={{
                color:
                  "#176050",
              }}
            >
              {
                nextAchievement.name
              }
            </strong>{" "}
            akan terbuka setelah pohon
            saat ini selesai.
          </div>
        )}

        {!nextAchievement && (
          <div
            style={{
              padding:
                "12px 14px",

              border:
                "1px solid rgba(23,79,66,.12)",

              borderRadius:
                12,

              background:
                "#dff1df",

              color:
                "#176050",

              fontSize:
                11,

              lineHeight:
                1.5,

              fontWeight:
                900,

              cursor:
                "default",
            }}
          >
            🌳 Semua tree achievement
            sudah terbuka.
          </div>
        )}
      </section>

      {/* ====================================================================
          MODAL
      ==================================================================== */}

      {selectedAchievement && (
        <div
          className="achievement-modal-overlay"
          onMouseDown={(
            event,
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedAchievement(
                null,
              );
            }
          }}
        >
          <div className="achievement-modal">
            {/* TOPBAR */}

            <div className="achievement-modal__topbar">
              <div className="achievement-modal__topbar-left">
                <span className="achievement-modal__eyebrow">
                  ACHIEVEMENT UNLOCKED
                </span>

                <h3 className="achievement-modal__heading">
                  Tree Collection
                </h3>
              </div>

              <button
                type="button"
                className="achievement-modal__back"
                onClick={() =>
                  setSelectedAchievement(
                    null,
                  )
                }
              >
                ← KEMBALI
              </button>
            </div>

            {/* BODY */}

            <div className="achievement-modal__body">
              <div className="achievement-modal__layout">

                {/* ==========================================================
                    EXPORTABLE CARD
                ========================================================== */}

                <div
                  ref={
                    achievementModalRef
                  }
                  className="achievement-export-card"
                >
                  <div className="achievement-export-card__decor-a" />

                  <div className="achievement-export-card__decor-b" />

                  <span className="achievement-export-card__label">
                    TREE ACHIEVEMENT
                  </span>

                  <div className="achievement-export-card__japanese">
                    {
                      selectedAchievement.japanese
                    }
                  </div>

                  {/* ========================================================
                      ART
                  ======================================================== */}

                  <div className="achievement-export-card__art">

                    {/* BACKGROUND */}

                    <img
                      src={
                        ACHIEVEMENT_ART_SRC
                      }
                      alt=""
                      className="achievement-export-card__art-background"
                      draggable={
                        false
                      }
                    />

                    {/* TREE DI DEPAN BACKGROUND */}

                    <img
                      src={
                        selectedAchievement.image
                      }
                      alt=""
                      className="achievement-export-card__tree-overlay"
                      draggable={
                        false
                      }
                    />

                    {/* FADE */}

                    <div className="achievement-export-card__art-fade" />

                    {/* SOFT LIGHT */}

                    <div className="achievement-export-card__soft-light" />
                  </div>

                  {/* ========================================================
                      CAPTION
                  ======================================================== */}

                  <div className="achievement-export-card__caption">
                    <div className="achievement-export-card__name">
                      {
                        selectedAchievement.name
                      }
                    </div>

                    <div className="achievement-export-card__subtitle">
                      {
                        selectedAchievement.subtitle
                      }
                    </div>

                    <div className="achievement-export-card__rows">

                      <div className="achievement-export-card__row">
                        <span className="achievement-export-card__row-icon">
                          🌱
                        </span>

                        <div className="achievement-export-card__row-left">
                          <span className="achievement-export-card__row-label">
                            FUN FACT
                          </span>

                          <span className="achievement-export-card__row-small">
                            Your achievement
                          </span>
                        </div>

                        <span className="achievement-export-card__row-value">
                          ECO
                        </span>
                      </div>

                      <div className="achievement-export-card__row">
                        <span className="achievement-export-card__row-icon">
                          💪
                        </span>

                        <div className="achievement-export-card__row-left">
                          <span className="achievement-export-card__row-label">
                            STRENGTH
                          </span>

                          <span className="achievement-export-card__row-small">
                            {
                              selectedAchievement.strength
                            }
                          </span>
                        </div>

                        <span className="achievement-export-card__row-value">
                          {
                            selectedAchievement.strength
                          }
                        </span>
                      </div>

                      <div className="achievement-export-card__row">
                        <span className="achievement-export-card__row-icon achievement-export-card__row-icon--yellow">
                          ✦
                        </span>

                        <div className="achievement-export-card__row-left">
                          <span className="achievement-export-card__row-label">
                            SIGNATURE MOVE
                          </span>

                          <span className="achievement-export-card__row-small">
                            Your green habit
                          </span>
                        </div>

                        <span className="achievement-export-card__row-value achievement-export-card__row-value--green">
                          {
                            selectedAchievement.signature
                          }
                        </span>
                      </div>

                    </div>
                  </div>
                </div>

                {/* ==========================================================
                    SIDE INFORMATION
                ========================================================== */}

                <div className="achievement-modal__side">
                  <span className="achievement-modal__side-label">
                    LEVEL{" "}
                    {
                      selectedAchievement.level
                    }
                  </span>

                  <h2 className="achievement-modal__side-title">
                    {
                      selectedAchievement.name
                    }
                  </h2>

                  <p className="achievement-modal__side-text">
                    {
                      selectedAchievement.funFact
                    }
                  </p>

                  <div className="achievement-modal__quote">
                    “{
                      selectedAchievement.signature
                    }” — keep growing
                    your green journey.
                  </div>

                  <div className="achievement-modal__actions">
                    <button
                      type="button"
                      className="achievement-modal__button"
                      onClick={() =>
                        downloadAchievement(
                          selectedAchievement,
                        )
                      }
                    >
                      ↓ SIMPAN GAMBAR
                    </button>

                    <button
                      type="button"
                      className="achievement-modal__button achievement-modal__button--primary"
                      disabled={
                        isSharing
                      }
                      onClick={() =>
                        shareAchievement(
                          selectedAchievement,
                        )
                      }
                    >
                      {isSharing
                        ? "MENYIAPKAN..."
                        : "↗ BAGIKAN"}
                    </button>
                  </div>

                  <button
                    type="button"
                    className="achievement-modal__button"
                    onClick={
                      copyCaption
                    }
                  >
                    COPY SOCIAL CAPTION
                  </button>

                  <div className="achievement-modal__socials">
                    <span className="achievement-modal__social">
                      Instagram
                    </span>

                    <span className="achievement-modal__social">
                      WhatsApp
                    </span>

                    <span className="achievement-modal__social">
                      Facebook
                    </span>

                    <span className="achievement-modal__social">
                      X
                    </span>
                  </div>

                  <div
                    style={{
                      marginTop:
                        2,

                      padding:
                        "10px 12px",

                      borderRadius:
                        10,

                      background:
                        "rgba(255,255,255,.45)",

                      color:
                        "rgba(23,79,66,.52)",

                      fontSize:
                        9,

                      lineHeight:
                        1.5,

                      fontWeight:
                        700,

                      cursor:
                        "default",
                    }}
                  >
                    💡 Background card
                    menggunakan asset
                    870×1200. Pohon level
                    ditempatkan sebagai layer
                    terpisah di depannya.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
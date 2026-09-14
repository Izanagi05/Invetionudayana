import type { LucideIcon } from "lucide-react";
import { ClipboardPenLine, Leaf, Orbit, ShieldCheck } from "lucide-react";

export interface KarmaHistoryItem {
  label: string;
  detail: string;
  karma: number;
  tone: "sin" | "deed" | "neutral";
  time: string;
}

export interface ComingFeature {
  label: string;
  detail: string;
  icon: LucideIcon;
  href: string;
}

export const KARMA_SUMMARY = [
  { label: "LONG DRIVE", value: 25, color: "#f5a623" },
  { label: "AC ON 24H", value: 30, color: "#ef8354" },
  { label: "FOOD WASTE", value: 20, color: "#d96c75" },
  { label: "PLASTIC BAG", value: 8, color: "#9d6b46" },
];

export const KARMA_HISTORY: KarmaHistoryItem[] = [
  {
    label: "BIKE TO WORK",
    detail: "Earth deed logged",
    karma: -12,
    tone: "deed",
    time: "TODAY / 09:42",
  },
  {
    label: "AC ON 24H",
    detail: "Sin confessed",
    karma: 30,
    tone: "sin",
    time: "YESTERDAY / 18:21",
  },
  {
    label: "NO MEAT DAY",
    detail: "Earth deed logged",
    karma: -10,
    tone: "deed",
    time: "02 DAYS AGO",
  },
];

export const COMING_FEATURES: ComingFeature[] = [
  {
    label: "CONFESSION ROOM",
    detail: "Name the choices that weigh on you.",
    icon: ClipboardPenLine,
    href: "#confess",
  },
  {
    label: "REDEEM A DEED",
    detail: "Turn a score into something tangible.",
    icon: Leaf,
    href: "#redeem",
  },
  {
    label: "KARMA ORBIT",
    detail: "See the pattern your habits leave behind.",
    icon: Orbit,
    href: "#orbit",
  },
  {
    label: "PRIVATE RECORD",
    detail: "Your progress stays in this browser.",
    icon: ShieldCheck,
    href: "#record",
  },
];

import type { WallNotification } from "../confession-wall/data";

export interface AppNotification extends WallNotification {
  actor: string;
  type: "reaction" | "comment";
  preview: string;
  isMock?: boolean;
}

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: "mock-notification-reaction",
    confessionId: "mock-ac-seharian",
    text: "ij******** telah mereaction dosa anda",
    actor: "ij********",
    type: "reaction",
    preview: "AC menyala semalaman karena terlalu nyaman untuk bangun.",
    createdAt: new Date("2026-09-11T08:18:00.000Z").toISOString(),
    isMock: true,
  },
  {
    id: "mock-notification-comment",
    confessionId: "mock-nasi-kulkas",
    text: "ra****** meninggalkan bisikan di dosa anda",
    actor: "ra******",
    type: "comment",
    preview: "Sisa nasi itu masih kusimpan selama tiga minggu.",
    createdAt: new Date("2026-09-10T16:42:00.000Z").toISOString(),
    isMock: true,
  },
  {
    id: "mock-notification-reaction-2",
    confessionId: "mock-mobil-minimarket",
    text: "su***** merasa dosa anda juga",
    actor: "su*****",
    type: "reaction",
    preview: "Naik mobil ke minimarket yang jaraknya dua menit.",
    createdAt: new Date("2026-09-09T12:05:00.000Z").toISOString(),
    isMock: true,
  },
];

export function toAppNotification(
  notification: WallNotification,
): AppNotification {
  const actor = notification.text.split(" ")[0] || "someone";
  return {
    ...notification,
    actor,
    type: notification.type ?? "reaction",
    preview: "A trace from your confession wall.",
  };
}

import {
  ArrowUpRight,
  Clock,
  Heart,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import type { AppNotification } from "./data";

interface NotificationItemProps {
  notification: AppNotification;
  isRead: boolean;
  onSelect: (notification: AppNotification) => void;
}

function formatTime(date: string) {
  const diffMs = Date.now() - new Date(date).getTime();
  const minutes = Math.max(0, Math.floor(diffMs / 60000));
  if (minutes < 1) return "BARU SAJA";
  if (minutes < 60) return `${minutes} MENIT LALU`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} JAM LALU`;
  const days = Math.floor(hours / 24);
  return `${days} HARI LALU`;
}

export default function NotificationItem({
  notification,
  isRead,
  onSelect,
}: NotificationItemProps) {
  const isComment = notification.type === "comment";

  return (
    <div
      onClick={() => onSelect(notification)}
      className={`group block relative rounded-2xl border-2 transition-all duration-200 overflow-hidden cursor-pointer ${
        isRead
          ? "bg-[#f8f6ea]/90 border-[#4e9b7c]/30 shadow-[0_3px_0_#34735a]/50 hover:border-[#34735a] hover:shadow-[0_5px_0_#34735a] hover:-translate-y-0.5"
          : "bg-[#fffdf7] border-[#34735a] shadow-[0_4px_0_#34735a] hover:shadow-[0_6px_0_#34735a] hover:-translate-y-0.5"
      }`}
    >
      {/* Unread Left Indicator Bar */}
      {!isRead && (
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#4e9b7c]"
        />
      )}

      <div className="p-4 sm:p-5 flex flex-col gap-3">
        {/* Top Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {isComment ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase bg-[#e0f2fe] text-[#0369a1] border border-[#0284c7]/30">
                <MessageCircle size={12} className="text-[#0284c7]" /> BISIKAN DINDING
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase bg-[#ffe4e6] text-[#be123c] border border-[#f43f5e]/30">
                <Heart size={12} className="text-[#f43f5e] fill-[#f43f5e]" /> REAKSI EMPATI
              </span>
            )}

            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#556e60] font-medium">
              <Clock size={11} />
              {formatTime(notification.createdAt)}
            </span>
          </div>

          <div>
            {!isRead ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-[#dcfce7] text-[#15803d] border border-[#16a34a]/30 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
                BARU
              </span>
            ) : (
              <span className="text-[10px] font-mono text-[#748c7d] uppercase tracking-wider">
                SUDAH DIBACA
              </span>
            )}
          </div>
        </div>

        {/* Content Row */}
        <div className="flex items-start gap-3.5">
          <div
            className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
              isComment
                ? "bg-[#e0f2fe] border-[#0284c7]/30 text-[#0284c7]"
                : "bg-[#ffe4e6] border-[#f43f5e]/30 text-[#f43f5e]"
            }`}
          >
            {isComment ? (
              <MessageCircle size={18} />
            ) : (
              <Heart size={18} className="fill-current" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm sm:text-base font-bold text-[#203028] leading-snug group-hover:text-[#2d664f] transition-colors">
              {notification.text}
            </p>

            {notification.preview && (
              <div className="mt-2 p-2.5 sm:p-3 rounded-xl bg-[#ecf6f0] border border-[#4e9b7c]/20 text-xs text-[#385244] leading-relaxed italic relative">
                <span className="text-[#4e9b7c] font-black mr-1 font-mono">“</span>
                {notification.preview}
                <span className="text-[#4e9b7c] font-black ml-1 font-mono">”</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer Link Prompt */}
        <div className="pt-2 border-t border-[#4e9b7c]/15 flex items-center justify-between text-xs font-mono">
          <span className="text-[#556e60] font-medium flex items-center gap-1">
            <Sparkles size={12} className="text-[#4e9b7c]" />
            Klik untuk melihat rincian & bisikan
          </span>
          <span className="inline-flex items-center gap-1 font-bold text-[#34735a] group-hover:text-[#203028] group-hover:translate-x-0.5 transition-all">
            Lihat Rincian <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </div>
  );
}

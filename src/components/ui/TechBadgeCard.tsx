import React from "react";
import { TechStackItem } from "@/types/portfolio";
import { TechStackIcon } from "@/components/ui/TechStackIcons";

interface TechBadgeCardProps {
  item: TechStackItem;
}

export function TechBadgeCard({ item }: TechBadgeCardProps) {
  return (
    <div className="group relative flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-zinc-900/70 hover:bg-zinc-900 border border-zinc-800/80 hover:border-emerald-500/40 transition-all duration-300 shrink-0 select-none shadow-sm hover:shadow-lg hover:shadow-emerald-500/5">
      <div
        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.badgeBg} border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}
      >
        <TechStackIcon iconKey={item.iconKey} className="w-5 h-5" />
      </div>

      <div className="pr-1">
        <div className="text-xs sm:text-sm font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors whitespace-nowrap">
          {item.name}
        </div>
        <div className="text-[10px] font-mono text-zinc-400 whitespace-nowrap">
          {item.category}
        </div>
      </div>
    </div>
  );
}

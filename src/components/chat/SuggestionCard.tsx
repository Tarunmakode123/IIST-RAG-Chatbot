import {
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  GraduationCap,
} from "lucide-react";
import { SuggestionCardItem } from "@/types/chat";

interface SuggestionCardProps {
  item: SuggestionCardItem;
  onSelect: (question: string) => void;
}

const ICON_MAP = {
  GraduationCap,
  BookOpen,
  Award,
  Building2,
};

export function SuggestionCard({ item, onSelect }: SuggestionCardProps) {
  const Icon = ICON_MAP[item.iconName];

  return (
    <button
      type="button"
      onClick={() => onSelect(item.question)}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-2xs transition-all hover:border-[#0F2942]/35 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
    >
      <div className="flex w-full items-start justify-between gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2942]/8 text-[#0F2942] transition-colors group-hover:bg-[#0F2942] group-hover:text-white">
          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
          {item.category}
        </span>
      </div>

      <div className="mt-3.5 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-900 group-hover:text-[#0F2942]">
            {item.title}
          </h3>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600"
            aria-hidden="true"
          />
        </div>
        <p className="text-xs leading-relaxed text-slate-600">
          &ldquo;{item.question}&rdquo;
        </p>
      </div>
    </button>
  );
}

import { MessageSquareOff } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = "No conversations yet",
  description = "Start a new chat or pick a suggested topic to explore IIST CampusGPT.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-400">
        <MessageSquareOff className="h-4 w-4" aria-hidden="true" />
      </div>
      <p className="mt-2.5 text-xs font-semibold text-slate-700">{title}</p>
      <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
        {description}
      </p>
    </div>
  );
}

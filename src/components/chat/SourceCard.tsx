import { ExternalLink, FileText } from "lucide-react";
import { SourceReference } from "@/types/chat";

interface SourceCardProps {
  source: SourceReference;
}

export function SourceCard({ source }: SourceCardProps) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open sample source: ${source.title}`}
      className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-left transition-all hover:border-[#0F2942]/30 hover:bg-white hover:shadow-xs"
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0F2942]/8 text-[#0F2942]">
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        </div>
        <div className="min-w-0 space-y-1">
          <p className="truncate text-xs font-semibold text-slate-800 group-hover:text-[#0F2942]">
            {source.title}
          </p>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
            <span className="inline-flex items-center rounded-md bg-white px-1.5 py-0.5 font-medium text-slate-600 ring-1 ring-slate-200/80">
              {source.category}
            </span>
            {typeof source.pageNumber === "number" && (
              <span className="text-slate-500">Page {source.pageNumber}</span>
            )}
            <span className="inline-flex items-center rounded-md bg-orange-50 px-1.5 py-0.5 font-medium text-orange-700 ring-1 ring-orange-200/70">
              Sample Demo Source
            </span>
          </div>
          <p className="truncate font-mono text-[10px] text-slate-400">
            {source.url}
          </p>
        </div>
      </div>
      <ExternalLink
        className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-orange-600"
        aria-hidden="true"
      />
    </a>
  );
}

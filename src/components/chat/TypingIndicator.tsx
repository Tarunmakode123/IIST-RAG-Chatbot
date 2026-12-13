import { Sparkles } from "lucide-react";

export function TypingIndicator() {
  return (
    <div
      className="flex items-start gap-3"
      role="status"
      aria-live="polite"
      aria-label="IIST CampusGPT is preparing a demo response"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0F2942] text-white shadow-2xs">
        <Sparkles className="h-4 w-4 text-orange-300" aria-hidden="true" />
      </div>

      <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 animate-bounce rounded-full bg-[#0F2942]/60 [animation-delay:-0.3s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-[#0F2942]/60 [animation-delay:-0.15s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-orange-500/80" />
          </div>
          <span className="text-xs font-medium text-slate-500">
            Searching demo knowledge base...
          </span>
        </div>
      </div>
    </div>
  );
}

import { Menu, PanelLeftOpen, RotateCcw } from "lucide-react";

interface ChatHeaderProps {
  isSidebarCollapsed: boolean;
  onExpandSidebar: () => void;
  onOpenMobileMenu: () => void;
  onClearConversation: () => void;
  hasMessages: boolean;
}

export function ChatHeader({
  isSidebarCollapsed,
  onExpandSidebar,
  onOpenMobileMenu,
  onClearConversation,
  hasMessages,
}: ChatHeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-3 py-3 backdrop-blur-xs sm:px-6">
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        {/* Mobile drawer toggle */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
        >
          <Menu className="h-4.5 w-4.5" aria-hidden="true" />
        </button>

        {/* Desktop expand button when collapsed */}
        {isSidebarCollapsed && (
          <button
            type="button"
            onClick={onExpandSidebar}
            aria-label="Expand sidebar"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
          >
            <PanelLeftOpen className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        )}

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="truncate text-sm font-bold tracking-tight text-[#0F2942] sm:text-base">
              IIST CampusGPT
            </h1>

            {/* AI Assistant Status Indicator */}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="hidden sm:inline">Assistant Ready</span>
              <span className="sm:hidden">Ready</span>
            </span>

            {/* Demo Mode Indicator */}
            <span className="inline-flex items-center rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-700 ring-1 ring-orange-200/80">
              Demo Mode
            </span>
          </div>

          <p className="mt-0.5 truncate text-[11px] text-slate-500 sm:text-xs">
            Based on publicly available institutional information
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClearConversation}
        disabled={!hasMessages}
        aria-label="Clear conversation"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0F2942] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Clear conversation</span>
        <span className="sm:hidden">Clear</span>
      </button>
    </header>
  );
}

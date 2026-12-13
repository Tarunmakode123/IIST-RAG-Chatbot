"use client";

import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  GraduationCap,
  IndianRupee,
  Info,
  MessageSquare,
  PanelLeftClose,
  Plus,
  ShieldAlert,
  X,
} from "lucide-react";
import { SUGGESTED_TOPICS } from "@/data/mockResponses";
import { Conversation, SuggestedTopic } from "@/types/chat";
import { EmptyState } from "@/components/chat/EmptyState";

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
  onSelectTopic: (topic: SuggestedTopic) => void;
  onOpenAbout: () => void;
}

const TOPIC_ICON_MAP = {
  GraduationCap,
  BookOpen,
  IndianRupee,
  Award,
  Briefcase,
  Building2,
  CalendarDays,
};

export function Sidebar({
  conversations,
  activeConversationId,
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onNewChat,
  onSelectConversation,
  onSelectTopic,
  onOpenAbout,
}: SidebarProps) {
  const sidebarBody = (
    <div className="flex h-full flex-col bg-[#0F2942] text-slate-100">
      {/* Brand Header */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300 ring-1 ring-white/15">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight text-white">
              IIST CampusGPT
            </p>
            <p className="text-[11px] leading-snug text-slate-300">
              Indore Institute of Science and Technology
            </p>
          </div>
        </div>

        {/* Desktop Collapse Button */}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label="Collapse sidebar"
          className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white lg:flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
        >
          <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Mobile Close Button */}
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
        >
          <X className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      </div>

      {/* New Chat Button */}
      <div className="p-3">
        <button
          type="button"
          onClick={() => {
            onNewChat();
            onCloseMobile();
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-3.5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Chat</span>
        </button>
      </div>

      {/* Scrollable Navigation Sections */}
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 pb-3">
        {/* Recent Conversations */}
        <section aria-labelledby="recent-conversations-heading">
          <h2
            id="recent-conversations-heading"
            className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400"
          >
            Recent Conversations
          </h2>

          {conversations.length === 0 ? (
            <div className="rounded-xl bg-white/5 p-1">
              <EmptyState
                title="No recent chats"
                description="Your recent demo conversations will appear here."
              />
            </div>
          ) : (
            <ul className="space-y-1">
              {conversations.map((conv) => {
                const isActive = conv.id === activeConversationId;
                return (
                  <li key={conv.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectConversation(conv.id);
                        onCloseMobile();
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 ${
                        isActive
                          ? "bg-white/15 font-semibold text-white ring-1 ring-white/15"
                          : "text-slate-300 hover:bg-white/8 hover:text-white"
                      }`}
                    >
                      <MessageSquare
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isActive ? "text-orange-300" : "text-slate-400"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{conv.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Suggested Topics */}
        <section aria-labelledby="suggested-topics-heading">
          <h2
            id="suggested-topics-heading"
            className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400"
          >
            Suggested Topics
          </h2>
          <ul className="space-y-1">
            {SUGGESTED_TOPICS.map((topic) => {
              const Icon = TOPIC_ICON_MAP[topic.iconName];
              return (
                <li key={topic.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTopic(topic);
                      onCloseMobile();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-xs text-slate-300 transition-colors hover:bg-white/8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-orange-300/90"
                      aria-hidden="true"
                    />
                    <span className="truncate">{topic.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Footer: About IIST + Disclaimer */}
      <div className="border-t border-white/10 p-3 space-y-2.5">
        <button
          type="button"
          onClick={() => {
            onOpenAbout();
            onCloseMobile();
          }}
          className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
        >
          <Info className="h-3.5 w-3.5 shrink-0 text-orange-300" aria-hidden="true" />
          <span>About IIST</span>
        </button>

        <div className="rounded-xl bg-white/5 p-2.5 text-[11px] leading-relaxed text-slate-300 ring-1 ring-white/10">
          <div className="mb-1 flex items-center gap-1.5 font-semibold text-orange-200">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Demo Information Note</span>
          </div>
          <p className="text-slate-300/90">
            Illustrative frontend preview. Future releases will retrieve verified
            data from official IIST sources via RAG.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        aria-label="CampusGPT Navigation"
        className={`hidden shrink-0 transition-all duration-200 lg:block ${
          isCollapsed ? "w-0 overflow-hidden" : "w-72"
        }`}
      >
        <div className="h-full w-72">{sidebarBody}</div>
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          {/* Drawer Panel */}
          <div className="relative z-50 h-full w-72 max-w-[85vw] shadow-xl">
            {sidebarBody}
          </div>
        </div>
      )}
    </>
  );
}

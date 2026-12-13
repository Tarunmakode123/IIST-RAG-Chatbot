"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  User,
} from "lucide-react";
import { ChatMessage as ChatMessageType, FeedbackType } from "@/types/chat";
import { MarkdownContent } from "./MarkdownContent";
import { SourceCard } from "./SourceCard";

interface ChatMessageProps {
  message: ChatMessageType;
  onFeedback: (messageId: string, feedback: FeedbackType) => void;
}

export function ChatMessage({ message, onFeedback }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);

  const isUser = message.role === "user";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  if (isUser) {
    return (
      <div className="flex items-start justify-end gap-3">
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#0F2942] px-4 py-3 text-sm leading-relaxed text-white shadow-xs sm:max-w-[75%]">
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-700"
          aria-hidden="true"
        >
          <User className="h-4 w-4" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0F2942] text-white shadow-2xs"
        aria-hidden="true"
      >
        <Sparkles className="h-4 w-4 text-orange-300" />
      </div>

      <div className="min-w-0 flex-1 space-y-3">
        <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white p-4 shadow-2xs sm:p-5">
          {/* Assistant Header + Demo Indicator */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#0F2942]">
                IIST CampusGPT
              </span>
              {message.isDemo !== false && (
                <span className="inline-flex items-center rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-medium text-orange-700 ring-1 ring-orange-200/80">
                  Illustrative Demo Response
                </span>
              )}
            </div>
          </div>

          {/* Markdown Body */}
          <div className="break-words">
            <MarkdownContent content={message.content} />
          </div>

          {/* Source Citations */}
          {message.sources && message.sources.length > 0 && (
            <div className="mt-4 border-t border-slate-100 pt-3.5">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Sample Source References — Illustrative Only ({message.sources.length})
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {message.sources.map((source) => (
                  <SourceCard key={source.id} source={source} />
                ))}
              </div>
            </div>
          )}

          {/* Action Bar: Copy + Feedback */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy response text"
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div
              className="flex items-center gap-1"
              role="group"
              aria-label="Response feedback"
            >
              <span className="mr-1 text-[11px] text-slate-400">Helpful?</span>
              <button
                type="button"
                onClick={() =>
                  onFeedback(
                    message.id,
                    message.feedback === "helpful" ? null : "helpful"
                  )
                }
                aria-label="Mark response as helpful"
                aria-pressed={message.feedback === "helpful"}
                className={`rounded-lg p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] ${
                  message.feedback === "helpful"
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                    : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                }`}
              >
                <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onFeedback(
                    message.id,
                    message.feedback === "not_helpful" ? null : "not_helpful"
                  )
                }
                aria-label="Mark response as not helpful"
                aria-pressed={message.feedback === "not_helpful"}
                className={`rounded-lg p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] ${
                  message.feedback === "not_helpful"
                    ? "bg-orange-50 text-orange-700 ring-1 ring-orange-200"
                    : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                }`}
              >
                <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

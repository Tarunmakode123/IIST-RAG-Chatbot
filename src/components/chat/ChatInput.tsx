"use client";

import { KeyboardEvent, useRef } from "react";
import { ArrowUp, Loader2 } from "lucide-react";

const MAX_CHARS = 1000;

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  isLoading: boolean;
}

export function ChatInput({
  value,
  onChange,
  onSend,
  isLoading,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const trimmed = value.trim();
  const isDisabled = trimmed.length === 0 || isLoading;
  const charCount = value.length;
  const isNearLimit = charCount >= MAX_CHARS * 0.8;

  const handleInput = (nextValue: string) => {
    if (nextValue.length <= MAX_CHARS) {
      onChange(nextValue);
    } else {
      onChange(nextValue.slice(0, MAX_CHARS));
    }

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        160
      )}px`;
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isDisabled) {
        onSend();
        if (textareaRef.current) {
          textareaRef.current.style.height = "auto";
        }
      }
    }
  };

  const handleSubmit = () => {
    if (!isDisabled) {
      onSend();
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  return (
    <div className="shrink-0 border-t border-slate-200 bg-white/95 px-3 py-3 backdrop-blur-xs sm:px-6 sm:py-4">
      <div className="mx-auto max-w-3xl">
        <div className="relative flex items-end gap-2 rounded-2xl border border-slate-300 bg-white p-2 shadow-xs transition-colors focus-within:border-[#0F2942] focus-within:ring-2 focus-within:ring-[#0F2942]/10">
          <label htmlFor="campusgpt-input" className="sr-only">
            Ask anything about IIST Indore
          </label>
          <textarea
            id="campusgpt-input"
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => handleInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about IIST Indore..."
            maxLength={MAX_CHARS}
            disabled={isLoading}
            className="max-h-40 min-h-[40px] w-full resize-none bg-transparent px-2.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          />

          <div className="flex shrink-0 items-center gap-2 pb-0.5 pr-0.5">
            {isNearLimit && (
              <span
                className={`text-[11px] font-medium tabular-nums ${
                  charCount >= MAX_CHARS ? "text-red-600" : "text-slate-400"
                }`}
              >
                {charCount}/{MAX_CHARS}
              </span>
            )}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isDisabled}
              aria-label="Send message"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2942] text-white transition-all hover:bg-[#173a5e] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-2 flex flex-col items-center justify-between gap-1 px-1 text-[11px] text-slate-500 sm:flex-row">
          <p className="text-center sm:text-left">
            AI-generated responses may contain errors. Always verify important
            information using official college sources.
          </p>
          <span className="hidden shrink-0 text-slate-400 sm:inline">
            Enter to send · Shift + Enter for new line
          </span>
        </div>
      </div>
    </div>
  );
}

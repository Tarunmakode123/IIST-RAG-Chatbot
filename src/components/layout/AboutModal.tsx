"use client";

import { GraduationCap, Info, X } from "lucide-react";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAskAboutIIST: () => void;
}

export function AboutModal({
  isOpen,
  onClose,
  onAskAboutIIST,
}: AboutModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-iist-title"
    >
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2942] text-white">
              <GraduationCap
                className="h-5 w-5 text-orange-300"
                aria-hidden="true"
              />
            </div>
            <div>
              <h2
                id="about-iist-title"
                className="text-base font-bold text-[#0F2942]"
              >
                About IIST CampusGPT
              </h2>
              <p className="text-xs text-slate-500">
                Indore Institute of Science and Technology (IIST), Indore
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            <strong className="font-semibold text-slate-900">
              IIST CampusGPT
            </strong>{" "}
            is designed to help prospective students, current students, and
            parents explore institutional information through a clear,
            conversational interface.
          </p>

          <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3 text-xs text-orange-900">
            <div className="mb-1 flex items-center gap-1.5 font-semibold">
              <Info className="h-3.5 w-3.5 text-orange-600" aria-hidden="true" />
              <span>Frontend Demonstration Phase</span>
            </div>
            <p className="leading-relaxed text-orange-800">
              This version uses illustrative mock responses only. In the next
              phase, it will connect to a FastAPI + Supabase PostgreSQL
              (pgvector) RAG pipeline to cite verified official IIST documents.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onAskAboutIIST();
            }}
            className="rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#173a5e]"
          >
            Ask CampusGPT about IIST
          </button>
        </div>
      </div>
    </div>
  );
}

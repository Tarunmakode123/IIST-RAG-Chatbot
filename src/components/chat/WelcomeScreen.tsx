import { GraduationCap, Info } from "lucide-react";
import { WELCOME_SUGGESTIONS } from "@/data/mockResponses";
import { SuggestionCard } from "./SuggestionCard";

interface WelcomeScreenProps {
  onSelectSuggestion: (question: string) => void;
}

export function WelcomeScreen({ onSelectSuggestion }: WelcomeScreenProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-4 py-8 sm:py-12">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2942] text-white shadow-sm ring-4 ring-[#0F2942]/10">
        <GraduationCap className="h-7 w-7 text-orange-300" aria-hidden="true" />
      </div>

      <h1 className="mt-5 text-center text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
        Welcome to IIST CampusGPT
      </h1>

      <p className="mt-2.5 max-w-xl text-center text-sm leading-relaxed text-slate-600 sm:text-base">
        Your intelligent guide to college information. Ask questions about
        admissions, courses, facilities and more.
      </p>

      <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/80 px-3.5 py-1.5 text-xs font-medium text-orange-800">
        <Info className="h-3.5 w-3.5 shrink-0 text-orange-600" aria-hidden="true" />
        <span>
          Frontend Demo Mode — Responses are illustrative samples, not verified
          official answers.
        </span>
      </div>

      <div className="mt-8 grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
        {WELCOME_SUGGESTIONS.map((item) => (
          <SuggestionCard
            key={item.id}
            item={item}
            onSelect={onSelectSuggestion}
          />
        ))}
      </div>
    </div>
  );
}

import {
  FileCheck2,
  ScanLine,
  SearchCheck,
  UserCheck,
  ClipboardCheck,
  Info,
} from "lucide-react";
import { aiPipelineStages } from "@/lib/content";

const stepIcons = [FileCheck2, ScanLine, SearchCheck, UserCheck, ClipboardCheck];

export function AiPipeline() {
  return (
    <div className="relative">
      {/* Animated connector (desktop) */}
      <div
        className="pointer-events-none absolute left-[10%] right-[10%] top-6 hidden h-px overflow-hidden bg-white/10 lg:block"
        aria-hidden="true"
      >
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-teal to-transparent scan-sweep" />
      </div>

      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
        {aiPipelineStages.map((stage, index) => {
          const Icon = stepIcons[index] ?? ClipboardCheck;
          return (
            <li key={stage.step} className="relative">
              <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-teal/40 bg-navy text-teal-300 shadow-[0_0_0_6px_rgba(11,22,48,1)]">
                  <Icon className="size-5" aria-hidden="true" />
                  <span
                    className="pulse-ring absolute inset-0 rounded-full border border-teal/50"
                    aria-hidden="true"
                  />
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-teal-300 lg:mt-5">
                  {stage.tag}
                </span>
              </div>
              <p className="mt-4 font-display text-[11px] font-extrabold tracking-[0.16em] text-slate-500 lg:mt-3">
                STEP {stage.step}
              </p>
              <h3 className="mt-1.5 font-display text-[16px] font-bold leading-snug text-white">
                {stage.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                {stage.description}
              </p>
            </li>
          );
        })}
      </ol>

      <p className="mt-8 flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-500">
        <Info className="mt-0.5 size-3.5 shrink-0 text-slate-500" aria-hidden="true" />
        Illustrative workflow. AI-assisted tools act as decision support; every
        reported outcome is verified at source and reviewed by a trained analyst.
      </p>
    </div>
  );
}

"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ClipboardCheck,
  Info,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "teal" | "amber" | "navy";

type ShowcaseRow = {
  label: string;
  detail: string;
  status: string;
  tone: Tone;
};

type ShowcaseTab = {
  id: string;
  label: string;
  blurb: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  rows: ShowcaseRow[];
  footnote: string;
};

const tabs: ShowcaseTab[] = [
  {
    id: "ai-checks",
    label: "AI-assisted checks",
    blurb:
      "Consistency signals across candidate-declared details and documents.",
    icon: Sparkles,
    eyebrow: "Step 02 · AI-assisted",
    title: "CV consistency scan",
    subtitle: "Comparing declared details across documents for review signals.",
    badge: "2 flags for review",
    rows: [
      {
        label: "Employment tenure",
        detail: "Mar 2021 – Dec 2023 (CV) vs Mar 2021 – Present (declared)",
        status: "Review",
        tone: "amber",
      },
      {
        label: "Designation",
        detail: "Senior Analyst — matches declared role",
        status: "Aligned",
        tone: "teal",
      },
      {
        label: "Qualification",
        detail: "B.Com, University of Mumbai (2018) — details consistent",
        status: "Aligned",
        tone: "teal",
      },
      {
        label: "Employment gap",
        detail: "Six-month gap between roles — clarification queued",
        status: "Review",
        tone: "amber",
      },
    ],
    footnote:
      "Flagged items are routed to a verification analyst for review — never reported automatically.",
  },
  {
    id: "human-review",
    label: "Human verification",
    blurb:
      "Trained analysts examine every signal and confirm findings at source.",
    icon: UserCheck,
    eyebrow: "Step 04 · Analyst review",
    title: "Analyst review queue",
    subtitle: "Flagged items are owned, investigated and documented.",
    badge: "Analyst assigned",
    rows: [
      {
        label: "Employment dates discrepancy",
        detail: "Assigned to verification analyst for source follow-up",
        status: "In review",
        tone: "amber",
      },
      {
        label: "Confirm with previous employer",
        detail: "HR source responded with confirmed tenure",
        status: "Confirmed",
        tone: "teal",
      },
      {
        label: "Record discrepancy rationale",
        detail: "Clarification note attached to the verification file",
        status: "Drafted",
        tone: "navy",
      },
    ],
    footnote:
      "Human analysts confirm findings with the relevant source before anything is reported.",
  },
  {
    id: "quality-review",
    label: "Quality review",
    blurb: "Structured checks before any report reaches an authorised reader.",
    icon: ClipboardCheck,
    eyebrow: "Step 05 · Quality review",
    title: "Pre-release quality checklist",
    subtitle: "Every report is reconciled, reviewed and ready to act on.",
    badge: "Ready for release",
    rows: [
      {
        label: "Verification scope matches the client package",
        detail: "All initiated checks accounted for",
        status: "Passed",
        tone: "teal",
      },
      {
        label: "Source response captured and dated",
        detail: "Evidence attached to each finding",
        status: "Passed",
        tone: "teal",
      },
      {
        label: "Declared details reconciled with source response",
        detail: "Mismatches documented with supporting notes",
        status: "Passed",
        tone: "teal",
      },
      {
        label: "Outcome category and limitations assigned",
        detail: "Report prepared for authorised client representatives",
        status: "Ready",
        tone: "navy",
      },
    ],
    footnote:
      "Reports are checked for accuracy, consistency and clarity before release.",
  },
  {
    id: "consent-audit",
    label: "Consent & audit trail",
    blurb: "A clear, documented record of scope, sources and outcomes.",
    icon: LockKeyhole,
    eyebrow: "End to end · Consent & audit",
    title: "Consent & audit trail",
    subtitle: "Every check begins with consent and leaves a documented trail.",
    badge: "Consent recorded",
    rows: [
      {
        label: "Consent recorded before initiation",
        detail: "Candidate authorisation captured for the agreed scope",
        status: "Completed",
        tone: "teal",
      },
      {
        label: "Role-based scope confirmed",
        detail: "Checks approved by the client for this role category",
        status: "Completed",
        tone: "teal",
      },
      {
        label: "Checks initiated and routed",
        detail: "Source coordination under way with tracked follow-ups",
        status: "In progress",
        tone: "amber",
      },
      {
        label: "Quality review and report delivery",
        detail: "Findings shared with authorised contacts through secure channels",
        status: "Next",
        tone: "navy",
      },
    ],
    footnote:
      "Each step leaves a clear record of what was checked, who confirmed it and any limitations.",
  },
];

const toneStyles: Record<Tone, string> = {
  teal: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/15",
  navy: "bg-slate-100 text-slate-700 ring-slate-500/15",
};

const dotStyles: Record<Tone, string> = {
  teal: "bg-emerald-500",
  amber: "bg-amber-500",
  navy: "bg-slate-400",
};

export function TechnologyShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tab = tabs[active];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % tabs.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = tabs.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-[0.84fr_1.16fr] lg:gap-10">
        {/* Tabs */}
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Inside the verification workflow"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:-mx-0 sm:px-0 lg:mx-0 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0"
        >
          {tabs.map((item, index) => {
            const isActive = active === index;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`${baseId}-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "relative shrink-0 rounded-2xl border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal lg:w-full lg:p-4",
                  isActive
                    ? "border-navy/10 text-white"
                    : "border-slate-200/80 bg-white text-navy hover:border-teal/40 hover:bg-teal/[0.03]"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId={`${baseId}-active-tab`}
                    className="absolute inset-0 rounded-2xl bg-navy shadow-lift"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 32 }
                    }
                  />
                ) : null}
                <span className="relative z-10 flex items-center gap-3 lg:items-start">
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
                      isActive
                        ? "bg-teal text-navy-950"
                        : "bg-mist text-teal-700"
                    )}
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block whitespace-nowrap font-display text-[14px] font-bold leading-snug lg:whitespace-normal lg:text-[15px]",
                        isActive ? "text-white" : "text-navy"
                      )}
                    >
                      {item.label}
                    </span>
                    <span
                      className={cn(
                        "mt-1 hidden text-[12.5px] leading-relaxed lg:block",
                        isActive ? "text-slate-300" : "text-slate-500"
                      )}
                    >
                      {item.blurb}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Illustrative panel */}
        <div className="relative">
          <div
            className="pointer-events-none absolute -inset-4 rounded-[32px] bg-gradient-to-tr from-teal/15 via-teal/5 to-transparent blur-2xl"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-lift">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-navy-900 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full bg-teal" />
                  <span className="size-2 rounded-full bg-gold/70" />
                  <span className="size-2 rounded-full bg-white/20" />
                </span>
                <p className="text-[12.5px] font-bold text-white">
                  Verification Intelligence
                </p>
              </div>
              <span className="rounded-full border border-gold/40 bg-gold/10 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-gold-300">
                Illustrative
              </span>
            </div>

            <div
              role="tabpanel"
              id={`${baseId}-panel-${tab.id}`}
              aria-labelledby={`${baseId}-tab-${tab.id}`}
              className="p-5 sm:p-6"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tab.id}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-teal-700">
                        {tab.eyebrow}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-extrabold text-navy">
                        {tab.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-slate-500">
                        {tab.subtitle}
                      </p>
                    </div>
                    <span className="rounded-full border border-teal/25 bg-teal/[0.07] px-2.5 py-1 text-[10.5px] font-bold text-teal-700">
                      {tab.badge}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-2.5">
                    {tab.rows.map((row, rowIndex) => (
                      <motion.div
                        key={`${tab.id}-${row.label}`}
                        initial={
                          reduce ? false : { opacity: 0, x: -10 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.32,
                          delay: 0.04 + rowIndex * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-start justify-between gap-3 rounded-xl border border-slate-200/80 bg-mist/50 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-bold leading-snug text-navy">
                            {row.label}
                          </p>
                          <p className="mt-0.5 text-[12px] leading-relaxed text-slate-500">
                            {row.detail}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold ring-1 ring-inset",
                            toneStyles[row.tone]
                          )}
                        >
                          <span
                            className={cn(
                              "size-1.5 rounded-full",
                              dotStyles[row.tone]
                            )}
                          />
                          {row.status}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <p className="mt-4 flex items-start gap-2 rounded-xl border border-teal/20 bg-teal/[0.05] px-3.5 py-2.5 text-[12px] leading-relaxed text-slate-600">
                    <ShieldCheck
                      className="mt-0.5 size-3.5 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                    {tab.footnote}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-5 flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-500">
        <Info className="mt-0.5 size-3.5 shrink-0 text-slate-400" aria-hidden="true" />
        Panels show illustrative sample interfaces with fictional data only — not a
        live client portal. Specific technology capabilities are confirmed with
        clients during onboarding.
      </p>
    </div>
  );
}

import {
  CheckCircle2,
  CircleDashed,
  Clock3,
  FileCheck2,
  GraduationCap,
  Home,
  Briefcase,
  ShieldCheck,
  Fingerprint,
  LockKeyhole,
  Sparkles,
  UserRound,
} from "lucide-react";
import type { ComponentType } from "react";
import { LogoMark } from "./logo";

type CheckRow = {
  label: string;
  sub: string;
  icon: ComponentType<{ className?: string }>;
  status: "Verified" | "In progress" | "Pending";
  progress?: number;
};

const checks: CheckRow[] = [
  {
    label: "Identity Verification",
    sub: "Document & identity match",
    icon: Fingerprint,
    status: "Verified",
  },
  {
    label: "Employment Verification",
    sub: "HR confirmation requested",
    icon: Briefcase,
    status: "In progress",
    progress: 62,
  },
  {
    label: "Education Verification",
    sub: "University records confirmed",
    icon: GraduationCap,
    status: "Verified",
  },
  {
    label: "Address Verification",
    sub: "Field visit scheduled",
    icon: Home,
    status: "In progress",
    progress: 40,
  },
  {
    label: "Criminal Record Check",
    sub: "Court-record search",
    icon: ShieldCheck,
    status: "Verified",
  },
];

const statusStyles: Record<CheckRow["status"], string> = {
  Verified: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  "In progress": "bg-teal/10 text-teal-700 ring-teal/25",
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/15",
};

const statusIcons: Record<CheckRow["status"], ComponentType<{ className?: string }>> = {
  Verified: CheckCircle2,
  "In progress": Clock3,
  Pending: CircleDashed,
};

export function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[580px]">
      {/* Ambient glow */}
      <div
        className="absolute -inset-8 rounded-[36px] bg-gradient-to-tr from-teal/25 via-teal/5 to-transparent blur-2xl"
        aria-hidden="true"
      />

      {/* Main dashboard card */}
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white shadow-[0_40px_90px_-30px_rgba(0,0,0,0.65)]">
        {/* Top bar */}
        <div className="relative flex items-center justify-between gap-3 overflow-hidden border-b border-white/10 bg-navy-900 px-4 py-3.5 sm:px-5">
          <span
            className="scan-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            aria-hidden="true"
          />
          <div className="relative flex items-center gap-2.5">
            <LogoMark className="h-7 w-auto" />
            <div className="leading-tight">
              <p className="text-[13px] font-bold text-white">Verification Overview</p>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
                Sample Workspace
              </p>
            </div>
          </div>
          <span className="rounded-full border border-gold/40 bg-gold/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
            Illustrative
          </span>
        </div>

        {/* Candidate + overall progress */}
        <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-4 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-navy text-sm font-bold text-teal-300">
                <UserRound className="size-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-navy">Sample Candidate</p>
                <p className="text-[11px] font-medium text-slate-500">
                  Profile ID: TV-SAMPLE-0248
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-right">
              <p className="text-lg font-extrabold leading-none text-navy">
                60<span className="text-xs font-semibold text-slate-400">%</span>
              </p>
              <p className="mt-0.5 text-[10px] font-medium text-slate-500">complete</p>
            </div>
          </div>
          <div className="mt-3.5">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span>Overall verification progress</span>
              <span>3 of 5 checks verified</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200">
              <div className="progress-fill h-full w-[60%] rounded-full bg-gradient-to-r from-teal-600 to-teal" />
            </div>
          </div>
        </div>

        {/* Checks list */}
        <div className="divide-y divide-slate-100 px-4 sm:px-5">
          {checks.map((check) => {
            const Icon = check.icon;
            const StatusIcon = statusIcons[check.status];
            return (
              <div key={check.label} className="flex items-center gap-3 py-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-mist text-navy">
                  <Icon className="size-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-navy">
                    {check.label}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">{check.sub}</p>
                  {check.progress ? (
                    <div className="mt-1.5 h-1 w-full max-w-[150px] overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="progress-fill h-full rounded-full bg-teal/70"
                        style={{ width: `${check.progress}%` }}
                      />
                    </div>
                  ) : null}
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10.5px] font-semibold ring-1 ring-inset ${statusStyles[check.status]}`}
                >
                  <StatusIcon className="size-3" />
                  {check.status}
                </span>
              </div>
            );
          })}
        </div>

        {/* AI-assisted consistency note */}
        <div className="flex items-center gap-2 border-t border-slate-100 bg-teal/[0.045] px-4 py-2.5 sm:px-5">
          <Sparkles className="size-3.5 shrink-0 text-teal-600" aria-hidden="true" />
          <p className="text-[10.5px] font-medium leading-snug text-slate-600">
            AI-assisted consistency check completed — routed for analyst review.
          </p>
        </div>

        {/* Bottom strip */}
        <div className="grid grid-cols-2 gap-2 border-t border-slate-100 bg-white px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50/60 px-2.5 py-2">
            <FileCheck2 className="size-4 shrink-0 text-teal-600" />
            <div className="leading-tight">
              <p className="text-[11px] font-semibold text-navy">Consent recorded</p>
              <p className="text-[10px] text-slate-500">Before checks begin</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50/60 px-2.5 py-2">
            <LockKeyhole className="size-4 shrink-0 text-teal-600" />
            <div className="leading-tight">
              <p className="text-[11px] font-semibold text-navy">Quality review</p>
              <p className="text-[10px] text-slate-500">Before report release</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-center text-[10px] font-medium text-slate-500 sm:px-5">
          Illustrative dashboard with sample data only — not a live client portal.
        </div>
      </div>

      {/* Floating card: status */}
      <div className="absolute -right-3 -top-4 hidden animate-[float_7s_ease-in-out_infinite_1s] items-center gap-2 rounded-xl border border-white/15 bg-navy-900/95 px-3 py-2.5 shadow-2xl backdrop-blur sm:-right-8 sm:-top-14 lg:flex">
        <span className="relative flex size-8 items-center justify-center rounded-full bg-teal/15 text-teal-300">
          <CircleDashed className="size-4.5" />
          <span
            className="pulse-ring absolute inset-0 rounded-full border border-teal/50"
            aria-hidden="true"
          />
        </span>
        <div className="leading-tight">
          <p className="text-[11px] font-bold text-white">Status tracking</p>
          <p className="text-[10px] text-slate-400">Illustrative view</p>
        </div>
      </div>
    </div>
  );
}

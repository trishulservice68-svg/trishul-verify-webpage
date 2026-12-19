import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Eye,
  Factory,
  FileCheck2,
  Headphones,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Layers,
  Lock,
  LockKeyhole,
  Mail,
  MessageCircle,
  ScanLine,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  Truck,
  UserCheck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { DashboardPreview } from "@/components/dashboard-preview";
import { ServiceIcon } from "@/components/service-icon";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { CheckMarquee } from "@/components/check-marquee";
import { CountUp } from "@/components/count-up";
import { TechnologyShowcase } from "@/components/technology-showcase";
import { services } from "@/lib/services";
import {
  aiCapabilities,
  differentiators,
  faqs,
  industries,
  processStages,
  solutionTeams,
  type AiCapability,
  type Differentiator,
  type SolutionTeam,
} from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Trishul Verify | Background Verification Company in Mumbai, India",
  },
  description:
    "Trishul Verify provides reliable, structured and confidential background verification and employee screening services in Mumbai and across India — combining AI-assisted workflows with human-verified outcomes across identity, employment, education, address and criminal record checks.",
  alternates: { canonical: "/" },
};

const differentiatorIcons: Record<Differentiator["icon"], React.ComponentType<{ className?: string }>> = {
  clipboardCheck: ClipboardCheck,
  heartHandshake: HeartHandshake,
  lock: Lock,
  eye: Eye,
  shieldCheck: ShieldCheck,
  messageCircle: MessageCircle,
  layers: Layers,
  headphones: Headphones,
};

const industryIcons = {
  code: Code2,
  banknote: Banknote,
  landmark: Landmark,
  heartPulse: HeartPulse,
  users: Users,
  factory: Factory,
  truck: Truck,
  shoppingBag: ShoppingBag,
  shield: ShieldCheck,
  briefcase: Briefcase,
} as const;

const capabilityIcons: Record<AiCapability["icon"], LucideIcon> = {
  scan: ScanLine,
  fileCheck: FileCheck2,
  workflow: Workflow,
  userCheck: UserCheck,
  shield: ShieldCheck,
  lock: LockKeyhole,
};

const solutionIcons: Record<SolutionTeam["icon"], LucideIcon> = {
  briefcase: Briefcase,
  users: Users,
  landmark: Landmark,
  factory: Factory,
  clipboardCheck: ClipboardCheck,
  sparkles: Sparkles,
};

const featuredServiceSlugs = [
  "identity-verification",
  "employment-verification",
  "education-verification",
  "address-verification",
  "criminal-record-verification",
  "reference-verification",
  "cv-validation",
  "uan-epfo-verification",
];

const featuredServices = services.filter((service) =>
  featuredServiceSlugs.includes(service.slug)
);

const outcomeExamples = [
  {
    label: "Verified",
    meaning:
      "The source confirmed the candidate's declared detail, or the document/record validated as expected.",
    tone: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  },
  {
    label: "Discrepancy",
    meaning:
      "The source response differs from the declared detail, or relevant records were identified and documented for review.",
    tone: "bg-amber-50 text-amber-700 ring-amber-600/15",
  },
  {
    label: "Insufficient information",
    meaning:
      "The available details were not sufficient to complete the check; additional information may be requested.",
    tone: "bg-slate-100 text-slate-700 ring-slate-500/15",
  },
  {
    label: "Unable to verify",
    meaning:
      "The source did not respond or could not confirm the detail within the follow-up period; the limitation is recorded.",
    tone: "bg-blue-50 text-blue-700 ring-blue-600/15",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="animate-drift pointer-events-none absolute -left-40 top-[-10rem] size-[560px] rounded-full bg-teal/15 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="animate-drift-slow pointer-events-none absolute -right-32 bottom-[-14rem] size-[520px] rounded-full bg-navy-700/70 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-teal/50 to-transparent"
          aria-hidden="true"
        />
        <div className="wrap relative grid grid-cols-1 items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-24 xl:py-28">
          <div>
            <Badge className="border-white/15 bg-white/[0.07] text-teal-300 backdrop-blur">
              <Sparkles className="size-3.5 text-teal-300" aria-hidden="true" />
              AI-assisted workflows · Human-verified outcomes
            </Badge>
            <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.06] tracking-tight text-balance sm:text-5xl lg:text-[3.55rem] xl:text-[3.9rem]">
              Make Every Hiring Decision with{" "}
              <span className="relative whitespace-nowrap text-teal-300">
                Confidence.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Reliable, structured and confidential background verification
              solutions that help organisations build safer, stronger and more
              trusted workplaces.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">
                  Request a Consultation
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outlineLight">
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] font-medium text-slate-300">
              {[
                "Consent-led verification",
                "Human-reviewed outcomes",
                "Confidential handling",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    className="size-4 text-teal-400"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/technology"
              className="group mt-6 inline-flex items-center gap-1.5 text-[13px] font-bold text-teal-300 transition-colors hover:text-white"
            >
              See how AI supports our verification workflow
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <Reveal delay={0.1} y={22}>
            <DashboardPreview />
          </Reveal>
        </div>

        {/* Capability strip */}
        <div className="relative border-t border-white/10 bg-navy-950/50 backdrop-blur-sm">
          <div className="wrap grid grid-cols-2 divide-x divide-white/10 lg:grid-cols-4">
            <div className="flex flex-col items-center justify-center gap-1 px-3 py-5 text-center sm:py-6">
              <CountUp
                value={13}
                className="font-display text-lg font-extrabold text-white sm:text-xl"
              />
              <span className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-slate-400">
                Verification services
              </span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 px-3 py-5 text-center sm:py-6">
              <CountUp
                value={10}
                className="font-display text-lg font-extrabold text-white sm:text-xl"
              />
              <span className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-slate-400">
                Industries supported
              </span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 px-3 py-5 text-center sm:py-6">
              <CountUp
                value={6}
                className="font-display text-lg font-extrabold text-white sm:text-xl"
              />
              <span className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-slate-400">
                Process stages
              </span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 px-3 py-5 text-center sm:py-6">
              <span className="font-display text-lg font-extrabold text-white sm:text-xl">
                Consent-first
              </span>
              <span className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-slate-400">
                Candidate process
              </span>
            </div>
          </div>
        </div>
      </section>

      <CheckMarquee dark />

      {/* ================= COMPANY INTRO ================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Who we are"
              title="A verification partner focused on accuracy, confidentiality and clarity."
              description="Trishul Verify is a Mumbai-based background verification and employee screening company supporting corporates, staffing firms, HR teams, recruitment agencies, BFSI organisations and growing businesses."
            />
            <div className="mt-6 grid gap-4 text-[15px] leading-relaxed text-slate-600">
              <p>
                We coordinate structured checks across identity, employment,
                education, address, criminal records and more — collecting
                only what is required, verifying through appropriate sources
                and documenting every outcome transparently.
              </p>
              <p>
                Our approach is simple: consent comes first, AI-assisted
                checks help surface inconsistencies early, trained analysts
                confirm every finding at source, and every report clearly
                states what was verified and any limitations that apply.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="navy">
                <Link href="/about">
                  About Trishul Verify
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/how-it-works">See how it works</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Target,
                  title: "Structured verification",
                  text: "Defined workflows, clear ownership and follow-up discipline on every check.",
                },
                {
                  icon: Sparkles,
                  title: "AI-assisted consistency checks",
                  text: "Declared details are compared across documents and records to surface mismatches early.",
                },
                {
                  icon: UserCheck,
                  title: "Human quality review",
                  text: "Trained analysts reconcile source responses against declared details before report release.",
                },
                {
                  icon: Lock,
                  title: "Confidential handling",
                  text: "Sensitive candidate information with restricted access and secure practices.",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className={`group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/35 hover:shadow-lift ${
                    index % 2 === 1 ? "sm:translate-y-6" : ""
                  }`}
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-navy text-teal-300 transition-colors duration-300 group-hover:bg-teal group-hover:text-navy-950">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[17px] font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= AI & TECHNOLOGY ================= */}
      <section className="relative overflow-hidden bg-mist py-20 sm:py-24">
        <div
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div className="wrap relative">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="AI & technology"
                title="Intelligence in the workflow. Human judgment in every report."
                description="Trishul Verify pairs structured verification expertise with AI-assisted workflows — surfacing inconsistencies earlier, keeping coordination on track and freeing our analysts to focus on verifying facts at source."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Button asChild variant="navy" className="shrink-0">
                <Link href="/technology">
                  Explore our technology
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="mt-12">
            <TechnologyShowcase />
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aiCapabilities.map((capability, index) => {
              const Icon = capabilityIcons[capability.icon];
              return (
                <Reveal key={capability.title} delay={(index % 3) * 0.05}>
                  <div className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lift">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-navy text-teal-300 transition-colors duration-300 group-hover:bg-teal group-hover:text-navy-950">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-teal/[0.08] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-teal-700">
                        {capability.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[17px] font-bold leading-snug text-navy">
                      {capability.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate-600">
                      {capability.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                      {capability.points.map((point) => (
                        <li
                          key={point}
                          className="inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[11px] font-semibold text-slate-600"
                        >
                          <CheckCircle2
                            className="size-3 text-teal-600"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.08} className="mt-8">
            <p className="flex items-start gap-2 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3.5 text-[12.5px] leading-relaxed text-slate-500">
              <ShieldCheck
                className="mt-0.5 size-4 shrink-0 text-teal-600"
                aria-hidden="true"
              />
              AI-assisted outputs are decision support only. Verification
              outcomes are based on source responses and reviewed by trained
              analysts before they appear in a report.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="relative bg-white py-20 sm:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Our services"
                title="Verification checks configured around your roles."
                description="From foundational identity and employment checks to specialised due diligence, each service is delivered with a clear scope, documented process and transparent outcomes."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Button asChild variant="secondary" className="shrink-0">
                <Link href="/services">
                  View all 13 services
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.04}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lift"
                >
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-teal to-teal/30 transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-teal-300 transition-colors duration-300 group-hover:bg-teal group-hover:text-navy-950">
                      <ServiceIcon name={service.icon} className="size-5.5" />
                    </span>
                    <span className="rounded-full bg-mist px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[17px] font-bold leading-snug text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-teal-700">
                    Learn more
                    <ArrowRight
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-navy/10 bg-mist p-6 shadow-card sm:flex-row sm:items-center sm:px-8">
              <div className="flex items-start gap-3.5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal-700">
                  <Sparkles className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[16px] font-bold text-navy">
                    Plus five more specialised checks
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Police clearance certificate assistance, credit verification,
                    global database screening, vendor due diligence and drug
                    &amp; alcohol testing coordination.
                  </p>
                </div>
              </div>
              <Button asChild className="shrink-0">
                <Link href="/services">Explore all services</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= SOLUTIONS BY TEAM ================= */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Solutions by team"
              title="One verification partner. Configured for the way your team hires."
              description="Different teams carry different risk. We map checks to your roles, policies and workforce model — so every hire is screened proportionately and consistently."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutionTeams.map((team, index) => {
              const Icon = solutionIcons[team.icon];
              return (
                <Reveal key={team.title} delay={(index % 3) * 0.05}>
                  <div className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lift">
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-teal/10 text-teal-700 transition-colors duration-300 group-hover:bg-teal group-hover:text-navy-950">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[18px] font-bold leading-snug text-navy">
                      {team.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate-600">
                      {team.description}
                    </p>
                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        Typical checks
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {team.checks.map((check) => (
                          <span
                            key={check}
                            className="inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[11.5px] font-semibold text-charcoal"
                          >
                            <span
                              className="size-1.5 rounded-full bg-teal"
                              aria-hidden="true"
                            />
                            {check}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-5">
              <p className="text-sm text-slate-600">
                Not sure which package fits your roles?
              </p>
              <Button asChild variant="navy">
                <Link href="/contact">
                  Talk to our team
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= WHY CHOOSE ================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Why choose Trishul Verify"
              title="Built for organisations that take hiring responsibility seriously."
              description="Every engagement is supported by structured processes, confidential handling and communication that keeps your team informed."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((item, index) => {
              const Icon = differentiatorIcons[item.icon];
              return (
                <Reveal key={item.title} delay={(index % 4) * 0.05}>
                  <div className="group h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(11,22,48,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-teal/35 hover:shadow-card">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-mist text-navy transition-colors duration-300 group-hover:bg-teal/10 group-hover:text-teal-700">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[16px] font-bold leading-snug text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div
          className="animate-drift pointer-events-none absolute -right-32 top-1/4 size-[440px] rounded-full bg-teal/10 blur-[110px]"
          aria-hidden="true"
        />
        <div className="wrap relative">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                dark
                eyebrow="How our verification process works"
                title="A clear six-stage process, from requirement to report."
                description="Structured coordination at every step — so you know what is being checked, what is pending, where AI assists and what the final report reflects."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Button asChild variant="outlineLight" className="shrink-0">
                <Link href="/how-it-works">
                  Explore the full process
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>

          <div className="relative mt-14">
            <div
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-teal/40 to-transparent lg:block"
              aria-hidden="true"
            />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-10">
              {processStages.map((stage, index) => (
                <Reveal key={stage.number} delay={(index % 3) * 0.06}>
                  <div className="group relative">
                    <div className="flex items-center gap-3">
                      <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-teal/40 bg-navy font-display text-sm font-extrabold text-teal-300 shadow-[0_0_0_6px_rgba(11,22,48,1)] transition-colors duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-navy-950">
                        {stage.number}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-400">
                        {stage.short}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Industries we support"
                title="Verification requirements differ by industry and role."
                description="We help organisations configure screening packages that reflect their sector, regulatory obligations, workforce model and role risk profile."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Button asChild variant="secondary" className="shrink-0">
                <Link href="/industries">
                  Explore industries
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((industry, index) => {
              const Icon = industryIcons[industry.icon];
              return (
                <Reveal key={industry.slug} delay={(index % 5) * 0.04}>
                  <Link
                    href={`/industries#${industry.slug}`}
                    className="group flex h-full items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(11,22,48,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-card"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-mist text-navy transition-colors group-hover:bg-teal/10 group-hover:text-teal-700">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="pt-0.5 font-display text-[14.5px] font-bold leading-snug text-navy">
                      {industry.name}
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGY & QUALITY ================= */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Quality & outcomes"
              title="Structured workflows, careful review and honest outcomes."
              description="We combine organised case coordination with disciplined quality checks so that every report is accurate, consistent and easy to act on."
            />
            <ul className="mt-7 grid gap-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Secure document handling",
                  text: "Candidate documents are collected for a defined purpose, accessed by authorised personnel and handled through secure processes.",
                },
                {
                  icon: ClipboardCheck,
                  title: "Structured quality review",
                  text: "Every finding is reconciled against the candidate's declared details before the report is released.",
                },
                {
                  icon: BadgeCheck,
                  title: "Consent-first information collection",
                  text: "Checks begin only after the candidate's consent and authorisation are recorded, and only the required information is collected.",
                },
                {
                  icon: Eye,
                  title: "Outcome clarity",
                  text: "Reports clearly distinguish verified details, discrepancies, insufficient information and unable-to-verify outcomes.",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm ring-1 ring-slate-200/70">
                    <item.icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15.5px] font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lift sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700">
                    Report outcomes
                  </p>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-navy">
                    How findings are presented
                  </h3>
                </div>
                <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8a6a24]">
                  Illustrative
                </span>
              </div>
              <div className="mt-6 grid gap-3">
                {outcomeExamples.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200/80 bg-mist/60 p-4 transition-colors duration-300 hover:border-teal/30 hover:bg-white"
                  >
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${item.tone}`}
                    >
                      {item.label}
                    </span>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-600">
                      {item.meaning}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[11.5px] leading-relaxed text-slate-500">
                Outcome categories are illustrative of report structure. Each
                report includes the scope checked, source responses and any
                limitations that apply.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= PRIVACY & COMPLIANCE ================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-mist via-white to-teal/[0.04] p-7 shadow-card sm:p-10 lg:p-12">
              <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <span className="eyebrow">Privacy &amp; compliance</span>
                  <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.14] tracking-tight text-navy text-balance sm:text-4xl">
                    Candidate information is handled with care, consent and
                    purpose limitation.
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                    Background verification involves sensitive personal
                    information. Our processes are designed around candidate
                    notice and consent, restricted access, confidential
                    handling and clear retention practices — supporting your
                    organisation&apos;s obligations under applicable Indian
                    data protection law.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button asChild variant="navy">
                      <Link href="/compliance">
                        Privacy &amp; Compliance
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/privacy-policy">Privacy Policy</Link>
                    </Button>
                  </div>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Candidate notice and consent",
                    "Purpose limitation",
                    "Confidential handling",
                    "Restricted access to information",
                    "Data retention and deletion",
                    "Secure document handling",
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 text-[13.5px] font-semibold text-navy shadow-[0_1px_2px_rgba(11,22,48,0.03)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-teal-600"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="Questions procurement and HR teams ask us."
              description="Have a question that is not covered here? Our team is happy to help."
            />
            <div className="mt-7 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card">
              <p className="text-sm font-semibold text-navy">
                Talk to our team directly
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 inline-flex items-center gap-2 text-[15px] font-bold text-teal-700 hover:text-teal-600"
              >
                <Mail className="size-4" aria-hidden="true" />
                {site.email}
              </a>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-600">
                {site.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.href}
                    className="hover:text-teal-700"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  LockKeyhole,
  ScanLine,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { TechnologyShowcase } from "@/components/technology-showcase";
import { AiPipeline } from "@/components/ai-pipeline";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import {
  aiCapabilities,
  responsibleAiPrinciples,
  technologyFaqs,
  type AiCapability,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "AI & Technology — Human-Led, AI-Assisted Verification",
  description:
    "Discover how Trishul Verify combines AI-assisted workflows with human verification analysts — structured consistency checks, coordinated source verification, quality review and consent-led data handling.",
  alternates: { canonical: "/technology" },
  openGraph: {
    title: "AI & Technology | Trishul Verify",
    description:
      "Human judgment, amplified by intelligent workflows. AI-assisted consistency checks, analyst-led verification and structured quality review.",
    url: "/technology",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Trishul Verify — Trust Begins with Verification.",
      },
    ],
  },
};

const capabilityIcons: Record<AiCapability["icon"], LucideIcon> = {
  scan: ScanLine,
  fileCheck: FileCheck2,
  workflow: Workflow,
  userCheck: UserCheck,
  shield: ShieldCheck,
  lock: LockKeyhole,
};

const approachPoints = [
  {
    icon: Sparkles,
    title: "AI prepares",
    text: "AI-assisted tools read documents, compare declared details and surface inconsistencies that deserve a closer look.",
  },
  {
    icon: UserCheck,
    title: "Analysts verify",
    text: "Trained verification analysts review every flagged item, coordinate with the relevant source and document the confirmed outcome.",
  },
  {
    icon: ClipboardCheck,
    title: "Quality gates apply",
    text: "Findings pass through a structured quality review before any report is released to authorised client representatives.",
  },
];

const securityControls = [
  {
    icon: LockKeyhole,
    title: "Restricted access",
    text: "Access to candidate information is limited to authorised personnel involved in the verification.",
  },
  {
    icon: FileCheck2,
    title: "Consent records",
    text: "Candidate consent and authorisation are recorded before any check is initiated.",
  },
  {
    icon: ShieldCheck,
    title: "Secure document handling",
    text: "Documents are collected for a defined purpose and handled confidentially across the verification lifecycle.",
  },
  {
    icon: ClipboardCheck,
    title: "Retention and deletion",
    text: "Information is retained only as required for the agreed purpose and applicable obligations, with documented deletion practices.",
  },
];

const transparencyCommitments = [
  "AI-assisted outputs are decision support — not automated hiring decisions.",
  "Reported outcomes rest on source confirmation and analyst review.",
  "We do not claim unrestricted access to government databases.",
  "We do not claim certifications or compliance statuses that have not been independently established and authorised.",
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="AI & technology"
        title="Human judgment, amplified by intelligent workflows."
        description="Trishul Verify combines verification expertise with AI-assisted technology — reducing manual effort, surfacing inconsistencies earlier and keeping every finding accountable to source confirmation."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "AI & Technology" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/contact">
              Request a Consultation
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outlineLight">
            <Link href="/services">Explore our services</Link>
          </Button>
        </div>
      </PageHero>

      {/* ================= APPROACH ================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="AI-assisted. Human-verified."
              description="Background verification deals in facts that affect people's careers and organisations' trust. Technology should make that process more consistent and transparent — never replace accountability."
            />
            <div className="mt-6 grid gap-4 text-[15px] leading-relaxed text-slate-600">
              <p>
                Our workflow uses AI-assisted tools to handle the repetitive,
                detail-heavy parts of verification: reading candidate-provided
                documents, comparing declared details for inconsistencies and
                keeping multi-step checks on track. That reduces manual effort
                and helps our analysts focus on judgment.
              </p>
              <p>
                Verification outcomes, however, always rest on source
                confirmation. An AI-generated signal is a prompt to look
                closer — never a conclusion in a report. Analysts review every
                flagged item, coordinate with the relevant employer,
                institution or authorised channel, and document what was
                actually confirmed.
              </p>
            </div>
            <ul className="mt-8 grid gap-4">
              {approachPoints.map((point) => (
                <li key={point.title} className="flex gap-4">
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-mist text-teal-700 ring-1 ring-slate-200/70">
                    <point.icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15.5px] font-bold text-navy">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {point.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-lift sm:p-9">
              <div
                className="bg-grid pointer-events-none absolute inset-0 opacity-50"
                aria-hidden="true"
              />
              <div
                className="animate-drift pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-teal/20 blur-[70px]"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="eyebrow eyebrow-light">
                    Operating principle
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-teal-300">
                    Human in the loop
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                      <Sparkles className="size-[18px]" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[16px] font-bold text-white">
                      AI-assisted
                    </h3>
                    <ul className="mt-3 grid gap-2 text-[12.5px] leading-relaxed text-slate-300">
                      <li>Structured document reading</li>
                      <li>Consistency signals across CV and records</li>
                      <li>Workflow tracking and follow-up coordination</li>
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-teal/30 bg-teal/[0.08] p-5">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-teal text-navy-950">
                      <UserCheck className="size-[18px]" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[16px] font-bold text-white">
                      Human-verified
                    </h3>
                    <ul className="mt-3 grid gap-2 text-[12.5px] leading-relaxed text-slate-200">
                      <li>Analysts review every flagged item</li>
                      <li>Findings confirmed with the source</li>
                      <li>Quality review before report release</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-white/10 bg-navy-950/60 px-4 py-3 text-[12.5px] text-slate-300">
                  <ShieldCheck
                    className="size-4 shrink-0 text-teal-400"
                    aria-hidden="true"
                  />
                  Source confirmation is always the basis of a reported
                  outcome.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= SHOWCASE ================= */}
      <section className="relative overflow-hidden bg-mist py-20 sm:py-24">
        <div
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div className="wrap relative">
          <Reveal>
            <SectionHeading
              eyebrow="Inside the workflow"
              title="Technology that supports every step of a check."
              description="Explore how AI-assisted tools, human verification and structured quality gates work together — from first consent to final report."
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <TechnologyShowcase />
          </Reveal>
        </div>
      </section>

      {/* ================= CAPABILITIES ================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="AI capability areas"
              title="Where AI supports our verification work."
              description="Six focused areas where AI-assisted tools help improve consistency and surface details for review — always under analyst oversight."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                    <h3 className="mt-4 font-display text-[18px] font-bold leading-snug text-navy">
                      {capability.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate-600">
                      {capability.description}
                    </p>
                    <ul className="mt-4 grid gap-2 border-t border-slate-100 pt-4">
                      {capability.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2 text-[12.5px] font-semibold text-charcoal"
                        >
                          <CheckCircle2
                            className="size-3.5 shrink-0 text-teal-600"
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
        </div>
      </section>

      {/* ================= PIPELINE ================= */}
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
        <div
          className="bg-grid pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="animate-drift-slow pointer-events-none absolute -left-24 top-1/3 size-[420px] rounded-full bg-teal/10 blur-[110px]"
          aria-hidden="true"
        />
        <div className="wrap relative">
          <Reveal>
            <SectionHeading
              dark
              align="center"
              eyebrow="End-to-end view"
              title="From consent to report, every stage is connected."
              description="A single structured workflow keeps clients, candidates and verification sources aligned — with AI assisting where it adds consistency and analysts owning every outcome."
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-14">
            <AiPipeline />
          </Reveal>
        </div>
      </section>

      {/* ================= RESPONSIBLE AI ================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Responsible AI principles"
              title="Powerful tools. Clear guardrails."
              description="Technology in background verification affects real people and real decisions. These principles govern how we apply AI-assisted tools in our work."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {responsibleAiPrinciples.map((principle, index) => (
              <Reveal key={principle.title} delay={(index % 3) * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(11,22,48,0.03)] transition-all duration-300 hover:border-teal/35 hover:shadow-card">
                  <span className="font-display text-[13px] font-extrabold tracking-[0.14em] text-teal-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-[17px] font-bold text-navy">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECURITY & TRANSPARENCY ================= */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Security & data protection"
              title="Built on confidentiality and restricted access."
              description="Technology only earns its place in verification if it protects candidate information. Our controls are designed around data minimisation, consent and accountable access."
            />
            <ul className="mt-8 grid gap-4">
              {securityControls.map((control) => (
                <li key={control.title} className="flex gap-4">
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm ring-1 ring-slate-200/70">
                    <control.icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15.5px] font-bold text-navy">
                      {control.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {control.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="navy">
                <Link href="/compliance">
                  Privacy &amp; compliance
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/privacy-policy">Privacy Policy</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lift sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700">
                    Transparency
                  </p>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-navy">
                    What we are careful not to claim
                  </h3>
                </div>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal-700">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
              </div>
              <ul className="mt-6 grid gap-3">
                {transparencyCommitments.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-mist/50 px-4 py-3.5 text-[13.5px] leading-relaxed text-charcoal"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[11.5px] leading-relaxed text-slate-500">
                Specific technology capabilities, integrations and data flows
                are confirmed with clients during onboarding and reflected in
                the agreed scope of services.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="AI & technology FAQ"
              title="Common questions about AI in verification."
              description="Clarity matters as much in how we use technology as in what we report. Here is how AI-assisted tools fit into our process."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion items={technologyFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="See how AI-assisted verification can work for your organisation."
        description="Talk to our team about your roles, volumes and screening policy. We will recommend a structured programme and explain exactly where technology assists and where our analysts stay accountable."
      />
    </>
  );
}

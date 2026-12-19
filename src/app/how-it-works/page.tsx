import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Mail,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { processStages, faqs } from "@/lib/content";
import { FaqAccordion } from "@/components/faq-accordion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How It Works — Our Verification Process",
  description:
    "Understand Trishul Verify's six-stage background verification process: requirement gathering, candidate consent, verification initiation, source verification, quality review and report delivery.",
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    title: "How Our Verification Process Works | Trishul Verify",
    description:
      "A structured six-stage process from requirement gathering and candidate consent to source verification, quality review and report delivery.",
    url: "/how-it-works",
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

const reportIncludes = [
  "Client and role reference details",
  "The verification scope and checks initiated",
  "Source contacted and date of verification",
  "Verified details as confirmed by the source",
  "Any discrepancies identified, with details",
  "Clarifications sought and candidate responses where applicable",
  "Outcome category and any limitations that apply",
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="A structured process from requirement to report."
        description="Every engagement follows six clear stages. You know what is being checked, candidates understand what is required, and reports are reviewed before they reach your team."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "How It Works" },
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

      {/* Timeline */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              eyebrow="Six stages"
              title="How our verification process works."
              description="Each stage has a clear purpose and together they create a consistent, auditable verification record."
            />
          </Reveal>

          <div className="relative mx-auto mt-14 max-w-4xl">
            <div
              className="pointer-events-none absolute bottom-6 left-6 top-6 hidden w-px bg-gradient-to-b from-teal/50 via-slate-200 to-slate-200 sm:block"
              aria-hidden="true"
            />
            <ol className="grid gap-6">
              {processStages.map((stage, index) => (
                <Reveal key={stage.number} delay={index * 0.05}>
                  <li className="relative sm:pl-20">
                    <span className="absolute left-0 top-0 hidden size-12 items-center justify-center rounded-full border border-teal/35 bg-white font-display text-sm font-extrabold text-teal-700 shadow-[0_0_0_6px_white] sm:flex">
                      {stage.number}
                    </span>
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-display text-xs font-extrabold tracking-[0.14em] text-teal-600 sm:hidden">
                          STAGE {stage.number}
                        </span>
                        <span className="rounded-full bg-teal/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-teal-700">
                          {stage.short}
                        </span>
                      </div>
                      <h2 className="mt-3 font-display text-xl font-extrabold text-navy sm:text-2xl">
                        {stage.title}
                      </h2>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                        {stage.description}
                      </p>
                      <ul className="mt-4 grid gap-2 border-t border-slate-100 pt-4">
                        {stage.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-sm leading-snug text-slate-600"
                          >
                            <CheckCircle2
                              className="mt-0.5 size-4 shrink-0 text-teal-600"
                              aria-hidden="true"
                            />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Report structure */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Report delivery"
              title="What your verification report includes."
              description="Reports are designed to be clear, consistent and easy to review — whether read by an HR manager, compliance officer or external auditor."
            />
            <ul className="mt-7 grid gap-2.5">
              {reportIncludes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-[14px] font-medium leading-snug text-charcoal shadow-[0_1px_2px_rgba(11,22,48,0.03)]"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4">
              {[
                {
                  icon: FileText,
                  title: "Secure delivery to authorised representatives",
                  text: "Reports are shared only with the client's authorised contacts through the agreed channel.",
                },
                {
                  icon: MessageSquareText,
                  title: "Support for clarification queries",
                  text: "Our team is available to explain findings, follow up on pending items and address report queries.",
                },
                {
                  icon: ShieldCheck,
                  title: "Documented records",
                  text: "Verification activity and outcomes are recorded to support your internal audit and compliance needs.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy text-teal-300">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3 rounded-2xl bg-navy px-5 py-4 text-sm text-slate-300">
                <Mail className="size-4 shrink-0 text-teal-300" aria-hidden="true" />
                Questions about the process? Email{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-teal-300 hover:text-white"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AI-assisted */}
      <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
        <div
          className="bg-grid pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="animate-drift-slow pointer-events-none absolute -left-24 top-1/3 size-[380px] rounded-full bg-teal/10 blur-[100px]"
          aria-hidden="true"
        />
        <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="AI-assisted at every step"
              title="Technology supports the process. People own the outcome."
              description="Across these six stages, AI-assisted tools help compare declared details, surface inconsistencies and coordinate follow-ups — while trained analysts confirm every finding at source and review every report."
            />
            <div className="mt-7">
              <Button asChild variant="outlineLight">
                <Link href="/technology">
                  Explore AI &amp; technology
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: Sparkles,
                  title: "Earlier signals",
                  text: "Consistency checks flag mismatches before source follow-up.",
                },
                {
                  icon: UserCheck,
                  title: "Analyst review",
                  text: "Flagged items are reviewed by trained verification analysts.",
                },
                {
                  icon: ShieldCheck,
                  title: "Source-confirmed",
                  text: "Outcomes rest on what the employer, institution or source confirms.",
                },
                {
                  icon: ClipboardCheck,
                  title: "Quality gate",
                  text: "Findings are reconciled and reviewed before release.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-5"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-teal/15 text-teal-300">
                    <item.icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 font-display text-[15.5px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Common questions"
              title="Good to know before you begin."
              description="A few practical questions about timelines, consent and how our checks are conducted."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <FaqAccordion items={faqs.slice(0, 6)} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Ready to start your first verification programme?"
        description="Share your roles and requirements — we will walk you through scope, consent process and report structure."
      />
    </>
  );
}

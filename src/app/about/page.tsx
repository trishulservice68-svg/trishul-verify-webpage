import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  Lock,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { operatingPrinciples } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Trishul Verify — a Mumbai-based background verification company focused on accuracy, confidentiality, structured verification and responsible hiring.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Trishul Verify | Background Verification Company in Mumbai",
    description:
      "A verification partner focused on accuracy, confidentiality, structured verification and responsible hiring.",
    url: "/about",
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

const compliancePoints = [
  "Candidate notice and consent before checks begin",
  "Purpose limitation — information used only for agreed verification",
  "Confidential handling with restricted access",
  "Data retention and deletion practices aligned to purpose",
  "Secure document handling and appropriate client/vendor agreements",
  "Processes designed to support Indian data protection obligations",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Trishul Verify"
        title="Trust begins with verification."
        description="Trishul Verify is a professional background verification and employee screening company based in Mumbai, Maharashtra — helping organisations make responsible hiring decisions with structured, confidential and transparent verification."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />

      {/* Who we are */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Who we are"
              title="A verification partner built around accuracy, confidentiality and clarity."
            />
            <div className="mt-6 grid gap-4 text-[15px] leading-relaxed text-slate-600">
              <p>
                Trishul Verify provides background verification services to
                corporates, staffing companies, HR departments, recruitment
                agencies, BFSI organisations and growing businesses. Our work
                sits at the point where an organisation decides to trust
                someone new — and that decision deserves careful, structured
                information.
              </p>
              <p>
                We coordinate a broad range of verification checks, from
                identity, employment, education and address verification to
                criminal record checks, reference checks, UAN/EPFO verification
                and vendor due diligence. Each check is delivered through a
                defined workflow with candidate consent at the start and a
                quality review before the report is released.
              </p>
              <p>
                We believe verification should be rigorous without being
                opaque. Our reports clearly state what was checked, what the
                source confirmed, where discrepancies were found and any
                limitations that apply — so your team can make decisions with
                confidence and a clear audit trail.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="navy">
                <Link href="/services">
                  Explore our services
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Request a consultation</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Target,
                  title: "What we do",
                  text: "Structured background verification and employee screening across 13 service categories for organisations hiring in India and beyond.",
                },
                {
                  icon: ShieldCheck,
                  title: "How we work",
                  text: "Defined workflows, clear ownership, follow-up discipline and quality review before every report is delivered.",
                },
                {
                  icon: HeartHandshake,
                  title: "Who we serve",
                  text: "Corporates, staffing and recruitment firms, HR teams, BFSI organisations and growing businesses across 10 industries.",
                },
                {
                  icon: Lock,
                  title: "What guides us",
                  text: "Consent-first processes, confidential handling, transparent communication and responsible reporting.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-mist/50 p-6"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-navy text-teal-300">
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

      {/* Vision & Mission */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Vision & mission"
              title="What we are working towards."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-3xl bg-navy p-8 text-white shadow-lift sm:p-10">
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
                <div
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-teal/20 blur-[70px]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                    <Eye className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-extrabold">
                    Our Vision
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                    To be a trusted verification partner for organisations
                    across India — known for accurate, responsible and
                    transparent background verification that supports safer,
                    stronger and more trusted workplaces.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-card sm:p-10">
                <span className="flex size-12 items-center justify-center rounded-xl bg-teal/10 text-teal-700">
                  <Compass className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-extrabold text-navy">
                  Our Mission
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                  To deliver structured verification services that respect
                  candidate privacy, support responsible hiring decisions and
                  give organisations clear, dependable information — through
                  disciplined processes, quality checks and open
                  communication.
                </p>
                <div className="mt-6 flex items-center gap-2.5 rounded-xl bg-mist px-4 py-3 text-sm font-semibold text-navy">
                  <CheckCircle2 className="size-4 text-teal-600" aria-hidden="true" />
                  Trust starts with consent and ends with clarity.
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Operating principles */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Operating principles"
              title="The standards we hold ourselves to."
              description="These principles guide how we coordinate checks, communicate with candidates and report findings to our clients."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {operatingPrinciples.map((principle, index) => (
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

      {/* Technology & AI */}
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
        <div
          className="bg-grid pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="animate-drift pointer-events-none absolute -right-24 top-1/4 size-[420px] rounded-full bg-teal/10 blur-[110px]"
          aria-hidden="true"
        />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Technology & AI"
              title="Human-led verification, powered by intelligent workflows."
              description="We believe technology should make verification more consistent and transparent — not less accountable. AI-assisted tools handle detail-heavy work while trained analysts own every finding."
            />
            <div className="mt-6 grid gap-4 text-[15px] leading-relaxed text-slate-300">
              <p>
                From structured document reading and CV consistency checks to
                workflow coordination and follow-ups, AI assistance helps us
                surface details that need a closer look and keep multi-step
                checks moving.
              </p>
              <p>
                Every flagged item is reviewed by a verification analyst and
                confirmed with the relevant source before it appears in a
                report. Our outcomes rest on evidence and human judgment.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/technology">
                  Explore AI &amp; technology
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outlineLight">
                <Link href="/how-it-works">How our process works</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Sparkles,
                  title: "AI-assisted checks",
                  text: "Document reading, CV consistency checks and workflow coordination surface details earlier.",
                },
                {
                  icon: UserCheck,
                  title: "Analyst-confirmed findings",
                  text: "Every flagged item is reviewed and confirmed with the relevant source by a trained analyst.",
                },
                {
                  icon: ShieldCheck,
                  title: "Guardrails & accountability",
                  text: "AI acts as decision support only. Hiring decisions remain with our clients and human review.",
                },
                {
                  icon: CheckCircle2,
                  title: "Source-confirmed reporting",
                  text: "Reports reflect what was verified at source, with discrepancies and limitations clearly noted.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition-colors duration-300 hover:border-teal/30 hover:bg-white/[0.08]"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-teal/15 text-teal-300">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[16.5px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Privacy & compliance */}
      <section className="pb-20 sm:pb-24">
        <div className="wrap">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-mist to-white p-7 shadow-card sm:p-10 lg:p-12">
              <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
                <div>
                  <span className="eyebrow">Privacy &amp; compliance</span>
                  <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.14] tracking-tight text-navy text-balance">
                    Handling candidate information responsibly is central to
                    our work.
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                    Background verification involves sensitive personal
                    information. We design our processes to respect candidate
                    privacy, limit information use to the agreed purpose and
                    support our clients&apos; obligations under applicable
                    Indian data protection law.
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    Trishul Verify does not claim certifications or compliance
                    statuses that have not been independently established and
                    authorised. We are transparent about the controls we apply
                    and welcome client due diligence on our practices.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button asChild variant="navy">
                      <Link href="/compliance">
                        Privacy &amp; compliance details
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/privacy-policy">Privacy Policy</Link>
                    </Button>
                  </div>
                </div>
                <ul className="grid content-start gap-3 sm:grid-cols-2">
                  {compliancePoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 text-[13.5px] font-semibold leading-snug text-navy shadow-[0_1px_2px_rgba(11,22,48,0.03)]"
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

      <CtaBand
        title="Let's build a verification programme that fits your organisation."
        description="Tell us about your roles, locations and screening requirements. Our team will help you choose the right checks and package configuration."
      />
    </>
  );
}

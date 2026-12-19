import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Briefcase,
  CheckCircle2,
  Code2,
  Factory,
  HeartPulse,
  Landmark,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { industries, type Industry } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Role-based background verification and employee screening for IT & ITES, BFSI, NBFCs & fintech, healthcare, staffing, manufacturing, logistics, retail, security and professional services.",
  alternates: { canonical: "/industries" },
  openGraph: {
    title: "Industries We Serve | Trishul Verify",
    description:
      "Sector-specific background verification programmes tailored to industry requirements and employee roles.",
    url: "/industries",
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

const iconMap: Record<Industry["icon"], LucideIcon> = {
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
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title="Verification that reflects your industry and your roles."
        description="Screening requirements change with sector, regulation and job responsibility. We help organisations across ten industries configure proportionate, lawful and clearly communicated verification programmes."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Industries" },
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

      {/* Intro note */}
      <section className="bg-white py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Role-based screening"
              title="Why verification requirements differ by industry and employee role."
              description="A field technician, a finance manager and a software engineer bring different levels of access, responsibility and risk. Regulated sectors may also have specific obligations. We help you map checks to role categories so screening is proportionate and defensible."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Role sensitivity",
                  text: "Access to funds, data, systems, premises and vulnerable people shapes which checks are relevant.",
                },
                {
                  title: "Regulatory context",
                  text: "BFSI, healthcare and listed organisations often have sector-specific obligations and audit expectations.",
                },
                {
                  title: "Workforce model",
                  text: "High-volume, distributed, contractual and remote workforces need different coordination approaches.",
                },
                {
                  title: "Candidate experience",
                  text: "Checks should be explained clearly, consented to and proportionate to the role being filled.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-mist/50 p-5"
                >
                  <h3 className="font-display text-[15px] font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Industry sections */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Ten industries"
              title="How we support organisations across sectors."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {industries.map((industry, index) => {
              const Icon = iconMap[industry.icon];
              return (
                <Reveal key={industry.slug} delay={(index % 2) * 0.06}>
                  <article
                    id={industry.slug}
                    className="scroll-mt-36 h-full rounded-2xl border border-slate-200/80 bg-white p-7 shadow-card sm:p-8"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-teal-300">
                        <Icon className="size-5.5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-xl font-bold leading-snug text-navy">
                          {industry.name}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {industry.description}
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 text-[14px] leading-relaxed text-slate-600">
                      {industry.focus}
                    </p>
                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        Commonly considered checks
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {industry.checks.map((check) => (
                          <span
                            key={check}
                            className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-[12px] font-semibold text-charcoal ring-1 ring-inset ring-slate-200/80"
                          >
                            <CheckCircle2
                              className="size-3.5 text-teal-600"
                              aria-hidden="true"
                            />
                            {check}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <p className="mx-auto mt-10 max-w-3xl text-center text-[13px] leading-relaxed text-slate-500">
              Check combinations shown are indicative. The final scope for each
              role should be based on your organisation&apos;s policy, legal
              advice and applicable regulatory requirements. Some checks are
              available only where legally permissible and with appropriate
              candidate authorisation.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Let's tailor a verification programme to your sector."
        description="Share your industry, role categories and hiring volume. We will help you define the right check combinations and reporting approach."
      />
    </>
  );
}

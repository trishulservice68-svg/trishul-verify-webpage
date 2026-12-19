import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  Layers,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ServiceIcon } from "@/components/service-icon";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Background Verification Services & Employee Screening",
  description:
    "Explore Trishul Verify's 13 background verification services — identity, employment, education, address, criminal record, reference, CV validation, UAN/EPFO, PCC assistance, credit, global database screening, vendor due diligence and drug & alcohol testing coordination.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Background Verification Services | Trishul Verify",
    description:
      "13 structured verification services for corporate background screening in India, delivered with candidate consent and transparent reporting.",
    url: "/services",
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

const packagePrinciples = [
  {
    icon: Layers,
    title: "Role-based configuration",
    text: "Combine checks by role, industry and policy — so entry-level, field, finance and leadership hires receive the right depth of screening.",
  },
  {
    icon: UserCheck,
    title: "Consent-first collection",
    text: "Candidates are informed of the scope and provide consent before checks begin. Only information required for the selected checks is collected.",
  },
  {
    icon: ClipboardCheck,
    title: "Structured reporting",
    text: "Reports clearly separate verified findings, discrepancies, insufficient information and unable-to-verify outcomes, with scope and limitations noted.",
  },
  {
    icon: ShieldCheck,
    title: "Focused on lawful sources",
    text: "Checks rely on authorised channels and lawful sources. We do not promise access to restricted government databases.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Verification services, built around how you hire."
        description="Choose from thirteen structured verification checks across identity, employment, education, address, risk and business due diligence — configured to match your roles, industry and screening policy."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services" },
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
            <Link href="/how-it-works">How our process works</Link>
          </Button>
        </div>
      </PageHero>

      {/* Services grid */}
      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              eyebrow="All services"
              title="Thirteen checks. One coordinated process."
              description="Select a service to understand what it covers, why organisations require it, how the process works, what information is needed and the limitations to keep in mind."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 0.05}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lift"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-teal-300 transition-colors duration-300 group-hover:bg-teal group-hover:text-navy-950">
                      <ServiceIcon name={service.icon} className="size-5.5" />
                    </span>
                    <span className="rounded-full bg-mist px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-slate-500">
                      {service.category}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-[19px] font-bold leading-snug text-navy">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-teal-700">
                    View details
                    <ArrowRight
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Package principles */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Configurable screening packages"
              title="Each package is shaped around the role and responsibility."
              description="No two roles carry the same risk. We help you choose checks that are proportionate, lawful and clearly explained to candidates."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {packagePrinciples.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-teal/10 text-teal-700">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[16.5px] font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which checks suit your roles?"
        description="Share your role categories and hiring volume with our team. We will recommend a structured package aligned to your screening policy and candidate experience."
      />
    </>
  );
}

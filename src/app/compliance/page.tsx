import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  FileLock2,
  FileText,
  Handshake,
  Lock,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy & Compliance",
  description:
    "How Trishul Verify approaches candidate notice and consent, purpose limitation, confidential handling, restricted access, data retention and secure document handling for background verification.",
  alternates: { canonical: "/compliance" },
  openGraph: {
    title: "Privacy & Compliance | Trishul Verify",
    description:
      "Our approach to candidate privacy, confidential handling and responsible data practices in background verification.",
    url: "/compliance",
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

const commitments = [
  {
    icon: UserCheck,
    title: "Candidate notice and consent",
    text: "Verification checks begin only after the candidate has been informed of the purpose and scope and has provided the required consent and authorisation. The consent record is retained as part of the verification file.",
  },
  {
    icon: FileText,
    title: "Purpose limitation",
    text: "Candidate information is used only for the agreed verification checks and reporting to authorised client representatives. It is not used for unrelated purposes or shared beyond the agreed scope.",
  },
  {
    icon: Lock,
    title: "Confidential handling",
    text: "Candidate information is treated as sensitive throughout its lifecycle and is not disclosed except as required to complete the agreed checks, deliver the report to authorised representatives, or meet legal obligations.",
  },
  {
    icon: Users,
    title: "Restricted access",
    text: "Access to candidate information is limited to authorised personnel who require it to perform the verification or quality review. Access is managed on a need-to-know basis.",
  },
  {
    icon: Clock3,
    title: "Retention and deletion",
    text: "Verification records are retained only for the period required by the agreed client arrangement, applicable contractual terms and legal obligations, and are deleted or returned in line with the applicable retention approach.",
  },
  {
    icon: FileLock2,
    title: "Secure document handling",
    text: "Documents shared for verification are collected for a defined purpose and handled through secure processes with appropriate safeguards against unauthorised access, loss or misuse.",
  },
  {
    icon: Handshake,
    title: "Client and vendor agreements",
    text: "Client and vendor engagements are supported by written agreements addressing confidentiality, data protection, purpose limitation, authorised use and security obligations appropriate to the service.",
  },
  {
    icon: ShieldCheck,
    title: "Indian data protection obligations",
    text: "Our processes are designed to support obligations under applicable Indian data protection law, including the Digital Personal Data Protection Act, 2023 where applicable, and our clients' related responsibilities as data fiduciaries.",
  },
];

export default function CompliancePage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy & compliance"
        title="Responsible handling of candidate information."
        description="Background verification deals with sensitive personal information. Our privacy and compliance approach is built around consent, purpose limitation, confidentiality, restricted access and careful document handling."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Privacy & Compliance" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={`mailto:${site.email}`}>
              Contact our team
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outlineLight">
            <Link href="/privacy-policy">Read Privacy Policy</Link>
          </Button>
        </div>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="Privacy and compliance in every verification programme."
              description="These are the practices we apply when handling information collected as part of background verification and website enquiries."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((item, index) => (
              <Reveal key={item.title} delay={(index % 4) * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-navy text-teal-300">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-display text-[16.5px] font-bold leading-snug text-navy">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card sm:p-10 lg:p-12">
              <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
                <div>
                  <span className="eyebrow">Transparency</span>
                  <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.14] tracking-tight text-navy text-balance">
                    We are clear about what we claim — and what we do not.
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                    Trishul Verify is committed to accurate, responsible
                    communication. We do not claim certifications, compliance
                    statuses, database access or capabilities that have not
                    been independently established and authorised.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button asChild variant="navy">
                      <Link href="/privacy-policy">
                        Privacy Policy
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/terms">Terms &amp; Conditions</Link>
                    </Button>
                  </div>
                </div>
                <ul className="grid content-start gap-3">
                  {[
                    "We do not claim ISO, SOC 2 or other certifications unless independently established and authorised.",
                    "We do not claim unrestricted access to government databases. Authorised channels are used only where permitted and with candidate consent.",
                    "We do not promise guaranteed turnaround times — timelines depend on source responses and information completeness.",
                    "This website is a public marketing and lead-generation website. It is not a client portal, candidate login or case-tracking platform.",
                    "Public enquiry forms must not be used to submit sensitive identity documents or candidate personal data.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-mist/60 px-4 py-3.5 text-[14px] leading-relaxed text-charcoal"
                    >
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-600"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Have privacy or compliance questions for your organisation?"
        description="Our team can walk you through how candidate information is collected, used, protected and retained as part of an engagement."
      />
    </>
  );
}

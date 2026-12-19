import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Info,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ServiceIcon } from "@/components/service-icon";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { services, getService } from "@/lib/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: { absolute: service.seoTitle },
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `/services/${service.slug}`,
      type: "website",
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
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    serviceType: "Background Verification",
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.url,
      email: site.email,
    },
    areaServed: { "@type": "Country", name: "India" },
    url: `${site.url}/services/${service.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <PageHero
        eyebrow={`${service.category} Verification`}
        title={service.title}
        description={service.summary}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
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
            <a href={`mailto:${site.email}`}>
              <Mail className="size-4" aria-hidden="true" />
              {site.email}
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          {/* Main content */}
          <div className="min-w-0">
            {/* Overview */}
            <div>
              <span className="eyebrow">Overview</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                What this check covers
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
                {service.intro}
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {service.covers.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-mist/50 px-4 py-3.5 text-[14px] leading-snug text-charcoal"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Why */}
            <div className="mt-14">
              <span className="eyebrow">Why it matters</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                Why organisations require this check
              </h2>
              <div className="mt-4 grid gap-3 text-[15.5px] leading-relaxed text-slate-600">
                {service.why.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Process */}
            <div className="mt-14">
              <span className="eyebrow">The process</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                How the verification process works
              </h2>
              <ol className="mt-7 grid gap-4">
                {service.process.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(11,22,48,0.03)] sm:p-6"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-navy font-display text-sm font-extrabold text-teal-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[16px] font-bold text-navy">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Required info */}
            <div className="mt-14">
              <span className="eyebrow">Information required</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                What information may be required
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
                The exact details needed can vary with the scope agreed. In
                general, this check may require:
              </p>
              <ul className="mt-6 grid gap-2.5">
                {service.requiredInfo.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-slate-200/80 px-4 py-3 text-[14.5px] leading-snug text-charcoal"
                  >
                    <ClipboardList
                      className="mt-0.5 size-4 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-start gap-2 text-[13.5px] leading-relaxed text-slate-500">
                <Info className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
                Sensitive identity documents should never be sent through the
                public enquiry form. Document collection, where required for a
                check, happens through the agreed candidate process.
              </p>
            </div>

            {/* Limitations */}
            <div className="mt-14">
              <span className="eyebrow">Important notes</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                Limitations and dependencies
              </h2>
              <div className="mt-5 rounded-2xl border border-amber-200/80 bg-amber-50/60 p-5 sm:p-6">
                <div className="flex items-center gap-2.5 text-amber-800">
                  <AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
                  <p className="font-display text-[15.5px] font-bold">
                    Please keep these dependencies in mind
                  </p>
                </div>
                <ul className="mt-4 grid gap-3">
                  {service.limitations.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-relaxed text-amber-950/80"
                    >
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Related */}
            {related.length > 0 ? (
              <div className="mt-14">
                <span className="eyebrow">Related services</span>
                <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                  Often configured together
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/services/${item.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-lift"
                    >
                      <span className="flex size-10 items-center justify-center rounded-xl bg-mist text-navy transition-colors group-hover:bg-teal/10 group-hover:text-teal-700">
                        <ServiceIcon name={item.icon} className="size-[18px]" />
                      </span>
                      <h3 className="mt-3.5 font-display text-[15px] font-bold leading-snug text-navy">
                        {item.title}
                      </h3>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-teal-700">
                        View details
                        <ArrowRight
                          className="size-3 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="grid gap-4">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-navy text-teal-300">
                    <ServiceIcon name={service.icon} className="size-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700">
                      {service.category}
                    </p>
                    <p className="font-display text-[15px] font-bold leading-snug text-navy">
                      {service.title}
                    </p>
                  </div>
                </div>
                <ul className="mt-5 grid gap-2 border-t border-slate-100 pt-4 text-[13px] text-slate-600">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-teal-600" aria-hidden="true" />
                    Consent-led verification
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-teal-600" aria-hidden="true" />
                    Documented, transparent outcomes
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-teal-600" aria-hidden="true" />
                    Confidential handling
                  </li>
                </ul>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white shadow-lift">
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
                <div className="relative">
                  <p className="font-display text-[17px] font-bold leading-snug">
                    Discuss {service.title.toLowerCase()} for your team
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-300">
                    Share your roles and volume requirements. Our team will
                    help you configure the right scope.
                  </p>
                  <div className="mt-5 grid gap-2.5">
                    <Button asChild>
                      <Link href="/contact">
                        Request a Consultation
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      <Mail className="size-4 text-teal-300" aria-hidden="true" />
                      {site.email}
                    </a>
                    <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 pt-1 text-[12.5px] text-slate-300">
                      {site.phones.map((phone) => (
                        <a
                          key={phone.raw}
                          href={phone.href}
                          className="inline-flex items-center gap-1.5 hover:text-teal-300"
                        >
                          <Phone className="size-3.5 text-teal-400" aria-hidden="true" />
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Add ${service.title.toLowerCase()} to your screening programme.`}
        description="We will help you align this check with your role categories, candidate consent process and reporting expectations."
      />
    </>
  );
}

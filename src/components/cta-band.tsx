import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { site } from "@/lib/site";
import { Reveal } from "./reveal";

export function CtaBand({
  title = "Ready to make every hiring decision with confidence?",
  description = "Talk to our team about your roles, locations and screening requirements. We will help you configure a structured verification programme that fits your organisation.",
  primaryLabel = "Request a Consultation",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-mist py-20 sm:py-24">
      <div className="wrap">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-center shadow-[0_40px_80px_-30px_rgba(11,22,48,0.55)] sm:px-12 sm:py-16">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-teal/20 blur-[90px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-28 -right-16 size-72 rounded-full bg-navy-700/70 blur-[90px]"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-3xl">
              <span className="eyebrow eyebrow-light justify-center">Start a conversation</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white text-balance sm:text-4xl lg:text-[2.7rem]">
                {title}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
                {description}
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/contact">
                    {primaryLabel}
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
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
                {site.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.href}
                    className="inline-flex items-center gap-2 transition-colors hover:text-teal-300"
                  >
                    <Phone className="size-3.5 text-teal-400" aria-hidden="true" />
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

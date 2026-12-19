import type { Metadata } from "next";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Trishul Verify for background verification and employee screening in Mumbai and across India. Email contact@trishulverify.com, call +91 93546 61288, or request a consultation.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Trishul Verify | Request a Consultation",
    description:
      "Speak to our team about your background verification requirements. Email contact@trishulverify.com or call +91 93546 61288.",
    url: "/contact",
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

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's talk about your verification requirements."
        description="Whether you are setting up a screening programme for the first time or reviewing your current process, our team is ready to help you choose the right checks."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      <section className="bg-mist py-16 sm:py-20 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Contact info */}
          <Reveal>
            <div className="grid gap-4">
              {/* Email highlighted */}
              <a
                href={`mailto:${site.email}`}
                className="group relative overflow-hidden rounded-2xl bg-navy p-6 text-white shadow-lift transition-transform duration-300 hover:-translate-y-0.5 sm:p-7"
              >
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
                <div
                  className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-teal/25 blur-[60px]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-teal text-navy-950">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300">
                    Email us — fastest way to reach our team
                  </p>
                  <p className="mt-1.5 break-all font-display text-[22px] font-extrabold text-white group-hover:text-teal-200 sm:text-2xl">
                    {site.email}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Share your requirement and we will respond with next
                    steps.
                  </p>
                </div>
              </a>

              {/* Phones */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal-700">
                    <Phone className="size-[18px]" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-[16px] font-bold text-navy">
                    Call us
                  </h2>
                </div>
                <div className="mt-4 grid gap-2.5">
                  {site.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.href}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-mist/40 px-4 py-3 text-[15px] font-bold text-navy transition-colors hover:border-teal/40 hover:bg-teal/5 hover:text-teal-700"
                    >
                      {phone.display}
                      <Phone className="size-4 text-teal-600" aria-hidden="true" />
                    </a>
                  ))}
                </div>
                {site.whatsappNumber ? (
                  <a
                    href={`https://wa.me/${site.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-600"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Message us on WhatsApp
                  </a>
                ) : null}
              </div>

              {/* Address */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal-700">
                    <MapPin className="size-[18px]" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-[16px] font-bold text-navy">
                    Office address
                  </h2>
                </div>
                <address className="mt-4 rounded-xl border border-slate-200/80 bg-mist/40 p-4 text-[14.5px] not-italic leading-relaxed text-charcoal">
                  {site.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-navy-800"
                >
                  Get directions on Google Maps
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>

              {/* Note */}
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 text-[13px] leading-relaxed text-slate-600 shadow-card">
                <ShieldCheck
                  className="mt-0.5 size-4.5 shrink-0 text-teal-600"
                  aria-hidden="true"
                />
                Please do not send candidate identity documents, Aadhaar or PAN
                copies, or other sensitive personal data through email or this
                enquiry form. Candidate information is collected only through
                the agreed verification process with consent.
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lift sm:p-8 lg:p-10">
              <span className="eyebrow">Enquiry form</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy sm:text-[1.9rem]">
                Request a consultation
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Tell us a little about your organisation and requirement. All
                fields marked with <span className="font-semibold text-teal-700">*</span>{" "}
                are required.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white pb-20 sm:pb-24">
        <div className="wrap">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-mist shadow-card">
              <div className="flex flex-col gap-3 border-b border-slate-200/80 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-navy text-teal-300">
                    <MapPin className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-bold text-navy">
                      Trishul Verify — Kandivali East, Mumbai
                    </p>
                    <p className="text-[12.5px] text-slate-500">
                      Thakur Village, Near Gundecha Trillium
                    </p>
                  </div>
                </div>
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-bold text-teal-700 hover:text-teal-600"
                >
                  Open in Google Maps
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="Trishul Verify office location on Google Maps"
                src={site.address.mapsEmbedUrl}
                className="h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

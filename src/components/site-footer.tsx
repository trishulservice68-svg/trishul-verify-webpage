import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "All Services", href: "/services" },
  { label: "AI & Technology", href: "/technology" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy & Compliance", href: "/compliance" },
];

export function SiteFooter() {
  const year = 2026;

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-300">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-0 size-[420px] rounded-full bg-teal/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="wrap relative">
        {/* Top */}
        <div className="grid gap-10 border-b border-white/10 py-14 lg:grid-cols-12 lg:gap-8">
          {/* Brand + contact */}
          <div className="lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Reliable, structured and confidential background verification
              solutions that help organisations build safer, stronger and more
              trusted workplaces.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-6 flex items-center gap-3 rounded-2xl border border-teal/25 bg-teal/[0.07] p-4 transition-colors hover:border-teal/50 hover:bg-teal/[0.12]"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal text-navy-950">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-teal-300">
                  Email us
                </span>
                <span className="mt-0.5 block truncate text-[15px] font-bold text-white group-hover:text-teal-200">
                  {site.email}
                </span>
              </span>
            </a>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {site.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={phone.href}
                  className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-teal-300"
                >
                  <Phone className="size-3.5 text-teal-400" aria-hidden="true" />
                  {phone.display}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              Verification Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              Office
            </h3>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-teal-400"
                  aria-hidden="true"
                />
                <address className="not-italic text-sm leading-relaxed text-slate-300">
                  {site.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-teal-300 transition-colors hover:text-white"
              >
                Get directions on Google Maps
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
            <a
              href={site.phones[0].href}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-teal-300"
            >
              <Phone className="size-4 text-teal-400" aria-hidden="true" />
              {site.phones[0].display}
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 py-6 text-[12.5px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Trishul Verify. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-teal-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-teal-300"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/compliance"
              className="transition-colors hover:text-teal-300"
            >
              Privacy &amp; Compliance
            </Link>
          </div>
        </div>
        <p className="border-t border-white/10 py-5 text-[11.5px] leading-relaxed text-slate-600">
          Trishul Verify provides background verification services in
          accordance with applicable laws, candidate consent and the agreed
          verification scope. Outcomes depend on source responses and are
          subject to applicable limitations. All sample dashboard content on
          this website is illustrative and does not represent live client or
          candidate data.
        </p>
      </div>
    </footer>
  );
}

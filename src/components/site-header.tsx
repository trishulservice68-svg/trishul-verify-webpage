"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Mail,
  MapPin,
  Phone,
  X,
  ArrowRight,
} from "lucide-react";
import { Logo } from "./logo";
import { Button } from "./ui/button";
import { primaryNav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="bg-navy-950 text-slate-300">
        <div className="wrap flex h-9 items-center justify-between gap-4 text-[12px]">
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-1.5 font-semibold text-teal-300 transition-colors hover:text-white"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              {site.email}
            </a>
            <a
              href={site.phones[0].href}
              className="hidden items-center gap-1.5 transition-colors hover:text-white sm:inline-flex"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              {site.phones[0].display}
            </a>
          </div>
          <div className="hidden items-center gap-1.5 md:flex">
            <MapPin className="size-3.5 text-teal-400" aria-hidden="true" />
            <span>Kandivali East, Mumbai, Maharashtra</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-slate-200/80 bg-white/92 shadow-[0_10px_30px_-18px_rgba(11,22,48,0.28)] backdrop-blur-xl"
            : "border-transparent bg-white"
        )}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-4">
          <Logo />

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {primaryNav.map((item) => {
              const active = isActive(item.href);
              if ("hasDropdown" in item && item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={item.href}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesOpen((open) => !open)}
                      className={cn(
                        "inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-semibold transition-colors xl:px-3.5 xl:text-[14px]",
                        active
                          ? "text-teal-700"
                          : "text-charcoal hover:text-teal-700"
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "size-3.5 transition-transform duration-200",
                          servicesOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                    {servicesOpen ? (
                      <div className="absolute left-1/2 top-full z-50 w-[620px] -translate-x-1/2 pt-3">
                        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-3 shadow-[0_30px_70px_-25px_rgba(11,22,48,0.35)]">
                          <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                            Verification Services
                          </p>
                          <div className="grid grid-cols-2 gap-0.5">
                            {services.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="group flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13.5px] font-medium text-charcoal transition-colors hover:bg-mist hover:text-teal-700"
                              >
                                <span>{service.title}</span>
                                <ArrowRight className="size-3.5 shrink-0 -translate-x-1 text-teal-600 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                              </Link>
                            ))}
                          </div>
                          <div className="mt-2 flex items-center justify-between gap-3 rounded-xl bg-navy px-4 py-3">
                            <p className="text-[12.5px] font-medium text-slate-300">
                              Not sure which checks fit your roles?
                            </p>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-bold text-teal-300 transition-colors hover:text-white"
                            >
                              View all services
                              <ArrowRight className="size-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-semibold transition-colors xl:px-3.5 xl:text-[14px]",
                    active
                      ? "text-teal-700"
                      : "text-charcoal hover:text-teal-700"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild size="md" className="hidden sm:inline-flex">
              <Link href="/contact">Request a Consultation</Link>
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-11 items-center justify-center rounded-xl border border-slate-200 text-navy transition-colors hover:bg-mist xl:hidden"
            >
              {mobileOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[108px] z-40 overflow-y-auto border-t border-slate-200 bg-white xl:hidden"
        >
          <div className="wrap flex min-h-full flex-col py-5">
            <nav aria-label="Mobile" className="flex flex-col gap-0.5">
              {primaryNav.map((item) => {
                if ("hasDropdown" in item && item.hasDropdown) {
                  return (
                    <div key={item.href} className="border-b border-slate-100">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={closeMobile}
                          className="flex-1 py-3.5 font-display text-[16px] font-bold text-navy"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileServicesOpen((open) => !open)
                          }
                          aria-expanded={mobileServicesOpen}
                          aria-label="Toggle services list"
                          className="inline-flex size-10 items-center justify-center rounded-lg text-slate-500 hover:bg-mist"
                        >
                          <ChevronDown
                            className={cn(
                              "size-4.5 transition-transform",
                              mobileServicesOpen && "rotate-180"
                            )}
                          />
                        </button>
                      </div>
                      {mobileServicesOpen ? (
                        <div className="mb-3 grid gap-0.5 rounded-xl bg-mist p-2">
                          {services.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onClick={closeMobile}
                              className="rounded-lg px-3 py-2.5 text-[14px] font-medium text-charcoal hover:bg-white hover:text-teal-700"
                            >
                              {service.title}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobile}
                    className={cn(
                      "border-b border-slate-100 py-3.5 font-display text-[16px] font-bold",
                      isActive(item.href) ? "text-teal-700" : "text-navy"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 grid gap-2.5">
              <Button asChild size="lg">
                <Link href="/contact" onClick={closeMobile}>
                  Request a Consultation
                </Link>
              </Button>
              <div className="grid grid-cols-2 gap-2.5">
                <Button asChild variant="secondary">
                  <a href={site.phones[0].href}>
                    <Phone className="size-4" /> Call us
                  </a>
                </Button>
                <Button asChild variant="secondary">
                  <a href={`mailto:${site.email}`}>
                    <Mail className="size-4" /> Email us
                  </a>
                </Button>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-mist p-4">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-sm font-bold text-teal-700"
              >
                <Mail className="size-4" />
                {site.email}
              </a>
              <div className="mt-2 grid gap-1 text-[13px] text-slate-600">
                {site.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.href}
                    className="inline-flex items-center gap-2 hover:text-teal-700"
                  >
                    <Phone className="size-3.5" />
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  Mail,
  MessageSquareText,
  Phone,
  X,
} from "lucide-react";
import { ContactForm } from "./contact-form";
import { LogoMark } from "./logo";
import { site } from "@/lib/site";

const SESSION_KEY = "tv-consultation-prompt";
const AUTO_OPEN_DELAY_MS = 35000;
const EXCLUDED_PREFIXES = ["/contact", "/privacy-policy", "/terms"];

export function ConsultationModal() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [launcherVisible, setLauncherVisible] = useState(false);
  const seenRef = useRef(false);
  const openRef = useRef(false);

  const excluded = EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname?.startsWith(`${prefix}/`)
  );

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const markSeen = useCallback(() => {
    seenRef.current = true;
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Storage can be unavailable in private browsing — the in-memory flag still applies.
    }
  }, []);

  // Automatic trigger: opens once per session after 35 seconds of active
  // time on the site (paused while the browser tab is hidden).
  useEffect(() => {
    if (excluded) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) {
        seenRef.current = true;
      }
    } catch {
      // ignore storage failures
    }

    const onScroll = () => setLauncherVisible(window.scrollY > 620);
    window.addEventListener("scroll", onScroll, { passive: true });

    if (seenRef.current) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    let remaining = AUTO_OPEN_DELAY_MS;
    let startedAt = 0;
    let timer: number | undefined;

    const startTimer = () => {
      if (document.hidden || seenRef.current || openRef.current) return;
      startedAt = Date.now();
      timer = window.setTimeout(() => {
        timer = undefined;
        if (seenRef.current || openRef.current) return;
        markSeen();
        setOpen(true);
      }, remaining);
    };

    const pauseTimer = () => {
      if (timer === undefined) return;
      window.clearTimeout(timer);
      timer = undefined;
      remaining = Math.max(0, remaining - (Date.now() - startedAt));
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        pauseTimer();
      } else {
        startTimer();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    startTimer();

    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [excluded, markSeen]);

  if (excluded) return null;

  const handleManualOpen = () => {
    markSeen();
    setOpen(true);
  };

  return (
    <>
      {/* Persistent launcher after the visitor has scrolled */}
      <AnimatePresence>
        {launcherVisible && !open ? (
          <motion.button
            type="button"
            onClick={handleManualOpen}
            aria-haspopup="dialog"
            aria-label="Open consultation enquiry form"
            initial={reduce ? false : { opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-navy py-3 pl-4 pr-5 text-[13px] font-bold text-white shadow-[0_18px_40px_-12px_rgba(11,22,48,0.65)] ring-1 ring-white/15 transition-colors hover:bg-navy-800 sm:bottom-6 sm:right-6"
          >
            <span className="relative flex size-7 items-center justify-center rounded-full bg-teal text-navy-950">
              <MessageSquareText className="size-3.5" aria-hidden="true" />
              <span
                className="pulse-ring absolute inset-0 rounded-full border border-teal"
                aria-hidden="true"
              />
            </span>
            Request a Consultation
          </motion.button>
        ) : null}
      </AnimatePresence>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="modal-overlay fixed inset-0 z-[80] bg-navy-950/70 backdrop-blur-sm" />
          <Dialog.Content className="modal-content fixed left-1/2 top-1/2 z-[81] max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-[980px] overflow-y-auto rounded-3xl bg-white shadow-[0_50px_120px_-30px_rgba(7,15,33,0.7)] focus:outline-none">
            <Dialog.Close
              aria-label="Close consultation form"
              className="absolute right-4 top-4 z-20 inline-flex size-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-600 shadow-sm backdrop-blur transition-colors hover:border-slate-300 hover:bg-mist hover:text-navy"
            >
              <X className="size-4.5" aria-hidden="true" />
            </Dialog.Close>

            <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
              {/* Left panel: pitch + contact */}
              <div className="relative hidden overflow-hidden bg-navy p-8 text-white lg:flex lg:flex-col lg:justify-between">
                <div
                  className="bg-grid pointer-events-none absolute inset-0 opacity-50"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -left-16 top-1/3 size-56 rounded-full bg-teal/20 blur-[80px]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex items-center gap-2.5">
                    <LogoMark className="h-9 w-auto" />
                    <span className="flex flex-col leading-none">
                      <span className="font-display text-[16px] font-extrabold tracking-[0.02em] text-white">
                        TRISHUL
                      </span>
                      <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.32em] text-teal-300">
                        Verify
                      </span>
                    </span>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-teal-300">
                    AI-assisted
                    <span className="size-1 rounded-full bg-slate-500" aria-hidden="true" />
                    Human-verified
                  </span>
                  <p className="mt-4 font-display text-[1.65rem] font-extrabold leading-[1.15] tracking-tight text-white text-balance">
                    Let&apos;s talk about your verification requirements.
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-slate-300">
                    Tell us about your roles and hiring volume. We will help you
                    configure a structured screening programme that fits your
                    organisation.
                  </p>
                  <ul className="mt-6 grid gap-2.5 text-[13px] text-slate-200">
                    {[
                      "Role-based check recommendations",
                      "Clear scope, process and next steps",
                      "Response from our team by email or phone",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-teal-400"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-10 grid gap-2.5 border-t border-white/10 pt-6 text-[13px]">
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 font-bold text-teal-300 transition-colors hover:text-white"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    {site.email}
                  </a>
                  {site.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.href}
                      className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
                    >
                      <Phone className="size-4 shrink-0 text-teal-400" aria-hidden="true" />
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right panel: form */}
              <div className="p-6 pt-14 sm:p-8 sm:pt-14 lg:p-9 lg:pt-10">
                <span className="eyebrow">Enquiry form</span>
                <Dialog.Title className="mt-3 font-display text-2xl font-extrabold leading-tight text-navy sm:text-[1.75rem]">
                  Request a consultation
                </Dialog.Title>
                <Dialog.Description className="mt-2 text-[14px] leading-relaxed text-slate-600">
                  Share a few details about your organisation and requirement.
                  Fields marked with{" "}
                  <span className="font-semibold text-teal-700">*</span> are
                  required.
                </Dialog.Description>
                <div className="mt-5">
                  <ContactForm />
                </div>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

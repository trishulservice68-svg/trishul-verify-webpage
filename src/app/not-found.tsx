import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/logo";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-0 size-[420px] rounded-full bg-teal/15 blur-[110px]"
        aria-hidden="true"
      />
      <div className="wrap relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <LogoMark className="h-14 w-auto" />
        <p className="mt-6 font-display text-[13px] font-extrabold uppercase tracking-[0.24em] text-teal-300">
          404 — Page not found
        </p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-tight tracking-tight text-balance sm:text-5xl">
          We couldn&apos;t find the page you were looking for.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
          The page may have moved or the link may be incorrect. Explore our
          services or get in touch with our team for help.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">
              <Home className="size-4" aria-hidden="true" />
              Back to home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outlineLight">
            <Link href="/services">
              <Search className="size-4" aria-hidden="true" />
              Explore services
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

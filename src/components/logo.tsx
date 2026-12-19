import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-auto", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tv-shield" x1="8" y1="4" x2="34" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#16284F" />
          <stop offset="1" stopColor="#0B1630" />
        </linearGradient>
        <linearGradient id="tv-trident" x1="20" y1="9" x2="20" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5EEAD4" />
          <stop offset="1" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <path
        d="M20 2.5 35.5 8.4v13.3c0 9.5-6.4 16.1-15.5 19.3C10.9 37.8 4.5 31.2 4.5 21.7V8.4L20 2.5Z"
        fill="url(#tv-shield)"
      />
      <path
        d="M20 2.5 35.5 8.4v13.3c0 9.5-6.4 16.1-15.5 19.3C10.9 37.8 4.5 31.2 4.5 21.7V8.4L20 2.5Z"
        stroke="rgba(200,165,92,0.55)"
        strokeWidth="1"
      />
      <path
        d="M20 9.5v24M16.4 14.2 20 9.5l3.6 4.7M11.5 13.5v9.3c0 3 2.2 5.2 5.2 5.2h.7M28.5 13.5v9.3c0 3-2.2 5.2-5.2 5.2h-.7"
        stroke="url(#tv-trident)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="33.5" r="1.4" fill="#C8A55C" />
    </svg>
  );
}

export function Logo({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <Link
      href="/"
      aria-label="Trishul Verify — Home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark className="h-10 w-auto transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[19px] font-extrabold tracking-[0.02em]",
            variant === "light" ? "text-navy" : "text-white"
          )}
        >
          TRISHUL
        </span>
        <span
          className={cn(
            "mt-1 text-[10.5px] font-bold uppercase tracking-[0.34em]",
            variant === "light" ? "text-teal-600" : "text-teal-300"
          )}
        >
          Verify
        </span>
      </span>
    </Link>
  );
}

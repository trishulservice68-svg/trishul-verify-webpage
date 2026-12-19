import { ShieldCheck } from "lucide-react";
import { services } from "@/lib/services";

export function CheckMarquee({ dark = false }: { dark?: boolean }) {
  const items = services.map((service) => service.title);

  return (
    <div
      className={
        dark
          ? "relative overflow-hidden border-y border-white/10 bg-navy-950/60 py-3.5"
          : "relative overflow-hidden border-y border-slate-200/80 bg-white py-3.5"
      }
      aria-label="Verification checks offered by Trishul Verify"
    >
      <div className="marquee">
        <div className="marquee-track items-center gap-0">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center"
              aria-hidden={copy === 1 ? "true" : undefined}
            >
              {items.map((title) => (
                <span
                  key={`${copy}-${title}`}
                  className={
                    dark
                      ? "inline-flex items-center gap-2.5 whitespace-nowrap px-5 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-slate-400"
                      : "inline-flex items-center gap-2.5 whitespace-nowrap px-5 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-slate-500"
                  }
                >
                  <ShieldCheck
                    className={
                      dark
                        ? "size-3.5 shrink-0 text-teal-400"
                        : "size-3.5 shrink-0 text-teal-600"
                    }
                    aria-hidden="true"
                  />
                  {title}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { cn } from "../../lib/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M20 3.5 34.3 11.75v16.5L20 36.5 5.7 28.25v-16.5L20 3.5Z"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <path
        d="M15.5 9.5c-5 4-5 7 0 10.5s5 6.5 0 10.5"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M24.5 9.5c5 4 5 7 0 10.5s-5 6.5 0 10.5"
        stroke="var(--accent-2)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M16.4 13.5h7.2M15.3 17.5h9.4M15.3 22.5h9.4M16.4 26.5h7.2"
        stroke="currentColor"
        strokeOpacity="0.42"
        strokeWidth="1"
      />
      <circle cx="20" cy="20" r="1.6" fill="var(--accent)" />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  compact?: boolean;
}

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <a
      href="#home"
      aria-label="Shivam — back to top"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:rotate-6" />
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[13px] font-semibold tracking-[0.14em] text-text">
            SHIVAM
          </span>
          {/* <span className="mt-1 font-mono text-[7px] uppercase tracking-[0.3em] text-muted">
            Portfolio
          </span> */}
        </span>
      ) : null}
    </a>
  );
}

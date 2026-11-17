import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode | null;
  children: ReactNode;
}

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-tight " +
  "transition-all duration-300 ease-out select-none " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 " +
  "active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400 text-ink-950 " +
    "shadow-[0_18px_42px_-16px_rgba(18,181,245,0.65),inset_0_1px_0_rgba(255,255,255,0.55)] " +
    "hover:brightness-110 hover:shadow-[0_24px_52px_-14px_rgba(76,212,255,0.75)] hover:-translate-y-0.5",
  secondary:
    "border border-gold-300/25 bg-ink-800/70 text-sand-50 backdrop-blur-sm " +
    "shadow-[inset_0_1px_0_rgba(76,212,255,0.15)] " +
    "hover:border-gold-300/65 hover:bg-ink-700/70 hover:shadow-[0_0_28px_-8px_rgba(18,181,245,0.45)] hover:-translate-y-0.5",
  ghost: "text-sand-200 hover:text-gold-300 px-0 py-0",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-[0.95rem]",
  lg: "px-7 py-4 text-base sm:px-8",
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  icon,
  className,
  children,
  href,
  ...rest
}: ButtonLinkProps) {
  const isExternal = Boolean(href && /^https?:\/\//.test(href));
  const resolvedIcon = icon === undefined ? <ArrowUpRight className="size-[1.1em]" aria-hidden="true" /> : icon;

  return (
    <a
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, variants[variant], variant !== "ghost" && sizes[size], className)}
      {...rest}
    >
      <span>{children}</span>
      {resolvedIcon && (
        <span className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {resolvedIcon}
        </span>
      )}
    </a>
  );
}

import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/utils/cn";

type RevealTag = "div" | "section" | "article" | "li" | "ul" | "span" | "p" | "header" | "figure";

interface RevealProps {
  as?: RevealTag;
  /** Atraso em milissegundos (para escalonar elementos) */
  delay?: number;
  className?: string;
  children: ReactNode;
  id?: string;
  style?: CSSProperties;
}

/**
 * Revela o conteúdo com uma transição suave quando entra na viewport.
 * Respeita `prefers-reduced-motion` via CSS.
 */
export function Reveal({ as = "div", delay = 0, className, children, id, style }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      id,
      className: cn("reveal", visible && "is-visible", className),
      style: { ...style, "--reveal-delay": `${delay}ms` } as CSSProperties,
    },
    children
  );
}

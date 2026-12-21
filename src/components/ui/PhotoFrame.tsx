import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { siteConfig } from "@/config/site";

interface PhotoFrameProps {
  src: string;
  alt: string;
  /** Prioriza o carregamento (usar apenas na primeira dobra) */
  priority?: boolean;
  className?: string;
  /** Legenda discreta exibida sobre a imagem */
  caption?: { title: string; subtitle?: string };
  /** Proporção do quadro */
  ratio?: "portrait" | "tall";
  objectPosition?: string;
}

type Status = "loading" | "ready" | "missing";

/**
 * Quadro da fotografia profissional de Arthur Lopes.
 * Se o arquivo não existir, exibe um espaço reservado — nunca uma foto de outra pessoa.
 */
export function PhotoFrame({
  src,
  alt,
  priority = false,
  className,
  caption,
  ratio = "portrait",
  objectPosition = "center 18%",
}: PhotoFrameProps) {
  const [status, setStatus] = useState<Status>("loading");
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setStatus("ready");
  }, [src]);

  return (
    <figure
      className={cn(
        "group/photo relative isolate w-full overflow-hidden rounded-[1.75rem] border border-gold-300/25 bg-ink-900 sm:rounded-[2rem]",
        "shadow-[0_30px_80px_-28px_rgba(3,7,17,0.95),0_0_45px_-18px_rgba(18,181,245,0.35)]",
        ratio === "portrait" ? "aspect-[4/5]" : "aspect-[3/4]",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-gold-300/80 to-transparent"
        aria-hidden="true"
      />

      {status !== "missing" && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={960}
          height={1200}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          sizes="(min-width: 1024px) 34vw, 90vw"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("missing")}
          style={{ objectPosition }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover/photo:scale-[1.015]",
            status === "ready" ? "opacity-100" : "opacity-0"
          )}
        />
      )}

      {status !== "ready" && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(120%_90%_at_50%_0%,#102342_0%,#071020_55%,#030711_100%)]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 grid-lines opacity-40 [mask-image:radial-gradient(70%_70%_at_50%_40%,#000_30%,transparent_100%)]" />
          <span className="relative font-display text-[clamp(5rem,18vw,9rem)] italic leading-none text-gold-300/90 text-gold-glow">
            {siteConfig.initials}
          </span>
          <span className="relative mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-sand-300">
            Fotografia profissional
          </span>
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-ink-950/95 via-ink-950/40 to-transparent"
        aria-hidden="true"
      />
      {caption && status === "ready" && (
        <figcaption className="absolute inset-x-0 bottom-0 z-20 px-5 pb-5 pt-10 sm:px-6 sm:pb-6">
          <p className="text-base font-bold tracking-tight text-sand-50">{caption.title}</p>
          {caption.subtitle && (
            <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold-300 sm:tracking-[0.22em]">
              {caption.subtitle}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}

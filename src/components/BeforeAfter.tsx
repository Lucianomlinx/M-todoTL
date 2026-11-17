import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Check, ChevronsLeftRight, X } from "lucide-react";
import { Eyebrow } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import beforeAfterImage from "@/assets/antes-depois.jpg";

/**
 * Par real de "antes e depois" do mesmo ambiente.
 * Coloque os arquivos em `public/images/resultados/antes.jpg` e `depois.jpg`.
 * Se os dois existirem, substituem a arte padrão automaticamente.
 */
const REAL_BEFORE = "/images/resultados/antes.jpg";
const REAL_AFTER = "/images/resultados/depois.jpg";

/** Posições inicial e final da revelação automática */
const SWEEP_FROM = 6;
const SWEEP_TO = 60;
const SWEEP_MS = 1100;

const beforeItems = [
  "Foto amadora de celular",
  "Iluminação fraca",
  "Ambiente sem ambientação",
  "Sem edição",
];

const afterItems = [
  "Fotografia profissional",
  "Iluminação valorizada",
  "Ambientação e organização",
  "Imagem valorizada",
];

function probeImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 1);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

export function BeforeAfter() {
  const [pos, setPos] = useState(SWEEP_FROM);
  const [interacted, setInteracted] = useState(false);
  const [realPair, setRealPair] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  // Usa o par real de fotos quando existir; caso contrário, a arte padrão.
  useEffect(() => {
    let alive = true;
    Promise.all([probeImage(REAL_BEFORE), probeImage(REAL_AFTER)]).then(([before, after]) => {
      if (alive && before && after) setRealPair(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  /* ---------- animação de revelação (reinicia a cada entrada na tela) ---------- */
  const cancelSweep = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startSweep = useCallback(
    (from: number, to: number, duration: number) => {
      cancelSweep();
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3); // ease-out cúbico
        setPos(from + (to - from) * eased);
        rafRef.current = p < 1 ? requestAnimationFrame(step) : null;
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [cancelSweep]
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Entra na tela → (re)dispara a revelação
          cancelSweep();
          if (reduce) setPos(SWEEP_TO);
          else startSweep(SWEEP_FROM, SWEEP_TO, SWEEP_MS);
        } else {
          // Sai da tela → reseta para o estado inicial
          cancelSweep();
          setPos(SWEEP_FROM);
          setInteracted(false);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelSweep();
    };
  }, [cancelSweep, startSweep]);

  /* ---------- interação ---------- */
  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, pct)));
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    cancelSweep(); // o usuário assume o controle
    draggingRef.current = true;
    setInteracted(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) updateFromClientX(e.clientX);
  };

  const endDrag = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      cancelSweep();
      setInteracted(true);
      setPos((p) => Math.min(96, Math.max(4, p + (e.key === "ArrowLeft" ? -step : step))));
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Texto */}
      <div className="lg:col-span-4">
        <Reveal>
          <Eyebrow>Antes &amp; Depois</Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <h3 className="mt-4 text-balance text-2xl font-extrabold leading-[1.1] tracking-[-0.025em] text-sand-50 sm:text-[1.7rem]">
            A mesma propriedade.{" "}
            <span className="font-display font-normal italic text-gold-300">
              Uma apresentação completamente diferente.
            </span>
          </h3>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-4 text-pretty text-[0.95rem] leading-relaxed text-sand-400">
            Arraste a barra para ver a transformação que uma apresentação profissional faz no seu imóvel.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 border-l-2 border-gold-300/50 pl-4 pr-14 font-display text-lg italic leading-snug text-sand-200 sm:pr-0">
            É essa transformação que aplico nos imóveis que gerencio.
          </p>
        </Reveal>
      </div>

      {/* Comparador compacto */}
      <div className="lg:col-span-8">
        <Reveal delay={100}>
          <div
            ref={trackRef}
            role="slider"
            aria-label="Comparador antes e depois. Arraste ou use as setas do teclado."
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={handleKeyDown}
            className="group relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl border border-sand-50/10 shadow-[0_30px_70px_-40px_rgba(3,7,17,0.95)] outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 sm:aspect-[16/10]"
          >
            {/* DEPOIS — base */}
            <img
              src={realPair ? REAL_AFTER : beforeAfterImage}
              alt="Imóvel com apresentação profissional e fotografia valorizada"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* ANTES — recortado à esquerda da barra */}
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden="true">
              <img
                src={realPair ? REAL_BEFORE : beforeAfterImage}
                alt=""
                draggable={false}
                className={
                  realPair
                    ? "absolute inset-0 h-full w-full object-cover"
                    : "absolute inset-0 h-full w-full rotate-[-0.6deg] scale-[1.07] object-cover"
                }
                style={
                  realPair
                    ? undefined
                    : { filter: "saturate(0.22) contrast(0.82) brightness(0.66) blur(1.4px) sepia(0.28)" }
                }
              />
              <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_50%,transparent_55%,rgba(3,7,17,0.5)_100%)]" />
            </div>

            {/* Rótulos mínimos */}
            <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-ink-950/65 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-sand-200 backdrop-blur-md sm:left-4 sm:top-4">
              Antes
            </span>
            <span className="absolute right-3 top-3 rounded-full border border-gold-300/45 bg-ink-950/65 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-gold-200 backdrop-blur-md sm:right-4 sm:top-4">
              Depois
            </span>

            {/* Barra divisória + alça */}
            <div className="absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden="true">
              <span className="absolute inset-y-0 -left-px w-0.5 bg-white/95 shadow-[0_0_12px_rgba(76,212,255,0.9)]" />
              <span className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-950 shadow-[0_8px_22px_-6px_rgba(3,7,17,0.9)] ring-2 ring-gold-300/70 transition-transform duration-300 group-hover:scale-110 sm:size-10">
                <ChevronsLeftRight className="size-4" strokeWidth={2.5} />
              </span>
            </div>

            {/* Dica inicial */}
            {!interacted && (
              <span className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-ink-950/70 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-sand-100 backdrop-blur-md transition-opacity duration-500 animate-pulse-soft">
                <ChevronsLeftRight className="size-3.5 text-gold-300" aria-hidden="true" />
                Arraste para comparar
              </span>
            )}
          </div>
        </Reveal>

        {/* Listas compactas */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          <Reveal delay={60}>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.22em] text-sand-500">Antes</p>
            <ul className="mt-2.5 space-y-1.5">
              {beforeItems.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[0.84rem] leading-snug text-sand-400">
                  <span className="grid size-4 shrink-0 place-items-center rounded-full border border-sand-50/10 text-sand-500">
                    <X className="size-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={140}>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.22em] text-gold-300">Depois</p>
            <ul className="mt-2.5 space-y-1.5">
              {afterItems.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[0.84rem] font-medium leading-snug text-sand-100">
                  <span className="grid size-4 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300 ring-1 ring-gold-300/30">
                    <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={180} className="mt-10">
          <figure
            aria-label="Imóveis administrados"
            className="mx-auto max-w-3xl overflow-hidden rounded-[1.7rem] border border-gold-300/35 shadow-[0_20px_60px_-36px_rgba(18,181,245,0.65)]"
          >
            <img
              src="/images/resultados/imoveis-administrados.png"
              alt="Imóveis administrados: flats em Porto de Galinhas e casas em Carneiros e Gravatá."
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </figure>
        </Reveal>
      </div>
    </div>
  );
}

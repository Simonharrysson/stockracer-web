import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    src: "/screenshots/01-v2-stockracer-1284x2778.png",
    tag: "Live Portfolios",
    label: "The game where stocks race.",
  },
  {
    src: "/screenshots/02-v2-stockracer-1284x2778.png",
    tag: "Snake Draft",
    label: "Your turn. Pick a winner.",
  },
  {
    src: "/screenshots/03-v2-stockracer-1284x2778.png",
    tag: "Leverage",
    label: "Multiply your wins.",
  },
  {
    src: "/screenshots/04-v2-stockracer-1284x2778.png",
    tag: "AI Analysis",
    label: "Bull or bear. You decide.",
  },
  {
    src: "/screenshots/05-v2-stockracer-1284x2778.png",
    tag: "Swap Picks",
    label: "Mid-game moves. Stay sharp.",
  },
  {
    src: "/screenshots/06-v2-stockracer-1284x2778.png",
    tag: "Race Coins",
    label: "Earn coins. Unlock more.",
  },
];

const N = slides.length;

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export function ScreenshotCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [, setAnimDir] = useState<"next" | "prev">("next");

  const goTo = useCallback((i: number, dir: "next" | "prev" = "next") => {
    setAnimDir(dir);
    setActive(mod(i, N));
  }, []);

  const next = useCallback(() => goTo(active + 1, "next"), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1, "prev"), [active, goTo]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [paused, next]);

  // keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  return (
    <section
      className="relative overflow-hidden py-24"
      style={{ background: "linear-gradient(180deg, #1C0E08 0%, #2D1810 100%)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ambient glow behind active phone */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-700"
        aria-hidden="true"
      >
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
          style={{
            width: 400,
            height: 400,
            background: "radial-gradient(circle, rgba(232,200,109,0.18) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-14 px-6">
        <p className="text-xs font-bold tracking-widest uppercase text-gold mb-3">
          See it in action
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
          Everything you need
          <br />
          <em className="italic text-gold">to compete.</em>
        </h2>
      </div>

      {/* 3D Phone Fan */}
      <div
        className="relative z-10 flex items-center justify-center"
        style={{ height: 560, perspective: "1400px" }}
      >
        {slides.map((slide, i) => {
          const raw = mod(i - active, N);
          // normalize to -N/2 .. N/2
          const diff = raw > N / 2 ? raw - N : raw;

          const isActive = diff === 0;
          const isPrev = diff === -1;
          const isNext = diff === 1;
          const isFarPrev = diff === -2;
          const isFarNext = diff === 2;
          const visible = isActive || isPrev || isNext || isFarPrev || isFarNext;

          let transform = "";
          let zIndex = 0;
          let opacity = 0;
          let filter = "";

          if (isActive) {
            transform = "translateX(0px) translateZ(0px) scale(1) rotateY(0deg)";
            zIndex = 20;
            opacity = 1;
            filter = "drop-shadow(0 30px 60px rgba(0,0,0,0.7)) drop-shadow(0 0 40px rgba(232,200,109,0.25))";
          } else if (isNext) {
            transform = "translateX(210px) translateZ(-120px) scale(0.78) rotateY(-22deg)";
            zIndex = 10;
            opacity = 0.6;
            filter = "drop-shadow(0 20px 40px rgba(0,0,0,0.5)) brightness(0.7)";
          } else if (isPrev) {
            transform = "translateX(-210px) translateZ(-120px) scale(0.78) rotateY(22deg)";
            zIndex = 10;
            opacity = 0.6;
            filter = "drop-shadow(0 20px 40px rgba(0,0,0,0.5)) brightness(0.7)";
          } else if (isFarNext) {
            transform = "translateX(360px) translateZ(-220px) scale(0.58) rotateY(-35deg)";
            zIndex = 5;
            opacity = 0.22;
            filter = "brightness(0.5)";
          } else if (isFarPrev) {
            transform = "translateX(-360px) translateZ(-220px) scale(0.58) rotateY(35deg)";
            zIndex = 5;
            opacity = 0.22;
            filter = "brightness(0.5)";
          }

          return (
            <div
              key={slide.src}
              className="absolute"
              style={{
                transition: "transform 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.55s ease, filter 0.55s ease",
                transform,
                zIndex,
                opacity: visible ? opacity : 0,
                pointerEvents: visible && !isActive ? "auto" : isActive ? "none" : "none",
                cursor: isNext || isFarNext ? "pointer" : isPrev || isFarPrev ? "pointer" : "default",
                transformStyle: "preserve-3d",
              }}
              onClick={() => {
                if (isNext || isFarNext) goTo(i, "next");
                if (isPrev || isFarPrev) goTo(i, "prev");
              }}
            >
              <img
                src={slide.src}
                alt={slide.label}
                width={260}
                style={{ filter, borderRadius: 36, display: "block" }}
                draggable={false}
              />
            </div>
          );
        })}
      </div>

      {/* Tag + caption */}
      <div className="relative z-10 text-center mt-10 mb-8 px-6 min-h-[64px] flex flex-col items-center justify-center gap-2">
        <span
          className="inline-block px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-[11px] font-bold tracking-widest uppercase transition-all duration-300"
          key={slides[active].tag}
          style={{ animation: "fade-up 0.4s ease-out both" }}
        >
          {slides[active].tag}
        </span>
        <p
          className="text-white/50 text-sm"
          key={slides[active].label}
          style={{ animation: "fade-up 0.4s ease-out 0.05s both" }}
        >
          {slides[active].label}
        </p>
      </div>

      {/* Nav: prev arrow · dots · next arrow */}
      <div className="relative z-10 flex items-center justify-center gap-5">
        <button
          onClick={prev}
          aria-label="Previous screenshot"
          className="w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-gold/30 flex items-center justify-center transition-all duration-200 text-white/50 hover:text-gold"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > active ? "next" : "prev")}
              aria-label={`Go to slide ${i + 1}`}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === active ? 24 : 6,
                height: 6,
                background: i === active ? "var(--color-gold)" : "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next screenshot"
          className="w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-gold/30 flex items-center justify-center transition-all duration-200 text-white/50 hover:text-gold"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}

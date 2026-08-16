import { useEffect, useRef } from "react";
import { SmartImage } from "@/components/SmartImage";

type PartnersMarqueeProps = {
  items: { name: string; file: string }[];
  speed?: number;
};

const GROUPS = 3;

export function PartnersMarquee({ items, speed = 50 }: PartnersMarqueeProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRefs = useRef<(HTMLDivElement | null)[]>([]);

  const xRef = useRef(0);
  const velocityRef = useRef(0);
  const groupWidthRef = useRef(0);
  const speedRef = useRef(speed);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const reducedRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const startClientRef = useRef(0);
  const startXRef = useRef(0);
  const samplesRef = useRef<{ t: number; x: number }[]>([]);
  const wheelTimerRef = useRef(0);

  speedRef.current = speed;

  const measure = () => {
    const g = groupRefs.current[0];
    if (g) groupWidthRef.current = g.offsetWidth;
  };

  const wrap = () => {
    const w = groupWidthRef.current;
    if (!w) return;
    while (xRef.current < -w) xRef.current += w;
    while (xRef.current >= 0) xRef.current -= w;
  };

  const apply = () => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${xRef.current}px,0,0)`;
    }
  };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = media.matches;
    const onReducedChange = () => {
      reducedRef.current = media.matches;
    };
    media.addEventListener("change", onReducedChange);

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (!draggingRef.current && groupWidthRef.current) {
        if (velocityRef.current !== 0) {
          xRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.96, dt / 16.7);
          if (Math.abs(velocityRef.current) < 0.02) velocityRef.current = 0;
        } else if (!pausedRef.current && !reducedRef.current) {
          xRef.current -= (speedRef.current * dt) / 1000;
        }
        wrap();
      }
      apply();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const vp = viewportRef.current;
    const onWheel = (e: WheelEvent) => {
      const dx = e.deltaX;
      const dy = e.deltaY;
      if (Math.abs(dx) >= Math.abs(dy) && dx !== 0) {
        e.preventDefault();
        xRef.current -= dx;
        wrap();
        apply();
        pausedRef.current = true;
        window.clearTimeout(wheelTimerRef.current);
        wheelTimerRef.current = window.setTimeout(() => {
          pausedRef.current = false;
        }, 350);
      }
    };
    vp?.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      vp?.removeEventListener("wheel", onWheel);
      media.removeEventListener("change", onReducedChange);
      window.clearTimeout(wheelTimerRef.current);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    draggingRef.current = true;
    pausedRef.current = true;
    pointerIdRef.current = e.pointerId;
    startClientRef.current = e.clientX;
    startXRef.current = xRef.current;
    samplesRef.current = [{ t: performance.now(), x: xRef.current }];
    e.currentTarget.setPointerCapture(e.pointerId);
    if (e.pointerType === "mouse") e.preventDefault();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || e.pointerId !== pointerIdRef.current) return;
    xRef.current = startXRef.current + (e.clientX - startClientRef.current);
    wrap();
    apply();
    const s = samplesRef.current;
    s.push({ t: performance.now(), x: xRef.current });
    if (s.length > 12) s.shift();
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== pointerIdRef.current) return;
    const s = samplesRef.current;
    if (s.length >= 2) {
      const last = s[s.length - 1];
      const first = s[0];
      const span = last.t - first.t;
      if (span > 0) {
        velocityRef.current = Math.max(-1.5, Math.min(1.5, (last.x - first.x) / span));
      }
    }
    draggingRef.current = false;
    pointerIdRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* capture already released */
    }
  };

  return (
    <div
      ref={viewportRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerEnter={() => {
        if (!draggingRef.current) pausedRef.current = true;
      }}
      onPointerLeave={() => {
        pausedRef.current = false;
      }}
      role="group"
      aria-label="شعارات جهات وثقت بأعمالنا"
      dir="ltr"
      className="select-none overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
    >
      <div
        ref={trackRef}
        dir="ltr"
        className="flex w-max will-change-transform"
        style={{ transform: "translate3d(0,0,0)" }}
      >
        {Array.from({ length: GROUPS }).map((_, gi) => (
          <div
            key={gi}
            ref={(el) => {
              groupRefs.current[gi] = el;
            }}
            aria-hidden={gi > 0}
            className="flex items-center"
          >
            {items.map((p) => (
              <div
                key={`${gi}-${p.file}`}
                title={p.name}
                className="mx-6 flex h-28 w-52 shrink-0 items-center justify-center transition-transform duration-150 active:scale-95 sm:h-32 sm:w-64"
              >
                <SmartImage
                  src={`/images/partners/${p.file}`}
                  alt={`شعار ${p.name}`}
                  containerClassName="h-full w-full bg-transparent!"
                  className="object-contain p-3"
                  placeholderLabel={p.name}
                  sizes="256px"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

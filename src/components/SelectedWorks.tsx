import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, projects } from "@/data/portfolio";

type Pt = { x: number; y: number };

const RAW: Pt[] = [
  { x: 0.05, y: 0.6 },
  { x: 0.17, y: 0.36 },
  { x: 0.29, y: 0.58 },
  { x: 0.41, y: 0.3 },
  { x: 0.52, y: 0.52 },
  { x: 0.63, y: 0.26 },
  { x: 0.74, y: 0.5 },
  { x: 0.86, y: 0.34 },
  { x: 0.95, y: 0.56 },
];

const catmull = (p0: Pt, p1: Pt, p2: Pt, p3: Pt): [Pt, Pt] => {
  const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
  const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
  return [c1, c2];
};

const bezierLen = (p0: Pt, c1: Pt, c2: Pt, p1: Pt, steps = 32): number => {
  let len = 0;
  let prev = p0;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x =
      mt * mt * mt * p0.x + 3 * mt * mt * t * c1.x + 3 * mt * t * t * c2.x + t * t * t * p1.x;
    const y =
      mt * mt * mt * p0.y + 3 * mt * mt * t * c1.y + 3 * mt * t * t * c2.y + t * t * t * p1.y;
    len += Math.hypot(x - prev.x, y - prev.y);
    prev = { x, y };
  }
  return len;
};

function buildGeometry(points: Pt[]) {
  const pts = points.map((p) => ({ ...p }));
  const full = [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M ${pts[0].x * 1200} ${pts[0].y * 620}`;
  const segLens: number[] = [];
  const cum = [0];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = full[i];
    const p1 = full[i + 1];
    const p2 = full[i + 2];
    const p3 = full[i + 3];
    const [c1, c2] = catmull(p0, p1, p2, p3);
    const x = (n: number) => n * 1200;
    const y = (n: number) => n * 620;
    d += ` C ${x(c1.x)} ${y(c1.y)}, ${x(c2.x)} ${y(c2.y)}, ${x(p2.x)} ${y(p2.y)}`;
    segLens.push(
      bezierLen(
        { x: x(p1.x), y: y(p1.y) },
        { x: x(c1.x), y: y(c1.y) },
        { x: x(c2.x), y: y(c2.y) },
        { x: x(p2.x), y: y(p2.y) },
      ),
    );
    cum.push(cum[i] + segLens[i]);
  }
  const total = cum[cum.length - 1];
  return { d, pts, progress: cum.map((c) => c / total) };
}

const counter = (i: number) => String(i + 1).padStart(2, "0");

const labelOf = (cat: string) => categories.find((c) => c.id === cat)?.label ?? cat;

const HOVER_GRACE = 320;

export function SelectedWorks() {
  const geom = useMemo(() => buildGeometry(RAW), []);

  const [active, setActive] = useState(0);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);
  const [lastIdx, setLastIdx] = useState<number | null>(null);
  const [reduced, setReduced] = useState(false);

  const mapRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const openRef = useRef<number | null>(null);
  const pinnedRef = useRef<number | null>(null);
  const reducedRef = useRef(false);
  const progressRef = useRef(0);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = mq.matches;
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => {
      reducedRef.current = e.matches;
      setReduced(e.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    openRef.current = openIdx;
    pinnedRef.current = pinnedIdx;
  }, [openIdx, pinnedIdx]);

  useEffect(() => {
    if (openIdx == null) return;
    const raf = requestAnimationFrame(() => {
      const map = mapRef.current;
      const pop = popupRef.current;
      if (!map || !pop) return;
      const mr = map.getBoundingClientRect();
      const pt = geom.pts[openIdx];
      const px = pt.x * mr.width;
      const py = pt.y * mr.height;
      const popW = pop.offsetWidth || 290;
      const popH = pop.offsetHeight || 190;
      let top = py - popH - 14;
      if (top < 10) top = py + 26;
      if (top + popH > mr.height - 8) top = Math.max(10, mr.height - popH - 8);
      let left = px - popW / 2;
      if (px + popW / 2 + 14 > mr.width && px - popW - 14 >= 10) left = px - popW - 14;
      else if (px - popW / 2 - 14 < 10 && px + popW + 14 <= mr.width) left = px + 14;
      left = Math.max(10, Math.min(mr.width - popW - 10, left));
      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
    });
    return () => cancelAnimationFrame(raf);
  }, [openIdx, geom]);

  useEffect(() => {
    if (openIdx == null) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (
        t instanceof Element &&
        (t.closest("[data-journey-node]") || t.closest("[data-journey-popover]"))
      )
        return;
      setPinnedIdx(null);
      setOpenIdx(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinnedIdx(null);
        setOpenIdx(null);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openIdx]);

  useEffect(() => {
    if (openIdx != null) setLastIdx(openIdx);
  }, [openIdx]);

  const animateRouteTo = (i: number) => {
    const el = activePathRef.current;
    if (!el) return;
    const target = geom.progress[i];
    const current = progressRef.current;
    if (reducedRef.current || Math.abs(target - current) < 1e-4) {
      el.style.transition = "none";
      el.style.strokeDashoffset = `${1 - target}`;
      progressRef.current = target;
      return;
    }
    const dur = 400 + Math.abs(target - current) * 1400;
    el.style.transition = "none";
    el.style.strokeDashoffset = `${1 - current}`;
    void el.getBoundingClientRect();
    el.style.transition = `stroke-dashoffset ${dur}ms cubic-bezier(0.65, 0, 0.35, 1)`;
    el.style.strokeDashoffset = `${1 - target}`;
    progressRef.current = target;
  };

  const handleNodeClick = (i: number) => {
    if (active === i && pinnedRef.current === i) {
      setPinnedIdx(null);
      setOpenIdx(null);
      return;
    }
    setActive(i);
    animateRouteTo(i);
    setPinnedIdx(i);
    setOpenIdx(i);
  };

  const hoverOpen = (i: number) => {
    if (closeTimer.current != null) window.clearTimeout(closeTimer.current);
    setOpenIdx(i);
  };

  const hoverClose = (i: number) => {
    if (pinnedRef.current === i) return;
    if (closeTimer.current != null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setOpenIdx((cur) => (cur === i ? null : cur));
    }, HOVER_GRACE);
  };

  const p = projects[lastIdx ?? active];

  return (
    <div className="relative mt-16 lg:mt-24">
      <div
        ref={mapRef}
        className="relative mx-auto w-full max-w-[1200px] aspect-[1200/760] sm:aspect-[1200/660] lg:aspect-[1200/580]"
      >
        <svg
          viewBox="0 0 1200 620"
          preserveAspectRatio="none"
          aria-hidden
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id="sw-active-route"
              gradientUnits="userSpaceOnUse"
              x1={60}
              y1={372}
              x2={1140}
              y2={336}
            >
              <stop offset="0%" stopColor="#6633FF" />
              <stop offset="30%" stopColor="#8B5CFF" />
              <stop offset="55%" stopColor="#000000" />
              <stop offset="78%" stopColor="#B5DC38" />
              <stop offset="100%" stopColor="#5CFF62" />
            </linearGradient>
          </defs>

          <g
            fill="none"
            stroke="#141414"
            strokeOpacity="0.18"
            strokeLinecap="round"
            className="stroke-[8] sm:stroke-[5] lg:stroke-[4]"
            strokeDasharray="6 9"
          >
            <path d="M 348 360 C 344 326 372 298 410 288" />
            <path d="M 888 310 C 892 348 868 372 836 382" />
          </g>
          <circle cx={410} cy={288} r={4} fill="#141414" fillOpacity={0.25} />
          <circle cx={836} cy={382} r={4} fill="#141414" fillOpacity={0.25} />

          <path
            d={geom.d}
            fill="none"
            stroke="#141414"
            strokeOpacity="0.16"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-[8] sm:stroke-[5] lg:stroke-[4]"
          />

          <path
            ref={activePathRef}
            d={geom.d}
            fill="none"
            stroke="url(#sw-active-route)"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1 1"
            style={{ strokeDashoffset: 1 }}
            className="stroke-[8] sm:stroke-[5] lg:stroke-[4]"
          />
        </svg>

        {projects.map((pr, i) => {
          const pt = geom.pts[i];
          const isActive = active === i;
          const isOpen = openIdx === i;
          return (
            <button
              key={pr.id}
              type="button"
              data-journey-node
              onClick={() => handleNodeClick(i)}
              onPointerEnter={() => hoverOpen(i)}
              onPointerLeave={() => hoverClose(i)}
              onFocus={() => setOpenIdx(i)}
              onBlur={() => {
                if (pinnedRef.current !== i) setOpenIdx((cur) => (cur === i ? null : cur));
              }}
              aria-label={`${counter(i)}. ${pr.title} — ${labelOf(pr.category)}`}
              aria-expanded={isOpen}
              aria-current={isActive ? "true" : undefined}
              className={`group absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#6633FF]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                isActive ? "z-20" : ""
              }`}
              style={{ left: `${pt.x * 100}%`, top: `${pt.y * 100}%` }}
            >
              <span
                aria-hidden
                className={`relative flex h-6 w-6 items-center justify-center rounded-full border-[1.5px] transition-colors duration-200 ${
                  isActive
                    ? "border-[#6633FF] ring-[5px] ring-[#6633FF]/15 shadow-[0_0_16px_rgba(102,51,255,0.35)]"
                    : "border-[#141414]/70 bg-white group-hover:border-[#6633FF] group-hover:shadow-[0_0_12px_rgba(102,51,255,0.25)]"
                }`}
              >
                <span
                  className={`absolute inset-0 m-auto h-[10px] w-[10px] rounded-full transition-colors duration-200 ${
                    isActive ? "bg-[#6633FF]" : "bg-[#141414]/10 group-hover:bg-[#6633FF]/20"
                  }`}
                />
                <span
                  className={`absolute inset-0 m-auto h-[3px] w-[3px] rounded-full transition-colors duration-200 ${
                    isActive ? "bg-[#B5DC38]" : "bg-[#141414]"
                  }`}
                />
              </span>
              <span
                aria-hidden
                dir="ltr"
                className={`absolute -top-6 text-[9px] font-medium tracking-[0.18em] transition-colors duration-200 ${
                  isActive ? "text-[#6633FF]" : "text-[#141414]/45 group-hover:text-[#141414]/70"
                }`}
              >
                {counter(i)}
              </span>
              <span
                className={`absolute top-full mt-1.5 hidden text-[10px] tabular-nums transition-colors duration-200 sm:block ${
                  isActive ? "text-[#141414]" : "text-[#141414]/50"
                }`}
              >
                {pr.year}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {openIdx != null && (
          <motion.div
            ref={popupRef}
            data-journey-popover
            onPointerEnter={() => {
              if (closeTimer.current != null) window.clearTimeout(closeTimer.current);
            }}
            onPointerLeave={() => {
              if (openRef.current != null) hoverClose(openRef.current);
            }}
            role="dialog"
            aria-modal="false"
            aria-label={lastIdx != null ? `تفاصيل المشروع: ${projects[lastIdx].title}` : undefined}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute z-30 w-[290px] rounded-2xl border border-[#141414]/10 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(20,20,20,0.3)]"
          >
            <span
              aria-hidden
              className="block h-1 w-8 rounded-full bg-gradient-to-r from-[#6633FF] via-[#000000] to-[#B5DC38]"
            />
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#141414]/50">
                {labelOf(p.category)}
              </span>
              <span className="text-[10px] tabular-nums text-[#141414]/40" dir="ltr">
                {p.year}
              </span>
            </div>
            <h4 className="text-display mt-2 text-lg leading-snug">{p.title}</h4>
            <p className="mt-1 text-xs text-[#141414]/60">
              {p.client} · {p.industry}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-[#141414]/5 px-2.5 py-1 text-[10px] text-[#141414]/60"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

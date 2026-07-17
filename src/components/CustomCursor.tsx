import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);
    let rx = 0, ry = 0, dx = 0, dy = 0;
    const move = (e: MouseEvent) => {
      dx = e.clientX; dy = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${dx - 4}px, ${dy - 4}px, 0)`;
    };
    const raf = () => {
      rx += (dx - rx) * 0.18;
      ry += (dy - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx - 20}px, ${ry - 20}px, 0)`;
      requestAnimationFrame(raf);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHover(!!t.closest("a, button, [data-cursor-hover]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    const id = requestAnimationFrame(raf);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      cancelAnimationFrame(id);
    };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed top-0 left-0 z-[200] w-2 h-2 rounded-full bg-foreground mix-blend-difference" />
      <div
        ref={ring}
        className="pointer-events-none fixed top-0 left-0 z-[200] w-10 h-10 rounded-full border border-foreground/60 mix-blend-difference transition-[width,height,margin] duration-300"
        style={{
          transform: "translate3d(-100px,-100px,0)",
          width: hover ? 60 : 40,
          height: hover ? 60 : 40,
          marginLeft: hover ? -10 : 0,
          marginTop: hover ? -10 : 0,
        }}
      />
    </>
  );
}

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost";

export function MagneticButton({
  children, href, onClick, variant = "primary", className,
}: { children: ReactNode; href?: string; onClick?: () => void; variant?: Variant; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  const tx = useTransform(sx, (v) => v);
  const ty = useTransform(sy, (v) => v);

  const onMove = (e: MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.35);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const leave = () => { x.set(0); y.set(0); };

  const base = "relative inline-flex items-center justify-center rounded-full font-medium overflow-hidden transition-shadow";
  const styles = variant === "primary"
    ? "bg-foreground text-background px-7 py-3.5 shadow-[0_8px_30px_-8px_oklch(0.14_0.01_260/0.35)] hover:shadow-[0_16px_40px_-10px_oklch(0.14_0.01_260/0.4)]"
    : "glass text-foreground px-7 py-3.5 hover:bg-white/70";

  const Content = (
    <motion.span style={{ x: tx, y: ty }} className="inline-flex items-center gap-2 relative z-10">
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <motion.a
        ref={ref as never}
        href={href}
        onMouseMove={onMove}
        onMouseLeave={leave}
        style={{ x: tx, y: ty }}
        className={cn(base, styles, className)}
      >
        {Content}
      </motion.a>
    );
  }
  return (
    <motion.button
      ref={ref as never}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={leave}
      style={{ x: tx, y: ty }}
      className={cn(base, styles, className)}
    >
      {Content}
    </motion.button>
  );
}

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  speed?: number;
  direction?: "rtl" | "ltr";
  "aria-label"?: string;
};

export function Marquee({
  children,
  className,
  speed = 40,
  direction = "rtl",
  ...rest
}: MarqueeProps) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className="marquee-track"
        style={{ "--marquee-duration": `${speed}s` } as CSSProperties}
        data-direction={direction}
        {...rest}
      >
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

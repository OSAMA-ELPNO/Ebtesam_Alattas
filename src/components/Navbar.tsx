import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const items = [
  { href: "#hero", label: "الرئيسية" },
  { href: "#about", label: "نبذة" },
  { href: "#services", label: "الخدمات" },
  { href: "#work", label: "الأعمال" },
  { href: "#partners", label: "شركاء النجاح" },
  { href: "#faq", label: "الأسئلة" },
  { href: "#contact", label: "تواصل" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200);
  });

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: hidden ? -120 : 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.7, 0, 0.3, 1] }}
        className="fixed top-4 inset-x-4 z-50 flex justify-center"
      >
        <nav className="glass rounded-full px-3 py-2 flex items-center gap-1 shadow-lg">
          <a href="#hero" aria-label="الرئيسية" className="px-2 py-1 flex items-center gap-2 group">
            <span className="relative flex h-11 items-center overflow-hidden rounded-2xl bg-white/45 px-3 backdrop-blur-md shadow-[0_10px_28px_-14px_oklch(0.14_0.01_260/0.35)] transition-all duration-300 group-hover:bg-white/60">
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#B5DC38]/25 via-transparent to-[#6331FD]/15" />
              <img
                src="/images/logo/Logo1.svg"
                alt="ابتسام"
                className="relative h-8 w-auto object-contain sm:h-9"
              />
            </span>
          </a>
          <div className="hidden lg:flex items-center gap-0.5 mx-2">
            {items.map((i) => (
              <a
                key={i.href}
                href={i.href}
                className="link-underline text-sm px-3 py-1.5 text-foreground/75 hover:text-foreground transition-colors"
              >
                {i.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center rounded-full bg-foreground text-background text-sm font-medium px-4 py-2 hover:bg-foreground/90 transition"
          >
            ابدأ مشروعك
          </a>
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 rounded-full hover:bg-foreground/5"
            aria-label="القائمة"
          >
            <Menu size={20} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-background aurora-bg flex flex-col p-6"
          >
            <div className="flex justify-between items-center">
              <span className="relative flex h-11 items-center overflow-hidden rounded-2xl bg-white/45 px-3 backdrop-blur-md shadow-[0_10px_28px_-14px_oklch(0.14_0.01_260/0.35)]">
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#B5DC38]/25 via-transparent to-[#6331FD]/15" />
                <img
                  src="/images/logo/Logo1.svg"
                  alt="ابتسام"
                  className="relative h-8 w-auto object-contain sm:h-9"
                />
              </span>
              <button
                onClick={() => setOpen(false)}
                className="p-2 rounded-full glass"
                aria-label="إغلاق"
              >
                <X size={22} />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center gap-4">
              {items.map((i, k) => (
                <motion.a
                  key={i.href}
                  href={i.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + k * 0.06 }}
                  className="text-display text-5xl sm:text-6xl"
                >
                  {i.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

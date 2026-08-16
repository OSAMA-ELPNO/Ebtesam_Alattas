import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";

export type DetailItem = {
  title: string;
  dir: "banners" | "packages";
  file: string;
  tag?: string;
  meta?: string;
  description?: string;
  aspect?: string;
};

type DetailModalProps = {
  item: DetailItem | null;
  onClose: () => void;
};

export function DetailModal({ item, onClose }: DetailModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastActive = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;
    lastActive.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastActive.current?.focus?.();
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8"
        >
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            type="button"
            aria-label="إغلاق النافذة"
            className="absolute inset-0 cursor-default bg-ink/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.35, ease: [0.7, 0, 0.3, 1] }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl glass"
          >
            <SmartImage
              src={`/images/${item.dir}/${item.file}`}
              alt={item.title}
              containerClassName={`${item.aspect ?? "aspect-[16/9]"} max-h-[80vh] bg-transparent!`}
              className="object-contain"
              placeholderLabel={item.title}
              loading="eager"
            />
            <div className="flex items-end justify-between gap-4 px-5 pb-5 pt-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {item.tag && (
                    <span className="rounded-full bg-foreground/5 px-3 py-1 text-xs text-foreground/70">
                      {item.tag}
                    </span>
                  )}
                  {item.meta && (
                    <span className="rounded-full bg-foreground/5 px-3 py-1 text-xs text-foreground/80">
                      {item.meta}
                    </span>
                  )}
                </div>
                <h3 id="detail-modal-title" className="mt-3 text-display text-2xl">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    {item.description}
                  </p>
                )}
              </div>
              <button
                ref={closeRef}
                onClick={onClose}
                type="button"
                aria-label="إغلاق التفاصيل"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition hover:bg-foreground hover:text-background"
              >
                <X size={18} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

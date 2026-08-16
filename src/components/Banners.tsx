import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { banners } from "@/data/portfolio";
import { SectionKicker } from "@/components/SectionKicker";
import { SmartImage } from "@/components/SmartImage";
import { DetailModal, type DetailItem } from "@/components/DetailModal";

const BANNER_ASPECT = "aspect-[1280/548]";

export function Banners() {
  const [active, setActive] = useState<DetailItem | null>(null);

  return (
    <section id="banners" className="relative py-32 lg:py-48">
      <div className="container mx-auto px-6 lg:px-10">
        <SectionKicker eyebrow="الإعلانات" title="بنرات" title2="إعلانات تجارية" />
        <p className="mt-6 max-w-xl text-foreground/70">
          مجموعة من الإعلانات التجارية والبنرات التسويقية المصممة لعلامات متنوعة.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {banners.map((b, i) => (
            <motion.button
              key={b.id}
              type="button"
              onClick={() => setActive({ ...b, dir: "banners", aspect: BANNER_ASPECT })}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-3xl bg-transparent! text-right"
            >
              <SmartImage
                src={`/images/banners/${b.file}`}
                alt={b.title}
                containerClassName={`${BANNER_ASPECT} bg-transparent!`}
                className="object-contain"
                placeholderLabel={b.title}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-foreground/10" />
              <div className="relative flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">
                    {b.tag}
                  </span>
                  <h3 className="mt-0.5 truncate text-display text-lg">{b.title}</h3>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-foreground/60 transition group-hover:bg-foreground group-hover:text-background">
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <DetailModal item={active} onClose={() => setActive(null)} />
    </section>
  );
}

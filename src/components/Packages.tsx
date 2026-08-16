import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { packages as packageItems } from "@/data/portfolio";
import { SectionKicker } from "@/components/SectionKicker";
import { SmartImage } from "@/components/SmartImage";
import { DetailModal, type DetailItem } from "@/components/DetailModal";

export function Packages() {
  const [active, setActive] = useState<DetailItem | null>(null);

  return (
    <section id="packages" className="relative py-32 lg:py-48 bg-[--cream]">
      <div className="container mx-auto px-6 lg:px-10">
        <SectionKicker eyebrow="التغليف" title="تصاميم" title2="التغليف والعبوات" />
        <p className="mt-6 max-w-xl text-foreground/70">
          مجموعة من تصاميم التغليف والعبوات المصممة بعناية لعلامات متنوعة.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {packageItems.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              onClick={() =>
                setActive({ ...p, dir: "packages", meta: p.brand, aspect: "aspect-square" })
              }
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-3xl glass text-right transition-shadow hover:shadow-[0_20px_50px_-20px_oklch(0.14_0.01_260/0.3)]"
            >
              <div className="relative overflow-hidden">
                <SmartImage
                  src={`/images/packages/${p.file}`}
                  alt={`${p.title} — ${p.brand}`}
                  containerClassName="aspect-square bg-transparent!"
                  className="object-contain"
                  placeholderLabel={p.title}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                />
                <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-background/70 px-3 py-1 text-[10px] font-medium text-foreground/80 backdrop-blur">
                  {p.brand}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 p-4">
                <h3 className="text-display text-sm sm:text-base">{p.title}</h3>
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

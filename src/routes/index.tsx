import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp, ArrowUpRight, Instagram, Mail, MessageCircle, Phone, Sparkles,
  Palette, Film, Camera, Layout, Globe, MapPin, Clock, CheckCircle2, Plus, Minus,
} from "lucide-react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";
import { MagneticButton } from "@/components/MagneticButton";
import { CountUp } from "@/components/CountUp";
import { categories, projects, partners, tools, type Category } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "ابتسام العطاس | مصممة جرافيك وهويات بصرية" },
      { name: "description", content: "مصممة جرافيك متخصصة في تصميم الهويات البصرية، الإعلانات التجارية، صناعة المحتوى، المونتاج، وإدارة الحسابات الرقمية." },
      { name: "keywords", content: "مصممة جرافيك, هوية بصرية, تصميم شعارات, مونتاج فيديو, UGC, مكة, السعودية" },
      { property: "og:title", content: "ابتسام العطاس | مصممة جرافيك وهويات بصرية" },
      { property: "og:description", content: "مصممة جرافيك متخصصة في تصميم الهويات البصرية، الإعلانات التجارية، صناعة المحتوى، المونتاج، وإدارة الحسابات الرقمية." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ابتسام العطاس | مصممة جرافيك وهويات بصرية" },
      { name: "twitter:description", content: "مصممة جرافيك متخصصة في تصميم الهويات البصرية، الإعلانات التجارية، صناعة المحتوى، المونتاج، وإدارة الحسابات الرقمية." },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Ebtesam Alawai Al-Attas",
        alternateName: "ابتسام العطاس",
        jobTitle: "Creative Graphic Designer & Visual Identity Designer",
        address: { "@type": "PostalAddress", addressLocality: "Makkah", addressCountry: "SA" },
        email: "ebtismi@gmail.com",
        telephone: "+9660576337064",
        sameAs: [
          "https://www.instagram.com/camebtesam",
          "https://www.threads.com/@camebtesam",
        ],
      }),
    }],
  }),
});

function HomePage() {
  return (
    <div dir="rtl" lang="ar" className="min-h-screen bg-background text-foreground">
      <LoadingScreen />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Services />
        <Portfolio />
        <Industries />
        <DynamicWebsite />
        <Partners />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

/* ============== HERO ============== */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="hero" className="relative min-h-screen pt-32 pb-16 overflow-hidden aurora-bg grain">
      <div className="grain-overlay" />
      {/* floating blobs */}
      <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[--electric] opacity-30 blur-3xl aurora-drift" />
      <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-[--burnt] opacity-20 blur-3xl aurora-drift" style={{ animationDelay: "-8s" }} />

      <motion.div style={{ y, opacity }} className="relative container mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.1, duration: 0.6 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute h-full w-full rounded-full bg-[--electric] opacity-75" />
                <span className="relative rounded-full h-2 w-2 bg-[--electric]" />
              </span>
              متاحة لاستقبال مشاريع جديدة · 2026
            </motion.div>

            <h1 className="text-display text-[clamp(2.75rem,7.5vw,7rem)]">
              {["مصممة هويات بصرية", "ومبدعة محتوى", "تصنع حضورًا يترك أثرًا."].map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
                  transition={{ delay: 2.1 + i * 0.15, duration: 0.9, ease: [0.7, 0, 0.3, 1] }}
                  className="block"
                >
                  {i === 2 ? (
                    <span>
                      تصنع{" "}
                      <span className="relative inline-block italic font-normal">
                        حضورًا
                        <svg className="absolute -bottom-2 right-0 w-full" viewBox="0 0 200 12" fill="none">
                          <path d="M2 8 Q 100 -2 198 8" stroke="var(--electric)" strokeWidth="4" strokeLinecap="round" />
                        </svg>
                      </span>{" "}
                      يترك أثرًا.
                    </span>
                  ) : line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.7, duration: 0.6 }}
              className="mt-8 max-w-xl text-lg text-foreground/70 leading-relaxed"
            >
              ساعدت أكثر من ١٠٠ علامة تجارية على بناء حضور بصري احترافي من خلال التصميم والمحتوى والهوية البصرية.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.9, duration: 0.6 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <MagneticButton href="#contact">
                ابدأ مشروعك <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton href="#work" variant="ghost">
                استعرض أعمالي
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.3, duration: 1 }}
            className="lg:col-span-5 order-1 lg:order-2 relative"
          >
            <div className="relative float-slow">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-[--electric] via-[--emerald-glow] to-[--burnt] opacity-40 blur-2xl" />
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden glass p-2">
                <img
                  src="/images/profile/profile-main.jpg"
                  alt="ابتسام العطاس - مصممة جرافيك"
                  className="w-full h-full object-cover rounded-[1.6rem]"
                  loading="eager"
                />
              </div>
              {/* floating tags */}
              <div className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 shadow-xl">
                <div className="text-2xl text-display leading-none">4<span className="text-[--electric]">+</span></div>
                <div className="text-[10px] text-foreground/60 uppercase tracking-wider mt-1">سنوات خبرة</div>
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <MapPin size={14} />
                  <div>
                    <div className="text-sm font-bold">مكة المكرمة</div>
                    <div className="text-[10px] text-foreground/60">السعودية</div>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 -right-8 glass rounded-full p-3 shadow-lg">
                <Sparkles size={20} className="text-[--burnt]" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Adobe tools ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.1, duration: 0.8 }}
          className="mt-20 flex items-center gap-8 flex-wrap text-foreground/50 text-sm"
        >
          <span className="text-xs uppercase tracking-[0.3em]">Toolbox</span>
          <div className="h-px flex-1 bg-foreground/10 min-w-16" />
          {tools.map((t) => (
            <span key={t} className="link-underline">{t}</span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.3, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/50 text-xs"
      >
        <div className="w-6 h-10 rounded-full border border-foreground/30 flex justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1 rounded-full bg-foreground/60"
          />
        </div>
        <span>اسحب للأسفل</span>
      </motion.div>
    </section>
  );
}

/* ============== ABOUT ============== */
function About() {
  return (
    <section id="about" className="relative py-32 lg:py-48 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-10">
        <SectionKicker eyebrow="عن ابتسام" title="أُحوّل الأفكار" title2="إلى تجارب بصرية" />

        <div className="grid lg:grid-cols-12 gap-12 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="glass rounded-3xl p-8 lg:sticky lg:top-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl overflow-hidden">
                  <img src="/images/profile/profile-main.jpg" alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-display text-xl">ابتسام العطاس</div>
                  <div className="text-xs text-foreground/60 mt-1">Ebtesam Alawai Al-Attas</div>
                </div>
              </div>
              <dl className="space-y-4 text-sm">
                <ProfileRow k="الموقع" v="مكة المكرمة، المملكة العربية السعودية" />
                <ProfileRow k="سنوات الخبرة" v="4+ سنوات" />
                <ProfileRow k="المشاريع" v="100+ مشروع" />
                <ProfileRow k="العربية" v="لغة أم" />
                <ProfileRow k="English" v="C2 · Advanced" />
              </dl>
              <div className="mt-6 pt-6 border-t border-foreground/10 flex items-center gap-2 text-xs text-foreground/60">
                <Clock size={14} /> متوسط الرد خلال ٢٤ ساعة
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl lg:text-3xl leading-[1.6] text-foreground/85"
            >
              مصممة جرافيك ومونتجة ومبدعة محتوى <em className="text-[--burnt] not-italic">(UGC)</em> بشغف فني وخبرة ميدانية تتجاوز أربع سنوات. أعمل على دمج الإبداع البصري مع الأهداف التسويقية لبناء هويات وتجارب بصرية تساعد العلامات التجارية على الظهور بشكل احترافي ومميز.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid sm:grid-cols-2 gap-4 pt-6"
            >
              {[
                { t: "التصميم والإبداع", items: ["هوية بصرية", "شعارات", "دليل هوية", "تايبوغرافي"] },
                { t: "التسويق والتواصل", items: ["تسويق رقمي", "إدارة حسابات", "استراتيجية محتوى"] },
                { t: "الفيديو والحركة", items: ["مونتاج", "موشن جرافيك", "ريلز"] },
                { t: "التصوير والمحتوى", items: ["فوتوغرافي", "محتوى UGC", "ريفيوهات"] },
              ].map((g) => (
                <div key={g.t} className="glass rounded-2xl p-5">
                  <div className="text-sm font-bold mb-3">{g.t}</div>
                  <ul className="flex flex-wrap gap-1.5">
                    {g.items.map((i) => (
                      <li key={i} className="text-xs bg-foreground/5 rounded-full px-2.5 py-1">{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-foreground/5 pb-3">
      <dt className="text-foreground/50 text-xs uppercase tracking-wider">{k}</dt>
      <dd className="font-medium text-left">{v}</dd>
    </div>
  );
}

/* ============== STATS ============== */
function Stats() {
  const items = [
    { n: 100, suf: "+", l: "مشروع منجز" },
    { n: 4, suf: "+", l: "سنوات خبرة" },
    { n: 100, suf: "%", l: "رضا العملاء" },
    { n: 24, suf: "h", l: "متوسط الرد" },
  ];
  return (
    <section className="relative py-20 border-y border-foreground/10 bg-[--cream]">
      <div className="container mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center lg:text-right"
          >
            <div className="text-display text-6xl lg:text-7xl">
              <CountUp to={it.n} suffix={it.suf} />
            </div>
            <div className="text-xs uppercase tracking-[0.25em] text-foreground/60 mt-2">{it.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ============== SERVICES ============== */
const services = [
  { icon: Palette, num: "01", title: "تصميم الهوية البصرية", desc: "أساعد العلامات التجارية على بناء هوية واضحة ومميزة تعكس قيمتها وتزيد ثقة العملاء.", tags: ["Logo", "Brand Strategy", "Guidelines", "Typography"] },
  { icon: Film, num: "02", title: "صناعة الفيديو والمحتوى المرئي", desc: "إنتاج محتوى فيديو إبداعي يجمع بين المونتاج والمؤثرات البصرية لصناعة تجربة جذابة.", tags: ["Premiere Pro", "After Effects", "Reels", "Commercials"] },
  { icon: Camera, num: "03", title: "تصوير وصناعة محتوى UGC", desc: "إنشاء محتوى واقعي وتفاعلي يساعد المنتجات على الوصول للجمهور بطريقة طبيعية.", tags: ["Photography", "Short Videos", "Concepts"] },
  { icon: Layout, num: "04", title: "إدارة الحسابات الرقمية", desc: "إدارة الحسابات التجارية وبناء حضور رقمي متناسق مع أهداف العلامة التجارية.", tags: ["Content Planning", "Publishing", "Analytics"] },
];

function Services() {
  return (
    <section id="services" className="relative py-32 lg:py-48">
      <div className="container mx-auto px-6 lg:px-10">
        <SectionKicker eyebrow="الخدمات" title="ما الذي" title2="أقدّمه لك؟" />

        <div className="mt-20 space-y-4">
          {services.map((s, i) => (
            <ServiceRow key={s.num} s={s} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceRow({ s, idx }: { s: typeof services[number]; idx: number }) {
  const [open, setOpen] = useState(idx === 0);
  const Icon = s.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="group border-b border-foreground/10 last:border-0"
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-6 py-8 text-right"
      >
        <span className="text-foreground/30 text-sm font-mono w-10">{s.num}</span>
        <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          <Icon size={20} />
        </div>
        <h3 className="text-display text-2xl lg:text-4xl flex-1">{s.title}</h3>
        <span className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-10 pr-20 lg:pr-24 grid lg:grid-cols-3 gap-8">
              <p className="lg:col-span-2 text-lg text-foreground/70 leading-relaxed">{s.desc}</p>
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="text-xs glass rounded-full px-3 py-1.5">{t}</span>
                  ))}
                </div>
                <a href="#contact" className="inline-flex items-center gap-1 text-sm font-medium mt-2 link-underline w-fit">
                  اطلب الخدمة <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ============== PORTFOLIO ============== */
function Portfolio() {
  const [cat, setCat] = useState<Category>("all");
  const filtered = useMemo(
    () => cat === "all" ? projects : projects.filter((p) => p.category === cat),
    [cat]
  );
  return (
    <section id="work" className="relative py-32 lg:py-48 bg-[--cream]">
      <div className="container mx-auto px-6 lg:px-10">
        <SectionKicker eyebrow="الأعمال المختارة" title="مشاريع" title2="تحكي قصصًا." />
        <p className="mt-6 max-w-xl text-foreground/70">مجموعة من المشاريع التي تجمع بين الإبداع البصري والاستراتيجية والهدف التسويقي.</p>

        <div className="mt-12 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`relative text-sm px-4 py-2 rounded-full transition ${
                cat === c.id ? "text-background" : "text-foreground/70 hover:text-foreground glass"
              }`}
            >
              {cat === c.id && (
                <motion.span
                  layoutId="cat-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 bg-foreground rounded-full"
                />
              )}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-6 auto-rows-[220px] gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-3xl cursor-pointer ${
                  p.size === "lg" ? "md:col-span-4 md:row-span-2" :
                  p.size === "md" ? "md:col-span-3" : "md:col-span-2"
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient}`} />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><filter id=%22n%22><feTurbulence baseFrequency=%220.85%22/></filter><rect width=%22100%22 height=%22100%22 filter=%22url(%23n)%22 opacity=%220.15%22/></svg>')] mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="relative h-full p-6 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.25em] opacity-80">{p.industry}</span>
                    <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center group-hover:bg-white group-hover:text-black transition">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                  <div>
                    <div className="text-xs opacity-80 mb-2">{p.client} · {p.year}</div>
                    <h3 className="text-display text-2xl lg:text-3xl leading-tight">{p.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.tools.map((t) => (
                        <span key={t} className="text-[10px] bg-white/15 backdrop-blur rounded-full px-2 py-0.5">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-12 text-center text-foreground/60 py-20">
            سيتم إضافة المزيد من المشاريع قريباً
          </div>
        )}

        {/* tools marquee */}
        <div className="mt-24 -mx-6 lg:-mx-10 overflow-hidden py-6 border-y border-foreground/10">
          <div className="flex marquee-track whitespace-nowrap gap-16 w-max">
            {[...tools, ...tools, ...tools].map((t, i) => (
              <span key={i} className="text-display text-4xl lg:text-6xl text-foreground/70 flex items-center gap-16">
                {t}
                <span className="w-2 h-2 rounded-full bg-[--electric]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== INDUSTRIES ============== */
function Industries() {
  const inds = ["Technology", "Beauty", "Education", "Healthcare", "Retail", "Food", "Lifestyle", "Nonprofit"];
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="flex flex-wrap items-baseline gap-6 justify-between mb-10">
          <h2 className="text-display text-3xl lg:text-5xl">الصناعات التي أخدمها</h2>
          <span className="text-foreground/50 text-sm">من الفكرة إلى الحضور الكامل</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {inds.map((i, k) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: k * 0.04 }}
              className="glass rounded-full px-5 py-2.5 text-sm hover:bg-foreground hover:text-background transition cursor-default"
            >
              {i}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== DYNAMIC WEBSITE ============== */
function DynamicWebsite() {
  const problems = [
    "هل ترسل أعمالك كل مرة بشكل مختلف؟",
    "هل العميل لا يعرف خدماتك؟",
    "هل تحتاج مبرمجًا لكل تعديل؟",
    "هل لا يوجد مكان يجمع أعمالك؟",
  ];
  const features = [
    "عرض نبذة عنك", "عرض الخدمات", "عرض الأعمال",
    "جمع وسائل التواصل", "تعديل المحتوى بسهولة", "لوحة تحكم خاصة",
  ];
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 aurora-bg opacity-60" />
      <div className="relative container mx-auto px-6 lg:px-10">
        <div className="max-w-4xl">
          <span className="text-xs uppercase tracking-[0.3em] text-[--burnt]">خدمة خاصة · 05</span>
          <h2 className="text-display text-4xl lg:text-7xl mt-4">
            هل تحتاج <em className="not-italic text-[--burnt]">حضورًا رقميًا</em> احترافيًا؟
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mt-16">
          <div className="space-y-3">
            {problems.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3 glass rounded-2xl p-4"
              >
                <span className="text-[--burnt] font-mono text-sm mt-1">0{i + 1}</span>
                <span className="text-foreground/85">{p}</span>
              </motion.div>
            ))}
          </div>
          <div className="glass rounded-3xl p-8">
            <div className="text-xs uppercase tracking-[0.3em] text-[--electric] mb-3">الحل</div>
            <h3 className="text-display text-3xl lg:text-4xl">موقع إلكتروني ديناميكي خاص بك</h3>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 size={16} className="text-[--electric]" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <MagneticButton href="#contact">
                <Globe size={16} /> اطلب موقعك الآن
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== PARTNERS ============== */
function Partners() {
  const strip = [...partners, ...partners];
  return (
    <section id="partners" className="py-32 bg-[--cream] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-10 mb-16">
        <SectionKicker eyebrow="شركاء النجاح" title="جهات وثقت" title2="بأعمالنا." />
        <p className="mt-6 max-w-xl text-foreground/70">
          نفخر بالعمل مع جهات وعلامات تجارية ساهمنا معها في بناء تجارب بصرية احترافية.
        </p>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[--cream] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[--cream] to-transparent z-10 pointer-events-none" />
        <div className="flex marquee-track w-max gap-6">
          {strip.map((p, i) => (
            <div
              key={i}
              className="glass rounded-2xl w-56 h-32 flex items-center justify-center px-6 shrink-0 hover:scale-105 transition-transform"
              title={p.name}
            >
              <img
                src={`/images/partners/${p.file}`}
                alt={p.name}
                className="max-h-16 max-w-full object-contain opacity-80 hover:opacity-100 transition"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== FAQ ============== */
function FAQ() {
  const items = [
    { q: "ما هي المدة المتوقعة لإنجاز المشروع؟", a: "تتراوح مدة تنفيذ الهوية البصرية الكاملة بين ٧ إلى ١٤ يوم عمل، بينما تُنجز المشاريع الأصغر خلال ٢٤–٧٢ ساعة حسب حجم العمل." },
    { q: "هل تقدمين خدمة إعادة التصميم؟", a: "نعم، أقدم مراجعتين مجانيتين لكل مشروع بعد التسليم الأول لضمان توافق التصميم مع رؤيتك." },
    { q: "ما الأدوات التي تستخدمينها؟", a: "أستخدم Adobe Illustrator وPhotoshop وPremiere Pro وAfter Effects وLightroom إضافة إلى Figma وCanva." },
    { q: "هل تعملين مع عملاء من خارج السعودية؟", a: "بالتأكيد، أعمل مع عملاء حول العالم وأتحدث الإنجليزية بمستوى متقدم C2." },
    { q: "كيف تتم عملية الدفع؟", a: "دفعة مقدمة ٥٠٪ لبدء العمل، والدفعة المتبقية عند التسليم النهائي عبر التحويل البنكي أو وسائل الدفع الرقمية." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-32">
      <div className="container mx-auto px-6 lg:px-10 max-w-4xl">
        <SectionKicker eyebrow="أسئلة شائعة" title="سؤال شائع" title2="جواب واضح." />
        <div className="mt-16 space-y-3">
          {items.map((it, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-4 p-6 text-right">
                <span className="font-medium">{it.q}</span>
                <span className="w-8 h-8 rounded-full bg-foreground/5 flex items-center justify-center shrink-0">
                  {open === i ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-foreground/70 leading-relaxed">{it.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== CONTACT ============== */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.length < 2 || form.name.length > 100) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return;
    if (form.message.length < 5 || form.message.length > 2000) return;
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1000);
  };

  const cards = [
    { icon: MessageCircle, label: "واتساب", value: "راسلني الآن", href: "https://wa.me/message/W7MS2RZHYPQBE1", color: "text-[--emerald-glow]" },
    { icon: Instagram, label: "انستقرام", value: "@camebtesam", href: "https://www.instagram.com/camebtesam", color: "text-[--burnt]" },
    { icon: Mail, label: "بريد إلكتروني", value: "ebtismi@gmail.com", href: "mailto:ebtismi@gmail.com", color: "text-[--royal]" },
    { icon: Phone, label: "اتصال مباشر", value: "+966 057 633 7064", href: "tel:+9660576337064", color: "text-foreground" },
  ];

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 aurora-bg opacity-70" />
      <div className="relative container mx-auto px-6 lg:px-10">
        <div className="max-w-4xl">
          <span className="text-xs uppercase tracking-[0.3em] text-foreground/60">تواصل</span>
          <h2 className="text-display text-5xl lg:text-8xl mt-4">لنبدأ مشروعك القادم.</h2>
          <p className="mt-6 text-lg text-foreground/70 max-w-xl">
            هل لديك فكرة؟ دعنا نحوّلها إلى تجربة بصرية مميزة.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mt-16">
          <div className="lg:col-span-5 space-y-3">
            {cards.map((c) => {
              const Icon = c.icon;
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/80 transition"
                >
                  <div className={`w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center ${c.color}`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-foreground/50">{c.label}</div>
                    <div className="font-medium">{c.value}</div>
                  </div>
                  <ArrowUpRight size={18} className="text-foreground/40 group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0 transition-transform" />
                </a>
              );
            })}
          </div>

          <form onSubmit={submit} className="lg:col-span-7 glass rounded-3xl p-8 space-y-4">
            {/* honeypot */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" onChange={() => {}} />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="الاسم" value={form.name} onChange={(v) => setForm({ ...form, name: v })} maxLength={100} />
              <Field label="البريد الإلكتروني" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} maxLength={255} />
              <Field label="رقم التواصل" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} maxLength={20} />
              <Field label="نوع الخدمة" value={form.service} onChange={(v) => setForm({ ...form, service: v })} maxLength={100} />
            </div>
            <label className="block">
              <span className="text-xs text-foreground/60">الرسالة</span>
              <textarea
                required minLength={5} maxLength={2000}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                className="mt-1 w-full bg-transparent border-b border-foreground/20 focus:border-foreground py-2 outline-none resize-none"
              />
            </label>
            <div className="pt-2">
              <MagneticButton onClick={() => {}}>
                {status === "sending" ? "جاري الإرسال…" : status === "sent" ? "تم الإرسال ✓" : "تواصل معي الآن"}
                <ArrowUpRight size={16} />
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, type = "text", maxLength }: { label: string; value: string; onChange: (v: string) => void; type?: string; maxLength?: number }) {
  return (
    <label className="block">
      <span className="text-xs text-foreground/60">{label}</span>
      <input
        type={type}
        value={value}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full bg-transparent border-b border-foreground/20 focus:border-foreground py-2 outline-none"
      />
    </label>
  );
}

/* ============== FOOTER ============== */
function Footer() {
  return (
    <footer className="relative border-t border-foreground/10 pt-16 pb-8">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <a href="#hero" className="inline-block">
              <img src="/images/logo/Logo1.svg" alt="ابتسام" className="h-8" />
            </a>
            <p className="mt-5 text-foreground/70 max-w-sm leading-relaxed">
              ابتسام العطاس — مصممة جرافيك ومبدعة محتوى بصري، أساعد العلامات التجارية على بناء حضور احترافي ومميز.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { icon: Instagram, href: "https://www.instagram.com/camebtesam", label: "Instagram" },
                { icon: MessageCircle, href: "https://wa.me/message/W7MS2RZHYPQBE1", label: "WhatsApp" },
                { icon: Mail, href: "mailto:ebtismi@gmail.com", label: "Email" },
              ].map(({ icon: I, href, label }) => (
                <a key={label} aria-label={label} href={href} target="_blank" rel="noreferrer noopener"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-foreground hover:text-background transition">
                  <I size={16} />
                </a>
              ))}
            </div>
          </div>
          <FooterCol title="القائمة" items={[
            { l: "الرئيسية", h: "#hero" },{ l: "نبذة", h: "#about" },{ l: "الخدمات", h: "#services" },{ l: "الأعمال", h: "#work" },
          ]} />
          <FooterCol title="الخدمات" items={[
            { l: "هوية بصرية", h: "#services" },{ l: "مونتاج فيديو", h: "#services" },{ l: "UGC", h: "#services" },{ l: "إدارة حسابات", h: "#services" },
          ]} />
          <FooterCol title="تواصل" items={[
            { l: "ebtismi@gmail.com", h: "mailto:ebtismi@gmail.com" },{ l: "واتساب", h: "https://wa.me/message/W7MS2RZHYPQBE1" },{ l: "مكة، السعودية", h: "#" },
          ]} />
        </div>
        <div className="mt-16 pt-6 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-foreground/50">
          <span>© 2026 Ebtesam Alawai Al-Attas · جميع الحقوق محفوظة.</span>
          <span>صُنع بشغف في مكة المكرمة.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { l: string; h: string }[] }) {
  return (
    <div className="lg:col-span-2">
      <div className="text-xs uppercase tracking-[0.25em] text-foreground/50 mb-4">{title}</div>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.l}>
            <a href={i.h} className="text-sm link-underline">{i.l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ============== BACK TO TOP ============== */
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 800);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="العودة للأعلى"
          className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-foreground hover:text-background transition"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ============== SHARED ============== */
function SectionKicker({ eyebrow, title, title2 }: { eyebrow: string; title: string; title2?: string }) {
  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-foreground/60">
        <span className="w-8 h-px bg-foreground/40" />
        {eyebrow}
      </div>
      <h2 className="text-display text-[clamp(2.5rem,6vw,6rem)] mt-4">
        {title}
        {title2 && (
          <>
            <br />
            <em className="not-italic text-foreground/50">{title2}</em>
          </>
        )}
      </h2>
    </div>
  );
}

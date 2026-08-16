import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Instagram,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  Palette,
  Film,
  Camera,
  Layout,
  Clock,
  CheckCircle2,
  Plus,
  Minus,
  type LucideIcon,
} from "lucide-react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";
import { MagneticButton } from "@/components/MagneticButton";
import { CountUp } from "@/components/CountUp";
import { Marquee } from "@/components/Marquee";
import { PartnersMarquee } from "@/components/PartnersMarquee";
import { SelectedWorks } from "@/components/SelectedWorks";
import { SectionKicker } from "@/components/SectionKicker";
import { SmartImage } from "@/components/SmartImage";
import { Banners } from "@/components/Banners";
import { Packages } from "@/components/Packages";
import { partners, softwareLogos } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "ابتسام العطاس | مصممة جرافيك وهويات بصرية" },
      {
        name: "description",
        content:
          "مصممة جرافيك متخصصة في تصميم الهويات البصرية، الإعلانات التجارية، صناعة المحتوى، المونتاج، وإدارة الحسابات الرقمية.",
      },
      {
        name: "keywords",
        content: "مصممة جرافيك, هوية بصرية, تصميم شعارات, مونتاج فيديو, UGC, مكة, السعودية",
      },
      { property: "og:title", content: "ابتسام العطاس | مصممة جرافيك وهويات بصرية" },
      {
        property: "og:description",
        content:
          "مصممة جرافيك متخصصة في تصميم الهويات البصرية، الإعلانات التجارية، صناعة المحتوى، المونتاج، وإدارة الحسابات الرقمية.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ابتسام العطاس | مصممة جرافيك وهويات بصرية" },
      {
        name: "twitter:description",
        content:
          "مصممة جرافيك متخصصة في تصميم الهويات البصرية، الإعلانات التجارية، صناعة المحتوى، المونتاج، وإدارة الحسابات الرقمية.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Ebtesam Alawai Al-Attas",
          alternateName: "ابتسام العطاس",
          jobTitle: "Creative Graphic Designer & Visual Identity Designer",
          address: { "@type": "PostalAddress", addressLocality: "Makkah", addressCountry: "SA" },
          email: "ebtismi@gmail.com",
          telephone: ["+9660576337064", "+9660575250049"],
          sameAs: ["https://www.instagram.com/camebtesam", "https://www.threads.com/@camebtesam"],
        }),
      },
    ],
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
        <Banners />
        <Packages />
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
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen pt-32 pb-16 overflow-hidden aurora-bg grain"
    >
      <div className="grain-overlay" />
      {/* floating blobs */}
      <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[--electric] opacity-30 blur-3xl aurora-drift" />
      <div
        className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-[--burnt] opacity-20 blur-3xl aurora-drift"
        style={{ animationDelay: "-8s" }}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative container mx-auto px-6 lg:px-10 flex min-h-[calc(100vh-12rem)] flex-col justify-center"
      >
        <div className="flex flex-col items-center text-center">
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

          <h1 className="text-display text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[1.15]">
            <motion.span
              initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
              transition={{ delay: 2.1, duration: 0.9, ease: [0.7, 0, 0.3, 1] }}
              className="block text-balance"
            >
              مصممة هويات بصرية
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.6 }}
            className="mt-8 max-w-2xl text-lg text-foreground/70 leading-relaxed"
          >
            ساعدت أكثر من ١٠٠ علامة تجارية على بناء حضور بصري احترافي من خلال التصميم والمحتوى
            والهوية البصرية.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-3 justify-center"
          >
            <MagneticButton href="#contact">
              ابدأ مشروعك <ArrowUpRight size={18} />
            </MagneticButton>
            <MagneticButton href="#work" variant="ghost">
              استعرض أعمالي
            </MagneticButton>
          </motion.div>
        </div>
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
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-foreground/5 flex items-center justify-center">
                  <img
                    src="/images/profile/pro-log.svg"
                    alt=""
                    className="w-full h-full object-contain"
                  />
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
              </dl>
              <div className="mt-5 flex items-center gap-2 text-xs text-foreground/60">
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
              مصممة جرافيك ومونتجة ومبدعة محتوى <em className="text-[--burnt] not-italic">(UGC)</em>{" "}
              بشغف فني وخبرة ميدانية تتجاوز أربع سنوات. أعمل على دمج الإبداع البصري مع الأهداف
              التسويقية لبناء هويات وتجارب بصرية تساعد العلامات التجارية على الظهور بشكل احترافي
              ومميز.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid sm:grid-cols-2 gap-4 pt-6"
            >
              {[
                {
                  t: "التصميم والإبداع",
                  items: ["هوية بصرية", "شعارات", "دليل هوية", "تايبوغرافي"],
                },
                {
                  t: "التسويق والتواصل",
                  items: ["تسويق رقمي", "إدارة حسابات", "استراتيجية محتوى"],
                },
                { t: "الفيديو والحركة", items: ["مونتاج", "موشن جرافيك", "ريلز"] },
                { t: "التصوير والمحتوى", items: ["فوتوغرافي", "محتوى UGC", "ريفيوهات"] },
              ].map((g) => (
                <div key={g.t} className="glass rounded-2xl p-5">
                  <div className="text-sm font-bold mb-3">{g.t}</div>
                  <ul className="flex flex-wrap gap-1.5">
                    {g.items.map((i) => (
                      <li key={i} className="text-xs bg-foreground/5 rounded-full px-2.5 py-1">
                        {i}
                      </li>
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
            <div className="text-xs uppercase tracking-[0.25em] text-foreground/60 mt-2">
              {it.l}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ============== SERVICES ============== */
const services = [
  {
    icon: Palette,
    num: "01",
    title: "تصميم الهوية البصرية",
    desc: "أساعد العلامات التجارية على بناء هوية واضحة ومميزة تعكس قيمتها وتزيد ثقة العملاء.",
    tags: ["Logo", "Brand Strategy", "Guidelines", "Typography"],
  },
  {
    icon: Film,
    num: "02",
    title: "صناعة الفيديو والمحتوى المرئي",
    desc: "إنتاج محتوى فيديو إبداعي يجمع بين المونتاج والمؤثرات البصرية لصناعة تجربة جذابة.",
    tags: ["Premiere Pro", "After Effects", "Reels", "Commercials"],
  },
  {
    icon: Camera,
    num: "03",
    title: "تصوير وصناعة محتوى UGC",
    desc: "إنشاء محتوى واقعي وتفاعلي يساعد المنتجات على الوصول للجمهور بطريقة طبيعية.",
    tags: ["Photography", "Short Videos", "Concepts"],
  },
  {
    icon: Layout,
    num: "04",
    title: "إدارة الحسابات الرقمية",
    desc: "إدارة الحسابات التجارية وبناء حضور رقمي متناسق مع أهداف العلامة التجارية.",
    tags: ["Content Planning", "Publishing", "Analytics"],
  },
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

function ServiceRow({ s, idx }: { s: (typeof services)[number]; idx: number }) {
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
                    <span key={t} className="text-xs glass rounded-full px-3 py-1.5">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-sm font-medium mt-2 link-underline w-fit"
                >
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
  return (
    <section id="work" className="relative bg-white">
      <div className="container mx-auto px-6 pt-32 lg:px-10 lg:pt-48">
        <SectionKicker eyebrow="الأعمال المختارة" title="مشاريع" title2="تحكي قصصًا." />
        <p className="mt-6 max-w-xl text-foreground/70">
          مجموعة من المشاريع التي تجمع بين الإبداع البصري والاستراتيجية والهدف التسويقي.
        </p>
      </div>

      <SelectedWorks />

      <div className="container mx-auto px-6 pb-32 lg:px-10 lg:pb-48">
        {/* software marquee */}
        <div className="mt-24">
          <h3 className="text-display text-2xl sm:text-3xl">البرامج التي أتقنها</h3>
          <div className="mt-10 -mx-6 overflow-hidden py-4 lg:-mx-10" dir="ltr">
            <Marquee speed={50} direction="ltr" aria-label="البرامج التي أتقنها">
              {[...softwareLogos, ...softwareLogos].map((s, i) => (
                <div
                  key={s.id}
                  aria-hidden={i >= softwareLogos.length}
                  className="mx-5 flex h-14 w-14 shrink-0 items-center justify-center sm:mx-6 sm:h-16 sm:w-16"
                >
                  <SmartImage
                    src={`/images/svg/software/${s.file}`}
                    alt={s.alt}
                    containerClassName="h-full w-full bg-transparent!"
                    className="object-contain p-1.5 transition-transform duration-300 hover:scale-105"
                    placeholderLabel={s.name}
                    sizes="64px"
                  />
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== INDUSTRIES ============== */
function Industries() {
  const inds = [
    "Technology",
    "Beauty",
    "Education",
    "Healthcare",
    "Retail",
    "Food",
    "Lifestyle",
    "Nonprofit",
  ];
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
    "عرض نبذة عنك",
    "عرض الخدمات",
    "عرض الأعمال",
    "جمع وسائل التواصل",
    "تعديل المحتوى بسهولة",
    "لوحة تحكم خاصة",
  ];
  return (
    <section className="relative py-32 overflow-hidden" aria-labelledby="dw-title">
      <div className="absolute inset-0 aurora-bg opacity-60" />
      <div className="relative container mx-auto px-6 lg:px-10">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs uppercase tracking-[0.3em] text-[--burnt]">
              خدمة خاصة · 05
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/10 px-3 py-1 text-xs font-medium text-foreground/70">
              <Lock size={12} />
              قريبًا
            </span>
          </div>
          <h2 id="dw-title" className="text-display text-4xl lg:text-7xl mt-4">
            هل تحتاج <em className="not-italic text-[--burnt]">حضورًا رقميًا</em> احترافيًا؟
          </h2>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none grid lg:grid-cols-2 gap-10 blur-[2px] opacity-50"
          >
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
                <span className="inline-flex items-center gap-2 rounded-full bg-foreground/10 px-7 py-3.5 font-medium text-foreground/60">
                  <Lock size={16} /> الخدمة قيد التجهيز
                </span>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="glass rounded-2xl px-6 py-4 flex items-center gap-3 shadow-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background">
                <Lock size={18} />
              </span>
              <div>
                <div className="text-display text-lg leading-none">قريبًا</div>
                <div className="text-xs text-foreground/60 mt-1">متاحة قريبًا جدًا</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== PARTNERS ============== */
function Partners() {
  return (
    <section id="partners" className="py-32 bg-[--cream] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-10 mb-16">
        <SectionKicker eyebrow="شركاء النجاح" title="جهات وثقت" title2="بأعمالنا." />
        <p className="mt-6 max-w-xl text-foreground/70">
          نفخر بالعمل مع جهات وعلامات تجارية ساهمنا معها في بناء تجارب بصرية احترافية.
        </p>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 w-20 lg:w-32 bg-gradient-to-l from-[--cream] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 left-0 w-20 lg:w-32 bg-gradient-to-r from-[--cream] to-transparent z-10 pointer-events-none" />
        <PartnersMarquee items={partners} />
      </div>
    </section>
  );
}

/* ============== FAQ ============== */
function FAQ() {
  const items = [
    {
      q: "ما هي المدة المتوقعة لإنجاز المشروع؟",
      a: "تتراوح مدة تنفيذ الهوية البصرية الكاملة بين ٧ إلى ١٤ يوم عمل، بينما تُنجز المشاريع الأصغر خلال ٢٤–٧٢ ساعة حسب حجم العمل.",
    },
    {
      q: "هل تقدمين خدمة إعادة التصميم؟",
      a: "نعم، أقدم مراجعتين مجانيتين لكل مشروع بعد التسليم الأول لضمان توافق التصميم مع رؤيتك.",
    },
    {
      q: "ما الأدوات التي تستخدمينها؟",
      a: "أستخدم Adobe Illustrator وPhotoshop وPremiere Pro وAfter Effects وLightroom إضافة إلى Figma وCanva.",
    },
    {
      q: "هل تعملين مع عملاء من خارج السعودية؟",
      a: "بالتأكيد، أعمل مع عملاء حول العالم وأتحدث الإنجليزية بمستوى متقدم C2.",
    },
    {
      q: "كيف تتم عملية الدفع؟",
      a: "دفعة مقدمة ٥٠٪ لبدء العمل، والدفعة المتبقية عند التسليم النهائي عبر التحويل البنكي أو وسائل الدفع الرقمية.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-32">
      <div className="container mx-auto px-6 lg:px-10 max-w-4xl">
        <SectionKicker eyebrow="أسئلة شائعة" title="سؤال شائع" title2="جواب واضح." />
        <div className="mt-16 space-y-3">
          {items.map((it, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 text-right"
              >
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
  const cards: {
    icon: LucideIcon;
    label: string;
    value: string;
    href: string;
    hover: string;
    iconHover: string;
    labelHover: string;
    valueHover: string;
    full?: boolean;
  }[] = [
    {
      icon: MessageCircle,
      label: "واتساب",
      value: "راسلني الآن",
      href: "https://wa.me/qr/Z355SDTQMNMOK1",
      hover: "hover:bg-gradient-to-tr hover:from-[#25D366] hover:via-[#8BC53F] hover:to-[#F5CF47]",
      iconHover: "group-hover:text-white",
      labelHover: "group-hover:text-white/85",
      valueHover: "group-hover:text-white",
    },
    {
      icon: Instagram,
      label: "انستقرام",
      value: "@camebtesam",
      href: "https://www.instagram.com/camebtesam",
      hover: "hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]",
      iconHover: "group-hover:text-white",
      labelHover: "group-hover:text-white/85",
      valueHover: "group-hover:text-white",
    },
    {
      icon: Mail,
      label: "بريد إلكتروني",
      value: "ebtismi@gmail.com",
      href: "mailto:ebtismi@gmail.com",
      hover: "hover:bg-[#B5DC38]",
      iconHover: "group-hover:text-[#6331FD]",
      labelHover: "group-hover:text-black",
      valueHover: "group-hover:text-[#6331FD]",
    },
    {
      icon: Phone,
      label: "اتصال مباشر",
      value: "+966 057 633 7064",
      href: "tel:+9660576337064",
      full: true,
      hover: "hover:bg-ink",
      iconHover: "group-hover:text-[#B5DC38]",
      labelHover: "group-hover:text-white/85",
      valueHover: "group-hover:text-[#B5DC38]",
    },
    {
      icon: Phone,
      label: "اتصال مباشر",
      value: "+966 057 525 0049",
      href: "tel:+9660575250049",
      full: true,
      hover: "hover:bg-ink",
      iconHover: "group-hover:text-[#B5DC38]",
      labelHover: "group-hover:text-white/85",
      valueHover: "group-hover:text-[#B5DC38]",
    },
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

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 max-w-4xl mx-auto">
          {cards.map((c, i) => {
            const Icon = c.icon;
            const spanCls =
              i === cards.length - 1
                ? "sm:col-span-2 lg:col-span-2 lg:col-start-4"
                : i === cards.length - 2
                  ? "lg:col-span-2 lg:col-start-2"
                  : "lg:col-span-2";
            return (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer noopener"
                className={`group rounded-2xl bg-white/55 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_-12px_oklch(0.14_0.01_260/0.12)] ${c.full ? "px-4 py-5" : "p-5"} flex items-center gap-4 transition-all duration-300 ${spanCls} ${c.hover}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center shrink-0 transition-colors duration-300 ${c.iconHover}`}
                >
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-xs text-foreground/50 transition-colors duration-300 ${c.labelHover}`}
                  >
                    {c.label}
                  </div>
                  <div
                    className={`font-medium ${c.full ? "whitespace-nowrap" : "truncate"} transition-colors duration-300 ${c.valueHover}`}
                  >
                    {c.value}
                  </div>
                </div>
                <ArrowUpRight
                  size={18}
                  className={`text-foreground/40 shrink-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0 ${c.iconHover}`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============== FOOTER ============== */
const socials = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/camebtesam",
    label: "Instagram",
    hover:
      "hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white",
  },
  {
    icon: MessageCircle,
    href: "https://wa.me/qr/Z355SDTQMNMOK1",
    label: "WhatsApp",
    hover: "hover:bg-[#25D366] hover:text-white",
  },
  {
    icon: Mail,
    href: "mailto:ebtismi@gmail.com",
    label: "Email",
    hover: "hover:bg-[#6331FD] hover:text-white",
  },
];

function Footer() {
  return (
    <footer className="relative bg-[#000000] pt-16 pb-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#B5DC38] to-transparent" />
      <div className="container mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <a
              href="#hero"
              className="inline-flex items-center transition-transform duration-300 hover:scale-105"
              aria-label="ابتسام العطاس"
            >
              <span className="relative flex items-center justify-center rounded-2xl bg-white/10 p-3 shadow-[0_10px_28px_-14px_oklch(0.14_0.01_260/0.5)] backdrop-blur-md">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),rgba(255,255,255,0.05)_55%,transparent_78%)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-full bg-[radial-gradient(circle_at_center,rgba(181,220,56,0.35),rgba(99,49,253,0.12)_55%,transparent_80%)] blur-xl"
                />
                <img
                  src="/images/logo/Logo1.svg"
                  alt="ابتسام"
                  className="relative h-9 w-auto object-contain sm:h-10"
                />
              </span>
            </a>
            <p className="mt-5 text-white/60 max-w-sm leading-relaxed">
              ابتسام العطاس — مصممة جرافيك ومبدعة محتوى بصري، أساعد العلامات التجارية على بناء حضور
              احترافي ومميز.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ icon: I, href, label, hover }) => (
                <a
                  key={label}
                  aria-label={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-transparent ${hover}`}
                >
                  <I size={16} />
                </a>
              ))}
            </div>
          </div>
          <FooterCol
            title="القائمة"
            items={[
              { l: "الرئيسية", h: "#hero" },
              { l: "نبذة", h: "#about" },
              { l: "الخدمات", h: "#services" },
              { l: "الأعمال", h: "#work" },
            ]}
          />
          <FooterCol
            title="الخدمات"
            items={[
              { l: "هوية بصرية", h: "#services" },
              { l: "مونتاج فيديو", h: "#services" },
              { l: "UGC", h: "#services" },
              { l: "إدارة حسابات", h: "#services" },
            ]}
          />
          <FooterCol
            title="تواصل"
            items={[
              { l: "ebtismi@gmail.com", h: "mailto:ebtismi@gmail.com" },
              { l: "واتساب", h: "https://wa.me/qr/Z355SDTQMNMOK1" },
              { l: "مكة، السعودية", h: "#" },
            ]}
          />
        </div>
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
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
      <div className="text-xs uppercase tracking-[0.25em] text-[#B5DC38] mb-4">{title}</div>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.l}>
            <a
              href={i.h}
              className="text-sm link-underline text-white/60 hover:text-[#6331FD] transition-colors"
            >
              {i.l}
            </a>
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

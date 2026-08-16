export type Category =
  "all" | "branding" | "advertisements" | "social-media" | "motion" | "ugc" | "management";

export const categories: { id: Category; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "branding", label: "الهويات البصرية" },
  { id: "advertisements", label: "الإعلانات" },
  { id: "social-media", label: "السوشال ميديا" },
  { id: "motion", label: "المونتاج والحركة" },
  { id: "ugc", label: "محتوى UGC" },
  { id: "management", label: "إدارة الحسابات" },
];

export type Project = {
  id: string;
  title: string;
  category: Exclude<Category, "all">;
  client: string;
  year: string;
  tools: string[];
  industry: string;
  gradient: string;
  size: "sm" | "md" | "lg";
};

export const projects: Project[] = [
  {
    id: "p1",
    title: "هوية علامة عناية بالبشرة",
    category: "branding",
    client: "Lumière",
    year: "2025",
    tools: ["Illustrator", "Photoshop"],
    industry: "Beauty",
    gradient: "from-[#f5d3a8] via-[#e8a87c] to-[#c17c74]",
    size: "lg",
  },
  {
    id: "p2",
    title: "حملة إعلانية لمنتج تقني",
    category: "advertisements",
    client: "TechNova",
    year: "2025",
    tools: ["Photoshop", "After Effects"],
    industry: "Technology",
    gradient: "from-[#0c2340] via-[#1a4a6e] to-[#5cbdb9]",
    size: "md",
  },
  {
    id: "p3",
    title: "تصاميم انستقرام مطعم",
    category: "social-media",
    client: "Atayeb",
    year: "2024",
    tools: ["Illustrator", "Canva"],
    industry: "Food",
    gradient: "from-[#c4654a] via-[#e8a87c] to-[#87a878]",
    size: "sm",
  },
  {
    id: "p4",
    title: "مونتاج إعلان تجاري",
    category: "motion",
    client: "Nahdi",
    year: "2025",
    tools: ["Premiere Pro", "After Effects"],
    industry: "Healthcare",
    gradient: "from-[#1a3c2a] via-[#2d5a3d] to-[#a0c49d]",
    size: "md",
  },
  {
    id: "p5",
    title: "محتوى UGC لعناية شخصية",
    category: "ugc",
    client: "Private Label",
    year: "2024",
    tools: ["Lightroom", "Premiere Pro"],
    industry: "Beauty",
    gradient: "from-[#f8e8ee] via-[#e8c5d0] to-[#c9a0dc]",
    size: "sm",
  },
  {
    id: "p6",
    title: "هوية جمعية خيرية",
    category: "branding",
    client: "جمعية البر",
    year: "2024",
    tools: ["Illustrator"],
    industry: "Nonprofit",
    gradient: "from-[#064e3b] via-[#0d7a5f] to-[#c9a84c]",
    size: "md",
  },
  {
    id: "p7",
    title: "إدارة حساب علامة أزياء",
    category: "management",
    client: "Boutique KSA",
    year: "2025",
    tools: ["Figma", "Canva"],
    industry: "Lifestyle",
    gradient: "from-[#0d0d0d] via-[#2d2d2d] to-[#c9a84c]",
    size: "sm",
  },
  {
    id: "p8",
    title: "ريلز ترويجي لتطبيق",
    category: "motion",
    client: "Startup",
    year: "2025",
    tools: ["After Effects"],
    industry: "Technology",
    gradient: "from-[#4f46e5] via-[#818cf8] to-[#a5f3fc]",
    size: "lg",
  },
  {
    id: "p9",
    title: "بوستات جامعية",
    category: "social-media",
    client: "KAU",
    year: "2024",
    tools: ["Illustrator"],
    industry: "Education",
    gradient: "from-[#0f1b3d] via-[#1e3a5f] to-[#e8edf3]",
    size: "md",
  },
];

export type Banner = {
  id: string;
  file: string;
  title: string;
  tag: string;
};

export const banners: Banner[] = [
  {
    id: "banner-brisa-diffuser-machines",
    file: "brisa_diffuser_machines_banner.jpg",
    title: "إعلان — مبخرات بريسا",
    tag: "إعلان تجاري",
  },
  {
    id: "banner-brisa-oil-harmony",
    file: "brisa_diffuser_oil_harmony_banner.jpg",
    title: "إعلان — زيوت العطر",
    tag: "إعلان تجاري",
  },
  {
    id: "banner-brisa-hotels",
    file: "brisa_hotels_commercial_offer_banner.jpg",
    title: "إعلان — عروض الفنادق",
    tag: "إعلان تجاري",
  },
  {
    id: "banner-brisa-linen-bed",
    file: "brisa_linen_freshener_banner_bed.jpg",
    title: "إعلان — معطر المفروشات",
    tag: "إعلان تجاري",
  },
  {
    id: "banner-brisa-linen-fabric",
    file: "brisa_linen_freshener_banner_fabric.jpg",
    title: "إعلان — معطر الأقمشة",
    tag: "إعلان تجاري",
  },
  {
    id: "banner-brisa-linen-green-bed",
    file: "brisa_linen_freshener_green_bed_banner.jpg",
    title: "إعلان — معطر المفروشات",
    tag: "إعلان تجاري",
  },
];

export type PackageItem = {
  id: string;
  file: string;
  title: string;
  brand: string;
};

export const packages: PackageItem[] = [
  {
    id: "pkg-ajwaak-beige-mansion-bags",
    file: "ajwaak_beige_mansion_bags.jpg",
    title: "أكياس بيج",
    brand: "Ajwaak",
  },
  {
    id: "pkg-ajwaak-burgundy-floral-bags",
    file: "ajwaak_burgundy_floral_bags.jpg",
    title: "أكياس وردية",
    brand: "Ajwaak",
  },
  {
    id: "pkg-ajwaak-drawer-boxes",
    file: "ajwaak_drawer_boxes.jpg",
    title: "صناديق سحب",
    brand: "Ajwaak",
  },
  {
    id: "pkg-ajwaak-floral-gate-box",
    file: "ajwaak_floral_gate_box.jpg",
    title: "صندوق زهري",
    brand: "Ajwaak",
  },
  {
    id: "pkg-ajwaak-mansion-bags",
    file: "ajwaak_mansion_bags.jpg",
    title: "أكياس",
    brand: "Ajwaak",
  },
  {
    id: "pkg-ajwaak-mansion-spray-box",
    file: "ajwaak_mansion_spray_box.jpg",
    title: "صندوق رذاذ",
    brand: "Ajwaak",
  },
  {
    id: "pkg-ajwaak-niche-incense-box",
    file: "ajwaak_niche_incense_box.jpg",
    title: "صندوق بخور",
    brand: "Ajwaak",
  },
  {
    id: "pkg-ajwaak-white-spray-bags",
    file: "ajwaak_white_spray_bags.jpg",
    title: "أكياس بيضاء",
    brand: "Ajwaak",
  },
  {
    id: "pkg-nadav-black-white-boxes",
    file: "nadav_black_white_boxes.jpg",
    title: "صناديق أبيض وأسود",
    brand: "Nadav",
  },
  { id: "pkg-nadav-white-box", file: "nadav_white_box.jpg", title: "صندوق أبيض", brand: "Nadav" },
  {
    id: "pkg-reefi-freshener-box",
    file: "reefi_freshener_box.jpg",
    title: "صندوق معطر",
    brand: "Reefi",
  },
  { id: "pkg-zahr-green-bag", file: "zahr_green_bag.jpg", title: "كيس أخضر", brand: "Zahr" },
];

export const partners = [
  { name: "أطايب", file: "Ataayeb_Visual_Identity_09.svg" },
  {
    name: "جامعة الملك سعود للعلوم الصحية",
    file: "King Saud bin Abdulaziz University for Health Sciences Logo.svg",
  },
  { name: "جامعة الملك عبدالعزيز", file: "King Abdulaziz University Logo.svg" },
  { name: "جمعية البر", file: "Logo of Al-Birr Charitable Society in Medina.svg" },
  { name: "صيدلية النهدي", file: "Nahdi Pharmacy logo in high resolution.svg" },
  { name: "وزارة التعليم", file: "New Ministry of Education logo in high resolution.svg" },
  {
    name: "وزارة الموارد البشرية",
    file: "Logo of the Ministry of Human Resources and Social Development.svg",
  },
  { name: "بلدية دبي", file: "dubai_municipality.jpg" },
  { name: "الهيئة العامة للأوقاف", file: "general_authority_for_awqaf.jpg" },
  { name: "Madeem", file: "madeem_logo.jpg" },
  { name: "وزارة التعليم", file: "ministry_of_education.jpg" },
  { name: "وزارة التعليم", file: "ministry_of_education_.jpg" },
  { name: "وزارة الصحة", file: "ministry_of_health.jpg" },
  { name: "وزارة الشؤون الإسلامية", file: "ministry_of_islamic_affairs.jpg" },
];

export type SoftwareLogo = {
  id: string;
  file: string;
  name: string;
  alt: string;
};

export const softwareLogos: SoftwareLogo[] = [
  {
    id: "sw-after-effects",
    file: "Adobe-After Effects.svg",
    name: "After Effects",
    alt: "Adobe After Effects",
  },
  {
    id: "sw-illustrator",
    file: "Adobe-Illustrator-Ai.svg",
    name: "Illustrator",
    alt: "Adobe Illustrator",
  },
  { id: "sw-indesign", file: "Adobe-InDesign.svg", name: "InDesign", alt: "Adobe InDesign" },
  { id: "sw-lightroom", file: "Adobe-Lightroom.svg", name: "Lightroom", alt: "Adobe Lightroom" },
  { id: "sw-photoshop", file: "Adobe-Photoshop.svg", name: "Photoshop", alt: "Adobe Photoshop" },
  {
    id: "sw-premiere-pro",
    file: "Adobe-Premiere-Pro.svg",
    name: "Premiere Pro",
    alt: "Adobe Premiere Pro",
  },
  { id: "sw-affinity", file: "affinity-studio-icon.svg", name: "Affinity", alt: "Affinity Studio" },
  { id: "sw-canva", file: "canva-icon.svg", name: "Canva", alt: "Canva" },
];

export const tools = [
  "Photoshop",
  "Illustrator",
  "Premiere Pro",
  "After Effects",
  "Lightroom",
  "Figma",
  "Canva",
  "Adobe XD",
];

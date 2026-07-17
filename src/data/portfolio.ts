export type Category = "all" | "branding" | "advertisements" | "social-media" | "motion" | "ugc" | "management";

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
  { id: "p1", title: "هوية علامة عناية بالبشرة", category: "branding", client: "Lumière", year: "2025", tools: ["Illustrator", "Photoshop"], industry: "Beauty", gradient: "from-[#f5d3a8] via-[#e8a87c] to-[#c17c74]", size: "lg" },
  { id: "p2", title: "حملة إعلانية لمنتج تقني", category: "advertisements", client: "TechNova", year: "2025", tools: ["Photoshop", "After Effects"], industry: "Technology", gradient: "from-[#0c2340] via-[#1a4a6e] to-[#5cbdb9]", size: "md" },
  { id: "p3", title: "تصاميم انستقرام مطعم", category: "social-media", client: "Atayeb", year: "2024", tools: ["Illustrator", "Canva"], industry: "Food", gradient: "from-[#c4654a] via-[#e8a87c] to-[#87a878]", size: "sm" },
  { id: "p4", title: "مونتاج إعلان تجاري", category: "motion", client: "Nahdi", year: "2025", tools: ["Premiere Pro", "After Effects"], industry: "Healthcare", gradient: "from-[#1a3c2a] via-[#2d5a3d] to-[#a0c49d]", size: "md" },
  { id: "p5", title: "محتوى UGC لعناية شخصية", category: "ugc", client: "Private Label", year: "2024", tools: ["Lightroom", "Premiere Pro"], industry: "Beauty", gradient: "from-[#f8e8ee] via-[#e8c5d0] to-[#c9a0dc]", size: "sm" },
  { id: "p6", title: "هوية جمعية خيرية", category: "branding", client: "جمعية البر", year: "2024", tools: ["Illustrator"], industry: "Nonprofit", gradient: "from-[#064e3b] via-[#0d7a5f] to-[#c9a84c]", size: "md" },
  { id: "p7", title: "إدارة حساب علامة أزياء", category: "management", client: "Boutique KSA", year: "2025", tools: ["Figma", "Canva"], industry: "Lifestyle", gradient: "from-[#0d0d0d] via-[#2d2d2d] to-[#c9a84c]", size: "sm" },
  { id: "p8", title: "ريلز ترويجي لتطبيق", category: "motion", client: "Startup", year: "2025", tools: ["After Effects"], industry: "Technology", gradient: "from-[#4f46e5] via-[#818cf8] to-[#a5f3fc]", size: "lg" },
  { id: "p9", title: "بوستات جامعية", category: "social-media", client: "KAU", year: "2024", tools: ["Illustrator"], industry: "Education", gradient: "from-[#0f1b3d] via-[#1e3a5f] to-[#e8edf3]", size: "md" },
];

export const partners = [
  { name: "أطايب", file: "atayeb.svg" },
  { name: "جامعة الملك سعود للعلوم الصحية", file: "ksau-hs.svg" },
  { name: "جامعة الملك عبدالعزيز", file: "kau.svg" },
  { name: "جمعية البر", file: "albir.svg" },
  { name: "صيدلية النهدي", file: "nahdi.svg" },
  { name: "وزارة التعليم", file: "moe.svg" },
  { name: "وزارة الموارد البشرية", file: "hrsd.svg" },
];

export const tools = ["Photoshop", "Illustrator", "Premiere Pro", "After Effects", "Lightroom", "Figma", "Canva", "Adobe XD"];

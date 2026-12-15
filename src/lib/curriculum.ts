// Single source of truth for grades and modules used by the mega-menu nav
// and the prominent per-page title band.

export type GradeModule = {
  hash: "module-1" | "module-2";
  en: string;
  ar: string;
};

export type Grade = {
  g: number;
  en: string; // "Tech Explorers"
  ar: string; // arabic name
  modules: GradeModule[];
};

export const GRADES: Grade[] = [
  {
    g: 1,
    en: "Tech Explorers",
    ar: "مستكشفو التقنية",
    modules: [
      { hash: "module-1", en: "Module 1 : Hello Tech", ar: "الوحدة 1 : مرحباً بالتقنية" },
      { hash: "module-2", en: "Module 2 : AI Lab", ar: "الوحدة 2 : مختبر الذكاء الاصطناعي" },
    ],
  },
  {
    g: 2,
    en: "Code & Craft",
    ar: "البرمجة والإبداع",
    modules: [
      { hash: "module-1", en: "Module 1 : Code & Think", ar: "الوحدة 1 : برمج وفكّر" },
      { hash: "module-2", en: "Module 2 : Game Makers", ar: "الوحدة 2 : صُنّاع الألعاب" },
    ],
  },
  {
    g: 3,
    en: "Arcade Builders",
    ar: "بنّاؤو الأركيد",
    modules: [
      { hash: "module-1", en: "Module 1 : Tiny Arcade", ar: "الوحدة 1 : الأركيد الصغير" },
      { hash: "module-2", en: "Module 2 : Beyond Gamers", ar: "الوحدة 2 : ما بعد اللاعبين" },
    ],
  },
  {
    g: 4,
    en: "AI Explorer",
    ar: "صانع الذكاء الاصطناعي",
    modules: [
      { hash: "module-1", en: "Module 1 : Hello AI", ar: "الوحدة 1 : مرحباً بالذكاء الاصطناعي" },
      { hash: "module-2", en: "Module 2 : Create Using Gen AI", ar: "الوحدة 2 : الإبداع بالذكاء الاصطناعي التوليدي" },
    ],
  },
  {
    g: 5,
    en: "Hello Python",
    ar: "مرحباً بايثون",
    modules: [
      { hash: "module-1", en: "Module 1 : Python Starters", ar: "الوحدة 1 : منطلقو بايثون" },
      { hash: "module-2", en: "Module 2 : Super Python", ar: "الوحدة 2 : بايثون الخارق" },
    ],
  },
  {
    g: 6,
    en: "Game Builders",
    ar: "بنّاؤو الألعاب",
    modules: [
      { hash: "module-1", en: "Module 1 : Game Studio", ar: "الوحدة 1 : استوديو الألعاب" },
      { hash: "module-2", en: "Module 2 : Pixel Heroes", ar: "الوحدة 2 : أبطال البكسل" },
    ],
  },
  {
    g: 7,
    en: "App Designer",
    ar: "مصمّم التطبيقات",
    modules: [
      { hash: "module-1", en: "Module 1 : UI/UX Design", ar: "الوحدة 1 : تصميم واجهات وتجربة المستخدم" },
      { hash: "module-2", en: "Module 2 : Web Design & UX Principles", ar: "الوحدة 2 : تصميم الويب ومبادئ تجربة المستخدم" },
    ],
  },
  {
    g: 8,
    en: "App Engineers",
    ar: "مهندسو التطبيقات",
    modules: [
      { hash: "module-1", en: "Module 1 : Build It", ar: "الوحدة 1 : ابنِه" },
      { hash: "module-2", en: "Module 2 : Connect It", ar: "الوحدة 2 : اربطه" },
    ],
  },
  {
    g: 9,
    en: "Web Builders",
    ar: "بنّاؤو الويب",
    modules: [
      { hash: "module-1", en: "Module 1 : Front-End Engineering", ar: "الوحدة 1 : هندسة الواجهات الأمامية" },
      { hash: "module-2", en: "Module 2 : Full-Stack & AI", ar: "الوحدة 2 : تطوير شامل وذكاء اصطناعي" },
    ],
  },
  {
    g: 10,
    en: "Cyber Warriors",
    ar: "محاربو الأمن السيبراني",
    modules: [
      { hash: "module-1", en: "Module 1 : Cyber Strike", ar: "الوحدة 1 : الضربة السيبرانية" },
      { hash: "module-2", en: "Module 2 : Cyber Shield", ar: "الوحدة 2 : الدرع السيبراني" },
    ],
  },
  {
    g: 11,
    en: "3D Game Creators",
    ar: "صنّاع ألعاب ثلاثية الأبعاد",
    modules: [
      { hash: "module-1", en: "Module 1 : Reality Studio", ar: "الوحدة 1 : ريالتي ستوديو" },
      { hash: "module-2", en: "Module 2 : The Last Stand", ar: "الوحدة 2 : المواجهة الأخيرة" },
    ],
  },
  {
    g: 12,
    en: "AI Engineering",
    ar: "هندسة الذكاء الاصطناعي",
    modules: [
      { hash: "module-1", en: "Module 1 : Data Detectives", ar: "الوحدة 1 : محقّقو البيانات" },
      { hash: "module-2", en: "Module 2 : Smart Models", ar: "الوحدة 2 : النماذج الذكية" },
    ],
  },
];

export function getGrade(g: number): Grade | undefined {
  return GRADES.find((x) => x.g === g);
}

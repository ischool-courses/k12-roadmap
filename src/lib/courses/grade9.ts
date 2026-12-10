// Grade 9 — AI-Accelerated Web Development (Course V2, 2026).
// Source: "Grade 9 Web Course V2 2026 Session Map".

import { CarFront, KanbanSquare, Lightbulb, MapPin, Satellite, Ticket } from "lucide-react";
import type { Course } from "./types";

// Real captures of the course projects, rendered from their source code.
import heroImg from "@/assets/g9-hero-voltdrive.webp";
import showcaseM1 from "@/assets/g9-showcase-live.webp";
import showcaseM2 from "@/assets/g9-passgate-live.webp";
import heroM2 from "@/assets/g9m2-hero-spotcheck.webp";
import spaceTrackLive from "@/assets/g9-spacetrack-live.webp";
import g9Module01 from "@/assets/g9-module-01.webp";
import g9Module02 from "@/assets/g9-module-02.webp";
import g9Module03 from "@/assets/g9-module-03.webp";
import g9M2Module01 from "@/assets/g9-m2-module-01.webp";
import g9M2Module02 from "@/assets/g9-m2-module-02.webp";
import g9M2Module03 from "@/assets/g9-m2-module-03.webp";

import iconCodeXml from "@/assets/icons/code-xml.svg";
import iconBrick from "@/assets/icons/brick.svg";
import iconDatabase from "@/assets/icons/database.svg";
import iconController from "@/assets/icons/stadia-controller.svg";
import iconSyntax from "@/assets/icons/g5-syntax.svg";
import iconGame from "@/assets/icons/g5-game.svg";
import iconLogic from "@/assets/icons/g5-logic.svg";
import iconDebug from "@/assets/icons/g5-debug.svg";
import iconCreative from "@/assets/icons/g5-creative.svg";
import iconResilience from "@/assets/icons/g5-resilience.svg";
import iconPortfolio from "@/assets/icons/g5-portfolio.svg";
import iconPitch from "@/assets/icons/g5-pitch.svg";

import logoHtml from "@/assets/logos/html5.svg";
import logoCss from "@/assets/logos/css.svg";
import logoJs from "@/assets/logos/javascript.svg";
import logoTailwind from "@/assets/logos/tailwindcss.svg";
import logoCursor from "@/assets/logos/cursor.svg";
import logoV0 from "@/assets/logos/v0.svg";
import logoChrome from "@/assets/logos/googlechrome.svg";
import logoLighthouse from "@/assets/logos/lighthouse.svg";
import logoGithub from "@/assets/logos/github.svg";
import logoVercel from "@/assets/logos/vercel.svg";
import logoNode from "@/assets/logos/nodedotjs.svg";
import logoExpress from "@/assets/logos/express.svg";
import logoMongo from "@/assets/logos/mongodb.svg";
import logoPostman from "@/assets/logos/postman.svg";
import logoJwt from "@/assets/logos/jsonwebtokens.svg";
import logoZod from "@/assets/logos/zod.svg";
import logoGemini from "@/assets/logos/googlegemini.svg";
import logoRender from "@/assets/logos/render.svg";

export const GRADE_9: Course = {
  grade: 9,
  pdfName: "grade-9-ai-accelerated-web-development.pdf",
  frame: "browser",
  loop: {
    eyebrow: { en: "Our method · 40/40/20", ar: "منهجيتنا · {{40/40/20}}" },
    title: [
      { en: "Hand-code the base.", ar: "اكتب الأساس بيدك." },
      { en: "Scale with AI. Audit it all.", ar: "وسّع بالذكاء الاصطناعي. وراجع كل شيء." },
    ],
    body: {
      en: "Every project runs the 40/40/20 loop. It starts in Cursor with AI turned off. Once the structure is the student's own, AI scales it under a project rules file, and every change is reviewed before it goes live.",
      ar: "كل مشروع يسير على حلقة {{40/40/20}}. يبدأ في {{Cursor}} والذكاء الاصطناعي مغلق. وبعد أن يصبح الهيكل من صنع الطالب، يوسّعه الذكاء الاصطناعي وفق ملف قواعد للمشروع، وتُراجَع كل التغييرات قبل نشرها.",
    },
    steps: [
      {
        share: 40,
        title: { en: "Human base, AI off", ar: "الأساس البشري، والذكاء الاصطناعي مغلق" },
        body: {
          en: "Semantic HTML, JavaScript data and the first API routes are written by hand, then committed to Git.",
          ar: "تُكتب صفحات {{HTML}} الدلالية وبيانات {{JavaScript}} وأول مسارات الـ{{API}} يدوياً، ثم تُحفظ في {{Git}}.",
        },
      },
      {
        share: 40,
        title: { en: "AI on, with rules", ar: "الذكاء الاصطناعي يعمل بقواعد" },
        body: {
          en: "Cursor, v0 and MCP tools add features, guided by the project's own AI rules file.",
          ar: "يضيف {{Cursor}} و{{v0}} وأدوات {{MCP}} الميزات، بتوجيه من ملف قواعد الذكاء الاصطناعي الخاص بالمشروع.",
        },
      },
      {
        share: 20,
        title: { en: "Human audit", ar: "المراجعة البشرية" },
        body: {
          en: "DevTools, Lighthouse, security labs and browser tests before every deploy.",
          ar: "{{DevTools}} و{{Lighthouse}} ومختبرات الأمان واختبارات المتصفّح قبل كل نشر.",
        },
      },
    ],
    rule: {
      en: "The rule: if you can't explain a line, it doesn't ship.",
      ar: "القاعدة: إذا لم تستطع شرح السطر، فلن يُنشر.",
    },
  },
  semesters: [
    {
      hash: "module-1",
      moduleName: { en: "Front-End Engineering", ar: "هندسة الواجهات الأمامية" },
      title: [
        { en: "Build the front end", ar: "ابنِ الواجهة الأمامية" },
        { en: "and make it interactive.", ar: "واجعلها تفاعلية." },
      ],
      body: {
        en: "Students learn how the web works, hand-code semantic HTML and responsive CSS in Cursor with AI turned off, then bring pages to life with JavaScript, local storage and live APIs. Three projects go live, audited with DevTools and Lighthouse.",
        ar: "يتعلّم الطلاب كيف يعمل الويب، ويكتبون بأيديهم {{HTML}} دلالياً و{{CSS}} متجاوباً في {{Cursor}} والذكاء الاصطناعي مغلق، ثم يحيون الصفحات بـ {{JavaScript}} والتخزين المحلّي وواجهات {{API}} حيّة. تُنشر ثلاثة مشاريع بعد تدقيقها بـ {{DevTools}} و{{Lighthouse}}.",
      },
      stats: [
        { en: "3 projects · 12 sessions", ar: "3 مشاريع · 12 حصّة" },
        { en: "Live on the web", ar: "منشورة على الويب" },
      ],
      heroImage: heroImg,
      heroAlt: "The VoltDrive website students build",
      badge: {
        label: { en: "Final Project", ar: "المشروع النهائي" },
        title: { en: "SpaceTrack Mission Control", ar: "لوحة تحكّم {{SpaceTrack}}" },
      },

      outcomesTitle: [
        { en: "Four Learning Outcomes.", ar: "أربع نتائج تعلّم." },
        { en: "One front-end engineer.", ar: "مهندس واجهات أمامية." },
      ],
      outcomesBody: {
        en: "Hand-coded foundations first, then AI that follows the project's own rules.",
        ar: "أساس مكتوب يدوياً أولاً، ثم ذكاء اصطناعي يلتزم بقواعد المشروع.",
      },
      outcomes: [
        { icon: iconCodeXml, title: { en: "Semantic, Responsive Pages", ar: "صفحات دلالية ومتجاوبة" }, body: { en: "HTML5 landmarks, Flexbox, Grid and Tailwind CSS v4, tested on every screen size.", ar: "عناصر {{HTML5}} الدلالية و{{Flexbox}} و{{Grid}} و{{Tailwind CSS v4}}، مُختبَرة على كل المقاسات." } },
        { icon: iconBrick, title: { en: "Interactive JavaScript", ar: "{{JavaScript}} تفاعلي" }, body: { en: "Arrays, objects, the DOM and localStorage that turn data into a working app.", ar: "المصفوفات والكائنات و{{DOM}} و{{localStorage}} لتحويل البيانات إلى تطبيق يعمل." } },
        { icon: iconDatabase, title: { en: "Live Data & Maps", ar: "بيانات حيّة وخرائط" }, body: { en: "fetch, async/await, live space APIs, Leaflet maps and Chart.js charts.", ar: "{{fetch}} و{{async/await}} وواجهات فضائية حيّة وخرائط {{Leaflet}} ورسوم {{Chart.js}}." } },
        { icon: iconController, title: { en: "Audit & Deploy", ar: "التدقيق والنشر" }, body: { en: "DevTools MCP audits, Lighthouse scores of 90+ and three live sites.", ar: "تدقيقات {{DevTools MCP}} ونتائج {{Lighthouse}} 90 فأكثر وثلاثة مواقع مباشرة." } },
      ],

      stackTitle: { en: "The Tech Stack.", ar: "المنظومة التقنية." },
      stackBody: {
        en: "Modern front-end tools, with AI switched on only after the hand-coded base.",
        ar: "أدوات واجهات أمامية حديثة، ولا يُفعَّل الذكاء الاصطناعي إلا بعد كتابة الأساس يدوياً.",
      },
      stack: [
        { id: "web", logos: [logoHtml, logoCss, logoJs], tint: "bg-accent-soft", title: { en: "HTML, CSS & JavaScript", ar: "{{HTML}} و{{CSS}} و{{JavaScript}}" }, body: { en: "The core of the web, written by hand: semantic structure, responsive layout and interactive logic.", ar: "أساس الويب مكتوباً يدوياً: هيكل دلالي وتخطيط متجاوب ومنطق تفاعلي." } },
        { id: "ai", logos: [logoCursor, logoV0], tint: "bg-[#F1F3F6]", title: { en: "Cursor & v0", ar: "{{Cursor}} و{{v0}}" }, body: { en: "Cursor as editor and tutor, guided by a project rules file, and v0 by Vercel for UI that students review diff by diff.", ar: "{{Cursor}} محرّراً ومعلّماً بتوجيه من ملف قواعد المشروع، و{{v0}} من {{Vercel}} لواجهات يراجعها الطلاب فرقاً بفرق." } },
        { id: "style", logos: [logoTailwind], tint: "bg-primary-soft", title: { en: "Tailwind CSS v4", ar: "{{Tailwind CSS v4}}" }, body: { en: "Utility-first styling for fast, consistent and responsive designs.", ar: "تنسيق قائم على الأصناف المساعدة لتصاميم سريعة ومتّسقة ومتجاوبة." } },
        { id: "ship", logos: [logoChrome, logoLighthouse, logoGithub, logoVercel], tint: "bg-[#FFF4E8]", title: { en: "DevTools, Lighthouse & Deploy", ar: "{{DevTools}} و{{Lighthouse}} والنشر" }, body: { en: "Chrome DevTools and its MCP server for audits, Git and GitHub for history, and Vercel or Cloudflare Pages for live sites.", ar: "{{Chrome DevTools}} وخادم {{MCP}} الخاص به للتدقيق، و{{Git}} و{{GitHub}} للسجلّ، و{{Vercel}} أو {{Cloudflare Pages}} للنشر." } },
      ],

      roadmapTitle: [
        { en: "Three projects.", ar: "ثلاثة مشاريع." },
        { en: "A live dashboard at the end.", ar: "لوحة تحكّم مباشرة في النهاية." },
      ],
      roadmapBody: {
        en: "From a car launch website to a mission-control dashboard with live space data.",
        ar: "من موقع إطلاق سيارة إلى لوحة تحكّم فضائية ببيانات حيّة.",
      },
      roadmapImages: [g9Module01, g9Module02, g9Module03],
      projects: [
        {
          id: "voltdrive",
          name: "VoltDrive",
          icon: CarFront,
          tagline: { en: "Car launch website", ar: "موقع إطلاق سيارة" },
          range: "S1–S4",
          introduces: {
            en: "How the web works, semantic HTML5, Flexbox and Grid, Tailwind CSS v4 and a first live deploy.",
            ar: "كيف يعمل الويب و{{HTML5}} الدلالي و{{Flexbox}} و{{Grid}} و{{Tailwind CSS v4}} وأول نشر مباشر.",
          },
          sessions: [
            {
              n: 1,
              title: { en: "How the Web Works, Cursor Setup & Semantic HTML5", ar: "كيف يعمل الويب وإعداد {{Cursor}} و{{HTML5}} الدلالي" },
              focus: [
                { en: "How browsers, servers and URLs work", ar: "كيف تعمل المتصفّحات والخوادم والروابط" },
                { en: "Semantic landmarks: header, nav, main, section, article, footer", ar: "العناصر الدلالية: {{header}} و{{nav}} و{{main}} و{{section}} و{{article}} و{{footer}}" },
                { en: "Coding with AI turned off", ar: "البرمجة والذكاء الاصطناعي مغلق" },
              ],
              tools: ["Cursor (AI off)", "Chrome"],
              output: { en: "Hand-coded index.html with the launch site's page structure", ar: "ملف {{index.html}} مكتوب يدوياً بهيكل صفحة موقع الإطلاق" },
            },
            {
              n: 2,
              title: { en: "Flexbox, Grid, Comparison Cards & Breakpoints", ar: "{{Flexbox}} و{{Grid}} وبطاقات المقارنة ونقاط التجاوب" },
              focus: [
                { en: "Flexbox and Grid", ar: "{{Flexbox}} و{{Grid}}" },
                { en: "Comparison cards", ar: "بطاقات المقارنة" },
                { en: "Responsive breakpoints", ar: "نقاط التجاوب" },
                { en: "Asking AI to explain code", ar: "طلب شرح الكود من الذكاء الاصطناعي" },
              ],
              tools: ["Cursor (AI tutor)", "Chrome DevTools"],
              output: { en: "Styled lineup cards and a trim comparison table page", ar: "بطاقات طرازات منسّقة وصفحة جدول مقارنة الفئات" },
            },
            {
              n: 3,
              title: { en: "Tailwind CSS v4 & v0 by Vercel", ar: "{{Tailwind CSS v4}} و{{v0}} من {{Vercel}}" },
              focus: [
                { en: "Tailwind CSS v4 utility classes", ar: "أصناف {{Tailwind CSS v4}} المساعدة" },
                { en: "Generating UI with v0", ar: "توليد الواجهات بـ {{v0}}" },
                { en: "Reviewing AI diffs", ar: "مراجعة فروق الذكاء الاصطناعي" },
              ],
              tools: ["Cursor", "Tailwind CSS v4", "v0 by Vercel"],
              output: { en: "Hero section styled with Tailwind, with hover effects added through reviewed diffs", ar: "قسم رئيسي منسّق بـ {{Tailwind}} مع تأثيرات تمرير أُضيفت عبر فروق مُراجَعة" },
            },
            {
              n: 4,
              title: { en: "Device Audit & First Live Deploy", ar: "تدقيق الأجهزة وأول نشر مباشر" },
              focus: [
                { en: "Phone, tablet and desktop testing", ar: "الاختبار على الهاتف والجهاز اللوحي والحاسوب" },
                { en: "Fixing layout overflow", ar: "إصلاح تجاوز التخطيط" },
                { en: "Git, GitHub and deploying", ar: "{{Git}} و{{GitHub}} والنشر" },
              ],
              tools: ["Chrome DevTools", "Git", "GitHub", "Vercel or Cloudflare Pages"],
              output: { en: "Responsive multi-page launch site with a Book a Test Drive page, live on the web", ar: "موقع إطلاق متجاوب متعدّد الصفحات مع صفحة حجز تجربة قيادة، منشور على الويب" },
            },
          ],
        },
        {
          id: "boardflow",
          name: "BoardFlow",
          icon: KanbanSquare,
          tagline: { en: "Kanban task board", ar: "لوحة مهام {{Kanban}}" },
          range: "S5–S8",
          introduces: {
            en: "JavaScript arrays and objects, the DOM, localStorage, a first AI rules file and DevTools MCP audits.",
            ar: "مصفوفات وكائنات {{JavaScript}} و{{DOM}} و{{localStorage}} وأول ملف قواعد للذكاء الاصطناعي وتدقيقات {{DevTools MCP}}.",
          },
          sessions: [
            {
              n: 5,
              title: { en: "JavaScript Task Data: Arrays, Objects & Cards", ar: "بيانات المهام في {{JavaScript}}: المصفوفات والكائنات والبطاقات" },
              focus: [
                { en: "JavaScript arrays and objects", ar: "مصفوفات وكائنات {{JavaScript}}" },
                { en: "Creating cards from data with the DOM", ar: "إنشاء البطاقات من البيانات عبر {{DOM}}" },
              ],
              tools: ["Cursor (AI off)", "Chrome"],
              output: { en: "Board that renders tasks from an array of objects as cards", ar: "لوحة تعرض المهام من مصفوفة كائنات على شكل بطاقات" },
            },
            {
              n: 6,
              title: { en: "Moving Cards, Due Dates & Live Search", ar: "نقل البطاقات وتواريخ التسليم والبحث المباشر" },
              focus: [
                { en: "Moving cards between columns", ar: "نقل البطاقات بين الأعمدة" },
                { en: "Due dates", ar: "تواريخ التسليم" },
                { en: "Live search", ar: "البحث المباشر" },
                { en: "AI adds filters and counters", ar: "الذكاء الاصطناعي يضيف الفلاتر والعدّادات" },
              ],
              tools: ["Cursor", "Chrome"],
              output: { en: "Working To-Do, In Progress and Done columns with search and counters", ar: "أعمدة \"للتنفيذ\" و\"قيد التنفيذ\" و\"تمّ\" تعمل مع البحث والعدّادات" },
            },
            {
              n: 7,
              title: { en: "localStorage & the First AI Rules File", ar: "{{localStorage}} وأول ملف قواعد للذكاء الاصطناعي" },
              focus: [
                { en: "localStorage save and load", ar: "الحفظ والتحميل عبر {{localStorage}}" },
                { en: "Writing project rules that guide the AI", ar: "كتابة قواعد مشروع توجّه الذكاء الاصطناعي" },
              ],
              tools: ["Cursor (rules file)", "Chrome"],
              output: { en: "Board that remembers tasks after refresh, plus the project's first AI rules file", ar: "لوحة تتذكّر المهام بعد التحديث، مع أول ملف قواعد للذكاء الاصطناعي في المشروع" },
            },
            {
              n: 8,
              title: { en: "Chrome DevTools MCP Audit & Empty States", ar: "تدقيق {{Chrome DevTools MCP}} والحالات الفارغة" },
              focus: [
                { en: "Console errors", ar: "أخطاء وحدة التحكّم" },
                { en: "DOM performance", ar: "أداء {{DOM}}" },
                { en: "Empty states", ar: "الحالات الفارغة" },
                { en: "Reviewing every AI change", ar: "مراجعة كل تغيير من الذكاء الاصطناعي" },
              ],
              tools: ["Cursor", "Chrome DevTools MCP"],
              output: { en: "Audited board with priority tags and modals", ar: "لوحة مُدقَّقة بوسوم أولوية ونوافذ منبثقة" },
            },
          ],
        },
        {
          id: "spacetrack",
          name: "SpaceTrack",
          icon: Satellite,
          tagline: { en: "Live mission-control dashboard", ar: "لوحة تحكّم فضائية مباشرة" },
          range: "S9–S12",
          introduces: {
            en: "fetch and async/await, live space APIs, Leaflet maps, Chart.js and a Lighthouse-audited deploy.",
            ar: "{{fetch}} و{{async/await}} وواجهات {{API}} فضائية حيّة وخرائط {{Leaflet}} و{{Chart.js}} ونشر مُدقَّق بـ {{Lighthouse}}.",
          },
          sessions: [
            {
              n: 9,
              title: { en: "fetch, async/await & Live Space APIs", ar: "{{fetch}} و{{async/await}} وواجهات {{API}} فضائية حيّة" },
              focus: [
                { en: "fetch, async/await and JSON", ar: "{{fetch}} و{{async/await}} و{{JSON}}" },
                { en: "Polling politely", ar: "الاستعلام الدوري بأدب" },
                { en: "Handling offline errors with try/catch", ar: "معالجة أخطاء انقطاع الاتصال بـ {{try/catch}}" },
              ],
              tools: ["Cursor", "Chrome", "ISS position API", "Spaceflight news API"],
              output: { en: "Page that shows the ISS position and space news from live APIs", ar: "صفحة تعرض موقع محطة الفضاء الدولية وأخبار الفضاء من واجهات حيّة" },
            },
            {
              n: 10,
              title: { en: "Leaflet Map, Chart.js & Loading Skeletons", ar: "خريطة {{Leaflet}} و{{Chart.js}} وهياكل التحميل" },
              focus: [
                { en: "Leaflet maps and markers", ar: "خرائط {{Leaflet}} وعلاماتها" },
                { en: "Chart.js charts", ar: "رسوم {{Chart.js}}" },
                { en: "Loading skeletons", ar: "هياكل التحميل" },
              ],
              tools: ["Cursor", "Leaflet", "Chart.js"],
              output: { en: "Mission-control dashboard with a live orbit map and stats chart", ar: "لوحة تحكّم بخريطة مدار مباشرة ورسم للإحصاءات" },
            },
            {
              n: 11,
              title: { en: "Lighthouse Audit & Production Deploy", ar: "تدقيق {{Lighthouse}} والنشر الإنتاجي" },
              focus: [
                { en: "Lighthouse performance and accessibility, aiming for 90+", ar: "أداء {{Lighthouse}} وإمكانية الوصول، بهدف 90 فأكثر" },
                { en: "Production deploy", ar: "النشر الإنتاجي" },
                { en: "QR codes", ar: "رموز {{QR}}" },
              ],
              tools: ["Lighthouse", "Chrome DevTools MCP", "Vercel or Cloudflare Pages"],
              output: { en: "Live, audited dashboard with a QR code", ar: "لوحة مباشرة مُدقَّقة مع رمز {{QR}}" },
            },
            {
              n: 12,
              title: { en: "Parent Meeting 1: Front-End Architect Showcase", ar: "لقاء أولياء الأمور 1: عرض مهندس الواجهات" },
              focus: [
                { en: "Presenting a live demo", ar: "تقديم عرض مباشر" },
                { en: "Explaining Git history: human base versus AI scale", ar: "شرح سجلّ {{Git}}: أساس الطالب مقابل توسيع الذكاء الاصطناعي" },
              ],
              tools: ["Live sites", "GitHub", "QR codes"],
              output: { en: "Live demo for parents", ar: "عرض مباشر لأولياء الأمور" },
            },
          ],
        },
      ],

      skillsTitle: { en: "More than just websites.", ar: "أكثر من مجرّد مواقع." },
      skillsBody: {
        en: "Every student leaves with real front-end skills and the judgment to direct AI instead of following it.",
        ar: "يغادر كل طالب بمهارات واجهات أمامية حقيقية وحكمة توجيه الذكاء الاصطناعي بدلاً من اتّباعه.",
      },
      techSkills: [
        { icon: iconSyntax, title: { en: "Semantic HTML & CSS", ar: "{{HTML}} و{{CSS}} الدلاليان" }, body: { en: "Landmarks, Flexbox, Grid and Tailwind CSS v4, tested on phone, tablet and desktop.", ar: "العناصر الدلالية و{{Flexbox}} و{{Grid}} و{{Tailwind CSS v4}}، مُختبَرة على الهاتف والجهاز اللوحي والحاسوب." } },
        { icon: iconGame, title: { en: "JavaScript & the DOM", ar: "{{JavaScript}} و{{DOM}}" }, body: { en: "Arrays, objects, events, search and localStorage.", ar: "المصفوفات والكائنات والأحداث والبحث و{{localStorage}}." } },
        { icon: iconLogic, title: { en: "Live Data & Visualization", ar: "البيانات الحيّة وتمثيلها" }, body: { en: "fetch, async/await, polling, maps and charts with loading and offline states.", ar: "{{fetch}} و{{async/await}} والاستعلام الدوري والخرائط والرسوم مع حالات التحميل وانقطاع الاتصال." } },
        { icon: iconDebug, title: { en: "Auditing & Deploying", ar: "التدقيق والنشر" }, body: { en: "DevTools MCP, Lighthouse 90+, Git and live deploys.", ar: "{{DevTools MCP}} و{{Lighthouse}} 90 فأكثر و{{Git}} والنشر المباشر." } },
      ],
      softSkills: [
        { icon: iconCreative, title: { en: "Thinking Before Prompting", ar: "التفكير قبل كتابة الأمر" }, body: { en: "Building the structure by hand first, so AI output can be judged rather than trusted.", ar: "بناء الهيكل يدوياً أولاً، ليُحكَم على ناتج الذكاء الاصطناعي بدلاً من الوثوق به." } },
        { icon: iconResilience, title: { en: "Writing Rules for AI", ar: "كتابة قواعد للذكاء الاصطناعي" }, body: { en: "Turning a project's standards into a rules file the AI has to follow.", ar: "تحويل معايير المشروع إلى ملف قواعد يلتزم به الذكاء الاصطناعي." } },
        { icon: iconPortfolio, title: { en: "Attention to the User", ar: "الاهتمام بالمستخدم" }, body: { en: "Empty states, loading skeletons and accessibility scores, not just features.", ar: "الحالات الفارغة وهياكل التحميل ونتائج إمكانية الوصول، لا الميزات فقط." } },
        { icon: iconPitch, title: { en: "Explaining the Work", ar: "شرح العمل" }, body: { en: "Walking parents through a live site and the Git history behind it.", ar: "اصطحاب أولياء الأمور في جولة داخل موقع مباشر وسجلّ {{Git}} الذي يقف خلفه." } },
      ],

      capstoneTitle: [
        { en: "The Final Project", ar: "المشروع النهائي" },
        { en: "SpaceTrack, Live.", ar: "{{SpaceTrack}} مباشرةً." },
      ],
      capstoneBody: {
        en: "The semester ends with a live, audited dashboard and a showcase where students explain how they built it.",
        ar: "ينتهي الفصل بلوحة تحكّم مباشرة ومُدقَّقة وعرض يشرح فيه الطلاب كيف بنوها.",
      },
      capstone: [
        {
          id: "p1",
          title: { en: "SpaceTrack Mission Control", ar: "لوحة تحكّم {{SpaceTrack}}" },
          intro: {
            en: "A dashboard that follows the International Space Station on a live map, charts mission stats and shows the latest spaceflight news.",
            ar: "لوحة تتبع محطة الفضاء الدولية على خريطة مباشرة، وترسم إحصاءات المهمّات، وتعرض آخر أخبار رحلات الفضاء.",
          },
          bullets: [
            { en: "Live APIs: fetch, async/await and polite polling with offline handling.", ar: "واجهات حيّة: {{fetch}} و{{async/await}} واستعلام دوري مهذّب مع معالجة الانقطاع." },
            { en: "Maps & Charts: A Leaflet orbit map and Chart.js stats with loading skeletons.", ar: "خرائط ورسوم: خريطة مدار بـ {{Leaflet}} وإحصاءات بـ {{Chart.js}} مع هياكل تحميل." },
            { en: "Audited Deploy: Lighthouse 90+ and a live URL shared by QR code.", ar: "نشر مُدقَّق: {{Lighthouse}} 90 فأكثر ورابط مباشر يُشارَك برمز {{QR}}." },
          ],
          image: spaceTrackLive,
          alt: "SpaceTrack tracking the ISS live on a map, with altitude chart and news",
        },
        {
          id: "p2",
          title: { en: "Front-End Architect Showcase", ar: "عرض مهندس الواجهات" },
          intro: {
            en: "In Parent Meeting 1, students demo VoltDrive, BoardFlow and SpaceTrack live and use their Git history to show the human base and the AI scale.",
            ar: "في لقاء أولياء الأمور الأول، يعرض الطلاب {{VoltDrive}} و{{BoardFlow}} و{{SpaceTrack}} مباشرة، ويستخدمون سجلّ {{Git}} لإظهار أساس الطالب وتوسيع الذكاء الاصطناعي.",
          },
          bullets: [
            { en: "Three Live Sites: Each with its own repository.", ar: "ثلاثة مواقع مباشرة: لكلٍّ منها مستودعه الخاص." },
            { en: "Honest Git History: What the student wrote and what AI added.", ar: "سجلّ {{Git}} صادق: ما كتبه الطالب وما أضافه الذكاء الاصطناعي." },
          ],
          image: showcaseM1,
          alt: "VoltDrive and BoardFlow running in the browser",
        },
      ],
    },
    {
      hash: "module-2",
      moduleName: { en: "Full-Stack & AI", ar: "تطوير شامل وذكاء اصطناعي" },
      title: [
        { en: "Build your own backend", ar: "ابنِ خادمك الخاص" },
        { en: "with real security and AI.", ar: "بأمان حقيقي وذكاء اصطناعي." },
      ],
      body: {
        en: "Students write their own APIs in Node.js and Express, store data in MongoDB Atlas, hand-code secure logins, try to hack their own app, and run AI safely from the server. The semester ends with a real product launch for parents.",
        ar: "يكتب الطلاب واجهات {{API}} خاصّة بهم بـ {{Node.js}} و{{Express}}، ويخزّنون البيانات في {{MongoDB Atlas}}، ويكتبون تسجيل دخول آمناً بأيديهم، ويحاولون اختراق تطبيقهم، ويشغّلون الذكاء الاصطناعي بأمان من الخادم. ينتهي الفصل بإطلاق منتج حقيقي أمام أولياء الأمور.",
      },
      stats: [
        { en: "3 projects · 12 sessions", ar: "3 مشاريع · 12 حصّة" },
        { en: "Full-stack launch", ar: "إطلاق منتج شامل" },
      ],
      heroImage: heroM2,
      heroAlt: "SpotCheck API: seeding the database in Cursor, then the live API returning study spots",
      badge: {
        label: { en: "Final Project", ar: "المشروع النهائي" },
        title: { en: "PitchLab AI — Startup Validator", ar: "{{PitchLab AI}} — مقيّم الأفكار الناشئة" },
      },

      outcomesTitle: [
        { en: "Four Learning Outcomes.", ar: "أربع نتائج تعلّم." },
        { en: "One full-stack developer.", ar: "مطوّر شامل." },
      ],
      outcomesBody: {
        en: "Everything behind the screen: servers, databases, security and AI.",
        ar: "كل ما يقف خلف الشاشة: الخوادم وقواعد البيانات والأمان والذكاء الاصطناعي.",
      },
      outcomes: [
        { icon: iconCodeXml, title: { en: "Design Real APIs", ar: "تصميم واجهات {{API}} حقيقية" }, body: { en: "Node.js and Express routes with validation and error handling.", ar: "مسارات {{Node.js}} و{{Express}} مع التحقّق ومعالجة الأخطاء." } },
        { icon: iconBrick, title: { en: "Work with Databases", ar: "العمل مع قواعد البيانات" }, body: { en: "MongoDB Atlas models, query filters and safe, read-only AI access.", ar: "نماذج {{MongoDB Atlas}} وفلاتر الاستعلام ووصول آمن للقراءة فقط للذكاء الاصطناعي." } },
        { icon: iconDatabase, title: { en: "Secure Your App", ar: "أمّن تطبيقك" }, body: { en: "bcrypt, JWT and role guards, then a lab where students attack and patch their own app.", ar: "{{bcrypt}} و{{JWT}} وحماية الأدوار، ثم مختبر يهاجم فيه الطلاب تطبيقهم ويسدّون ثغراته." } },
        { icon: iconController, title: { en: "Run AI from the Server", ar: "شغّل الذكاء الاصطناعي من الخادم" }, body: { en: "Keys in .env, strict JSON schemas, rate limits, logging and browser tests.", ar: "مفاتيح في {{.env}} ومخطّطات {{JSON}} صارمة وتحديد للمعدّل وتسجيل واختبارات متصفّح." } },
      ],

      stackTitle: { en: "The Tech Stack.", ar: "المنظومة التقنية." },
      stackBody: {
        en: "The backend tools behind real web products.",
        ar: "أدوات الخادم التي تقف خلف منتجات الويب الحقيقية.",
      },
      stack: [
        { id: "node", logos: [logoNode, logoExpress], tint: "bg-[#EEF6EA]", title: { en: "Node.js & Express", ar: "{{Node.js}} و{{Express}}" }, body: { en: "Hand-coded API routes for every backend, tested request by request in Postman.", ar: "مسارات {{API}} مكتوبة يدوياً لكل خادم، تُختبَر طلباً بطلب في {{Postman}}." } },
        { id: "mongo", logos: [logoMongo, logoPostman], tint: "bg-primary-soft", title: { en: "MongoDB Atlas & Postman", ar: "{{MongoDB Atlas}} و{{Postman}}" }, body: { en: "A cloud database with Mongoose models and filters, plus Postman for testing and the security lab.", ar: "قاعدة بيانات سحابية بنماذج {{Mongoose}} وفلاتر، مع {{Postman}} للاختبار ولمختبر الأمان." } },
        { id: "security", logos: [logoJwt, logoZod], tint: "bg-[#F3F0FA]", title: { en: "JWT, bcrypt & Zod", ar: "{{JWT}} و{{bcrypt}} و{{Zod}}" }, body: { en: "Hashed passwords, signed tokens, role guards and strict validation of every request and AI reply.", ar: "كلمات مرور مشفّرة و{{Tokens}} موقَّعة وحماية الأدوار وتحقّق صارم من كل طلب ومن كل ردّ للذكاء الاصطناعي." } },
        { id: "ai", logos: [logoGemini, logoRender, logoVercel], tint: "bg-accent-soft", title: { en: "Gemini API & Deploy", ar: "{{Gemini API}} والنشر" }, body: { en: "AI called from the server with keys in .env, deployed on Render and Vercel.", ar: "ذكاء اصطناعي يُستدعى من الخادم مع حفظ المفاتيح في {{.env}}، منشور على {{Render}} و{{Vercel}}." } },
      ],

      roadmapTitle: [
        { en: "Three builds.", ar: "ثلاثة مشاريع." },
        { en: "A real product launch at the end.", ar: "إطلاق منتج حقيقي في النهاية." },
      ],
      roadmapBody: {
        en: "From a study-spot API to an AI startup validator that real users try live.",
        ar: "من واجهة {{API}} لأماكن المذاكرة إلى مقيّم أفكار ناشئة بالذكاء الاصطناعي يجرّبه مستخدمون حقيقيون.",
      },
      roadmapImages: [g9M2Module02, g9M2Module01, g9M2Module03],
      projects: [
        {
          id: "spotcheck",
          name: "SpotCheck API",
          icon: MapPin,
          tagline: { en: "Study-spot finder API", ar: "واجهة {{API}} للعثور على أماكن المذاكرة" },
          range: "S1–S3",
          introduces: {
            en: "Node.js and Express routes, MongoDB Atlas, query filters, Zod validation and a live backend.",
            ar: "مسارات {{Node.js}} و{{Express}} و{{MongoDB Atlas}} وفلاتر الاستعلام والتحقّق بـ {{Zod}} وخادم مباشر.",
          },
          sessions: [
            {
              n: 1,
              title: { en: "Node.js & Express: GET, POST, PATCH & DELETE Routes", ar: "{{Node.js}} و{{Express}}: مسارات {{GET}} و{{POST}} و{{PATCH}} و{{DELETE}}" },
              focus: [
                { en: "Node.js and Express", ar: "{{Node.js}} و{{Express}}" },
                { en: "GET, POST, PATCH and DELETE routes", ar: "مسارات {{GET}} و{{POST}} و{{PATCH}} و{{DELETE}}" },
                { en: "Testing requests", ar: "اختبار الطلبات" },
              ],
              tools: ["Node.js 26", "Express", "Postman"],
              output: { en: "Hand-coded API with all four route types, tested request by request", ar: "واجهة {{API}} مكتوبة يدوياً بأنواع المسارات الأربعة، مُختبَرة طلباً بطلب" },
            },
            {
              n: 2,
              title: { en: "MongoDB Atlas, the Spot Model, Query Filters & MongoDB MCP", ar: "{{MongoDB Atlas}} ونموذج {{Spot}} وفلاتر الاستعلام و{{MongoDB MCP}}" },
              focus: [
                { en: "MongoDB Atlas and Mongoose models", ar: "{{MongoDB Atlas}} ونماذج {{Mongoose}}" },
                { en: "Query filters like ?minWifi=50&noise=quiet", ar: "فلاتر استعلام مثل {{?minWifi=50&noise=quiet}}" },
                { en: "Inspecting data safely", ar: "فحص البيانات بأمان" },
              ],
              tools: ["MongoDB Atlas", "Mongoose", "MongoDB MCP (read-only)"],
              output: { en: "API connected to a cloud database with filterable study spots", ar: "واجهة {{API}} متّصلة بقاعدة بيانات سحابية مع أماكن مذاكرة قابلة للتصفية" },
            },
            {
              n: 3,
              title: { en: "Zod Validation, Error Middleware & Live Deploy", ar: "التحقّق بـ {{Zod}} و{{Middleware}} الأخطاء والنشر المباشر" },
              focus: [
                { en: "Zod validation", ar: "التحقّق بـ {{Zod}}" },
                { en: "Error middleware", ar: "{{Middleware}} لمعالجة الأخطاء" },
                { en: "Deploying a backend", ar: "نشر الخادم" },
              ],
              tools: ["Zod", "Render"],
              output: { en: "Validated, live API, with a Review model as a stretch goal", ar: "واجهة {{API}} مباشرة متحقَّق منها، مع نموذج للتقييمات كهدف إضافي" },
            },
          ],
        },
        {
          id: "passgate",
          name: "PassGate",
          icon: Ticket,
          tagline: { en: "Event ticketing with QR passes", ar: "حجز تذاكر الفعاليات ببطاقات {{QR}}" },
          range: "S4–S6",
          introduces: {
            en: "Registration and login with bcrypt and JWT, role guards, CORS, seat booking and a hack-your-own-app security lab.",
            ar: "التسجيل وتسجيل الدخول بـ {{bcrypt}} و{{JWT}} وحماية الأدوار و{{CORS}} وحجز المقاعد ومختبر أمان لاختراق تطبيقك.",
          },
          sessions: [
            {
              n: 4,
              title: { en: "Registration & Login: bcrypt, JWT & Role Guards", ar: "التسجيل وتسجيل الدخول: {{bcrypt}} و{{JWT}} وحماية الأدوار" },
              focus: [
                { en: "Registration and login", ar: "التسجيل وتسجيل الدخول" },
                { en: "Password hashing with bcrypt", ar: "تشفير كلمات المرور بـ {{bcrypt}}" },
                { en: "JWT", ar: "{{JWT}}" },
                { en: "Role guards", ar: "حماية الأدوار" },
              ],
              tools: ["Cursor (AI off)", "bcrypt", "JWT", "Postman"],
              output: { en: "Hand-written auth with requireRole('organizer')", ar: "نظام تسجيل دخول مكتوب يدوياً مع {{requireRole('organizer')}}" },
            },
            {
              n: 5,
              title: { en: "Connecting the Front End: CORS, Seat Reservation & QR Passes", ar: "ربط الواجهة الأمامية: {{CORS}} وحجز المقاعد وبطاقات {{QR}}" },
              focus: [
                { en: "CORS", ar: "{{CORS}}" },
                { en: "Connecting a front end to an API", ar: "ربط الواجهة الأمامية بواجهة {{API}}" },
                { en: "Seat reservation and QR passes", ar: "حجز المقاعد وبطاقات {{QR}}" },
              ],
              tools: ["Cursor", "Express", "QR code library"],
              output: { en: "Ticketing site with seat booking, QR passes and an organizer dashboard", ar: "موقع تذاكر بحجز المقاعد وبطاقات {{QR}} ولوحة تحكّم للمنظّم" },
            },
            {
              n: 6,
              title: { en: "Hack Your Own App Security Lab", ar: "مختبر الأمان: اخترق تطبيقك" },
              focus: [
                { en: "Finding and patching security flaws", ar: "إيجاد الثغرات الأمنية وسدّها" },
                { en: "Reading other people's passes", ar: "قراءة بطاقات الآخرين" },
                { en: "Negative seats and role escalation", ar: "المقاعد السالبة وتصعيد الصلاحيات" },
              ],
              tools: ["Postman", "Chrome DevTools"],
              output: { en: "Patched app with each flaw tested and fixed", ar: "تطبيق مُرقَّع مع اختبار كل ثغرة وإصلاحها" },
            },
          ],
        },
        {
          id: "pitchlab",
          name: "PitchLab AI",
          icon: Lightbulb,
          tagline: { en: "AI startup pitch validator", ar: "مقيّم أفكار الشركات الناشئة بالذكاء الاصطناعي" },
          range: "S7–S12",
          introduces: {
            en: "A server-side AI proxy, prompt engineering, strict JSON schemas, rate limiting, logging and browser tests.",
            ar: "وسيط ذكاء اصطناعي من جهة الخادم وهندسة الأوامر ومخطّطات {{JSON}} صارمة وتحديد معدّل الطلبات والتسجيل واختبارات المتصفّح.",
          },
          sessions: [
            {
              n: 7,
              title: { en: "Server-Side AI Proxy & Saving Pitch Versions", ar: "وسيط ذكاء اصطناعي من جهة الخادم وحفظ نسخ العرض" },
              focus: [
                { en: "Calling an AI model from the server", ar: "استدعاء نموذج ذكاء اصطناعي من الخادم" },
                { en: "Keeping API keys in .env", ar: "حفظ مفاتيح {{API}} في {{.env}}" },
                { en: "Saving versions in MongoDB", ar: "حفظ النسخ في {{MongoDB}}" },
              ],
              tools: ["Express", "Gemini or OpenRouter API", "MongoDB"],
              output: { en: "Server-side AI endpoint that saves each pitch version", ar: "نقطة ذكاء اصطناعي على الخادم تحفظ كل نسخة من العرض" },
            },
            {
              n: 8,
              title: { en: "Prompt Engineering & Strict JSON Schema Validation", ar: "هندسة الأوامر والتحقّق الصارم بمخطّطات {{JSON}}" },
              focus: [
                { en: "Prompt engineering", ar: "هندسة الأوامر" },
                { en: "Strict JSON schemas", ar: "مخطّطات {{JSON}} صارمة" },
                { en: "Rendering AI output safely", ar: "عرض ناتج الذكاء الاصطناعي بأمان" },
              ],
              tools: ["Cursor", "Zod"],
              output: { en: "Scorecard and SWOT cards built from validated AI output", ar: "بطاقة تقييم وبطاقات {{SWOT}} مبنية من ناتج ذكاء اصطناعي متحقَّق منه" },
            },
            {
              n: 9,
              title: { en: "Rate Limiting, Token & Latency Logging & Browser Tests", ar: "تحديد المعدّل وتسجيل {{Tokens}} وزمن الاستجابة واختبارات المتصفّح" },
              focus: [
                { en: "Rate limiting", ar: "تحديد معدّل الطلبات" },
                { en: "Token and latency logging", ar: "تسجيل {{Tokens}} وزمن الاستجابة" },
                { en: "Automated browser tests", ar: "اختبارات متصفّح آلية" },
              ],
              tools: ["express-rate-limit", "Playwright or Chrome DevTools MCP"],
              output: { en: "Rate-limited, logged API with automated tests", ar: "واجهة {{API}} محدودة المعدّل ومُسجَّلة مع اختبارات آلية" },
            },
            {
              n: 10,
              title: { en: "Reliability Audit & Production Deploy", ar: "تدقيق الموثوقية والنشر الإنتاجي" },
              focus: [
                { en: "Documenting test cases", ar: "توثيق حالات الاختبار" },
                { en: "Full-stack production deploy", ar: "نشر إنتاجي شامل" },
              ],
              tools: ["Vercel", "Render", "MongoDB Atlas", "API_TEST_CASES.md"],
              output: { en: "Live AI startup validator and API_TEST_CASES.md", ar: "مقيّم أفكار ناشئة مباشر وملف {{API_TEST_CASES.md}}" },
            },
            {
              n: 11,
              title: { en: "Developer Portfolio Hub", ar: "مركز أعمال المطوّر" },
              focus: [{ en: "Presenting work with live URLs, repos and architecture diagrams", ar: "تقديم العمل بروابط مباشرة ومستودعات ومخطّطات بنية" }],
              tools: ["Cursor", "GitHub", "Hosting"],
              output: { en: "Developer portfolio site linking all six live builds", ar: "موقع أعمال للمطوّر يربط المشاريع الستّة المباشرة" },
            },
            {
              n: 12,
              title: { en: "Parent Meeting 2: Full-Stack Product Launch", ar: "لقاء أولياء الأمور 2: إطلاق منتج شامل" },
              focus: [{ en: "Running a live product launch for real users", ar: "إدارة إطلاق منتج مباشر لمستخدمين حقيقيين" }],
              tools: ["All six live builds", "QR codes"],
              output: { en: "Parents scan, create accounts, book seats and try the live AI", ar: "يمسح أولياء الأمور الرموز وينشئون حسابات ويحجزون مقاعد ويجرّبون الذكاء الاصطناعي مباشرة" },
            },
          ],
        },
      ],

      skillsTitle: { en: "More than just code.", ar: "أكثر من مجرّد كود." },
      skillsBody: {
        en: "Every student leaves able to build, secure and launch a full-stack product.",
        ar: "يغادر كل طالب قادراً على بناء منتج شامل وتأمينه وإطلاقه.",
      },
      techSkills: [
        { icon: iconSyntax, title: { en: "API Design", ar: "تصميم واجهات {{API}}" }, body: { en: "REST routes, query filters, validation and error middleware in Express.", ar: "مسارات {{REST}} وفلاتر الاستعلام والتحقّق و{{Middleware}} الأخطاء في {{Express}}." } },
        { icon: iconGame, title: { en: "Databases", ar: "قواعد البيانات" }, body: { en: "MongoDB Atlas models and queries, inspected safely with a read-only MCP.", ar: "نماذج واستعلامات {{MongoDB Atlas}}، تُفحَص بأمان عبر {{MCP}} للقراءة فقط." } },
        { icon: iconLogic, title: { en: "Authentication & Security", ar: "المصادقة والأمان" }, body: { en: "bcrypt, JWT, role guards, CORS and patching real flaws.", ar: "{{bcrypt}} و{{JWT}} وحماية الأدوار و{{CORS}} وسدّ ثغرات حقيقية." } },
        { icon: iconDebug, title: { en: "AI Platforms", ar: "منصّات الذكاء الاصطناعي" }, body: { en: "Server-side AI with strict schemas, rate limits, token logging and tests.", ar: "ذكاء اصطناعي من جهة الخادم بمخطّطات صارمة وتحديد للمعدّل وتسجيل {{Tokens}} واختبارات." } },
      ],
      softSkills: [
        { icon: iconCreative, title: { en: "Security Mindset", ar: "عقلية أمنية" }, body: { en: "Thinking like an attacker to protect real users.", ar: "التفكير كمهاجم لحماية مستخدمين حقيقيين." } },
        { icon: iconResilience, title: { en: "Systems Thinking", ar: "التفكير المنظومي" }, body: { en: "Seeing how front end, API, database and AI fit together.", ar: "رؤية كيف تتكامل الواجهة الأمامية والـ {{API}} وقاعدة البيانات والذكاء الاصطناعي." } },
        { icon: iconPortfolio, title: { en: "Product Judgment", ar: "حسّ المنتج" }, body: { en: "Designing an AI validator that gives useful, honest feedback.", ar: "تصميم مقيّم بالذكاء الاصطناعي يقدّم ملاحظات مفيدة وصادقة." } },
        { icon: iconPitch, title: { en: "Launching to Real Users", ar: "الإطلاق لمستخدمين حقيقيين" }, body: { en: "Running a live launch where parents sign up and use the product.", ar: "إدارة إطلاق مباشر يسجّل فيه أولياء الأمور ويستخدمون المنتج." } },
      ],

      capstoneTitle: [
        { en: "The Graduation Project", ar: "مشروع التخرّج" },
        { en: "A Full-Stack Launch.", ar: "إطلاق منتج شامل." },
      ],
      capstoneBody: {
        en: "Students finish the year by launching a secure, AI-powered product that parents use live.",
        ar: "ينهي الطلاب العام بإطلاق منتج آمن يعمل بالذكاء الاصطناعي يستخدمه أولياء الأمور مباشرة.",
      },
      capstone: [
        {
          id: "p1",
          title: { en: "PitchLab AI Startup Validator", ar: "مقيّم الأفكار الناشئة {{PitchLab AI}}" },
          intro: {
            en: "Users submit a startup idea and get a scorecard and SWOT analysis from an AI that runs safely on the student's own server.",
            ar: "يقدّم المستخدمون فكرة شركة ناشئة ويحصلون على بطاقة تقييم وتحليل {{SWOT}} من ذكاء اصطناعي يعمل بأمان على خادم الطالب.",
          },
          bullets: [
            { en: "Server-Side AI: API keys never reach the browser.", ar: "ذكاء اصطناعي من جهة الخادم: مفاتيح {{API}} لا تصل إلى المتصفّح أبداً." },
            { en: "Strict Schemas: Zod-validated JSON turned into scorecards and SWOT cards.", ar: "مخطّطات صارمة: {{JSON}} متحقَّق منه بـ {{Zod}} يتحوّل إلى بطاقات تقييم و{{SWOT}}." },
            { en: "Reliability: Rate limits, token and latency logs, and browser tests.", ar: "الموثوقية: تحديد المعدّل وتسجيل {{Tokens}} وزمن الاستجابة واختبارات المتصفّح." },
          ],
          mockProject: "pitchlab",
          alt: "PitchLab AI scorecard",
        },
        {
          id: "p2",
          title: { en: "Full-Stack Product Launch", ar: "إطلاق منتج شامل" },
          intro: {
            en: "In Parent Meeting 2, parents scan a QR code, create accounts, book seats in PassGate and try PitchLab AI live, while students present a portfolio hub linking all six builds.",
            ar: "في لقاء أولياء الأمور الثاني، يمسح أولياء الأمور رمز {{QR}} وينشئون حسابات ويحجزون مقاعد في {{PassGate}} ويجرّبون {{PitchLab AI}} مباشرة، بينما يعرض الطلاب مركز أعمال يربط المشاريع الستّة.",
          },
          bullets: [
            { en: "Six Live Builds: Three front ends and three full-stack apps.", ar: "ستّة مشاريع مباشرة: ثلاث واجهات أمامية وثلاثة تطبيقات شاملة." },
            { en: "Developer Portfolio: Live URLs, repositories and architecture diagrams.", ar: "ملف أعمال المطوّر: روابط مباشرة ومستودعات ومخطّطات بنية." },
          ],
          image: showcaseM2,
          alt: "PassGate: logging in, reserving seats, a QR ticket and the organizer dashboard",
        },
      ],
    },
  ],
};

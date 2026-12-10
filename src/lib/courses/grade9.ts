// Grade 9 — AI-Accelerated Web Development (Course V2, 2026).
// Source: "Grade 9 Web Course V2 2026 Session Map".

import { CarFront, KanbanSquare, Lightbulb, MapPin, Satellite, Ticket } from "lucide-react";
import type { Course } from "./types";

export const GRADE_9: Course = {
  grade: 9,
  pdfName: "grade-9-ai-accelerated-web-development.pdf",
  courseName: { en: "AI-Accelerated Web Development", ar: "تطوير الويب المسرَّع بالذكاء الاصطناعي" },
  frame: "browser",
  loop: {
    title: { en: "Hand-code the base. Scale with AI. Audit it all.", ar: "اكتب الأساس بيدك. وسّع بالذكاء الاصطناعي. وراجع كل شيء." },
    body: {
      en: "Each new project starts in Cursor with AI turned off. Once the structure is the student's own, AI scales it under a project rules file, and every change is reviewed before it goes live.",
      ar: "يبدأ كل مشروع جديد في {{Cursor}} والذكاء الاصطناعي مغلق. وبعد أن يصبح الهيكل من صنع الطالب، يوسّعه الذكاء الاصطناعي وفق ملف قواعد للمشروع، وتُراجَع كل التغييرات قبل نشرها.",
    },
    steps: [
      {
        title: { en: "AI off", ar: "الذكاء الاصطناعي مغلق" },
        body: { en: "Semantic HTML, JavaScript data and the first auth routes are written by hand.", ar: "تُكتب صفحات {{HTML}} الدلالية وبيانات {{JavaScript}} وأول مسارات تسجيل الدخول يدوياً." },
      },
      {
        title: { en: "AI on, with rules", ar: "الذكاء الاصطناعي يعمل بقواعد" },
        body: { en: "Cursor, v0 and MCP tools add features, guided by the project's own AI rules file.", ar: "يضيف {{Cursor}} و{{v0}} وأدوات {{MCP}} الميزات، بتوجيه من ملف قواعد الذكاء الاصطناعي الخاص بالمشروع." },
      },
      {
        title: { en: "Audit and ship", ar: "راجِع وأطلِق" },
        body: { en: "DevTools, Lighthouse, security labs and browser tests before every deploy.", ar: "{{DevTools}} و{{Lighthouse}} ومختبرات الأمان واختبارات المتصفّح قبل كل نشر." },
      },
    ],
  },
  semesters: [
    {
      hash: "module-1",
      chip: { en: "Module 1 : Front-End Engineering", ar: "الوحدة 1 : هندسة الواجهات الأمامية" },
      title: [
        { en: "Build the front end", ar: "ابنِ الواجهة الأمامية" },
        { en: "and make it interactive.", ar: "واجعلها تفاعلية." },
      ],
      body: {
        en: "Students learn how the web works, hand-code semantic HTML and responsive CSS, then bring pages to life with JavaScript, local storage and live APIs. Three projects go live on the web, audited with DevTools and Lighthouse.",
        ar: "يتعلّم الطلاب كيف يعمل الويب، ويكتبون بأيديهم {{HTML}} دلالياً و{{CSS}} متجاوباً، ثم يحيون الصفحات بـ {{JavaScript}} والتخزين المحلّي وواجهات {{API}} حيّة. تُنشر ثلاثة مشاريع على الويب بعد تدقيقها بـ {{DevTools}} و{{Lighthouse}}.",
      },
      stats: { en: "12 sessions · 3 projects · Live on the web", ar: "12 حصّة · 3 مشاريع · منشورة على الويب" },
      projects: [
        {
          id: "voltdrive",
          name: "VoltDrive",
          icon: CarFront,
          tone: "blue",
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
          tone: "orange",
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
          tone: "sky",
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
      tools: [
        { name: "Cursor", group: "ai", when: "S1–S12", use: { en: "AI off for new foundations, then tutor mode, then a project rules file.", ar: "مغلق لبناء الأساس، ثم وضع المعلّم، ثم ملف قواعد للمشروع." } },
        { name: "Chrome DevTools", group: "code", when: "S2–S8", use: { en: "Inspecting layout, testing breakpoints and finding console errors.", ar: "فحص التخطيط واختبار نقاط التجاوب وإيجاد أخطاء وحدة التحكّم." } },
        { name: "Tailwind CSS v4", group: "code", when: "S3–S4", use: { en: "Utility-first styling for the VoltDrive launch site.", ar: "تنسيق قائم على الأصناف المساعدة لموقع {{VoltDrive}}." } },
        { name: "v0 by Vercel", group: "ai", when: "S3", use: { en: "Generating UI that students review diff by diff.", ar: "توليد واجهات يراجعها الطلاب فرقاً بفرق." } },
        { name: "Chrome DevTools MCP", group: "ai", when: "S8–S11", use: { en: "Letting AI audit console errors and DOM performance.", ar: "السماح للذكاء الاصطناعي بتدقيق أخطاء وحدة التحكّم وأداء {{DOM}}." } },
        { name: "Leaflet & Chart.js", group: "code", when: "S10", use: { en: "A live orbit map and a stats chart for SpaceTrack.", ar: "خريطة مدار مباشرة ورسم إحصاءات لـ {{SpaceTrack}}." } },
        { name: "Lighthouse", group: "ship", when: "S11", use: { en: "Performance and accessibility audits, aiming for 90+.", ar: "تدقيق الأداء وإمكانية الوصول بهدف 90 فأكثر." } },
        { name: "Git, GitHub & Vercel", group: "ship", when: "S4–S12", use: { en: "Version history and live deploys on Vercel or Cloudflare Pages.", ar: "سجلّ الإصدارات والنشر المباشر على {{Vercel}} أو {{Cloudflare Pages}}." } },
      ],
      techSkills: [
        { title: { en: "Semantic, responsive pages", ar: "صفحات دلالية ومتجاوبة" }, body: { en: "HTML5 landmarks, Flexbox, Grid and Tailwind CSS v4, tested on phone, tablet and desktop.", ar: "عناصر {{HTML5}} الدلالية و{{Flexbox}} و{{Grid}} و{{Tailwind CSS v4}}، مُختبَرة على الهاتف والجهاز اللوحي والحاسوب." } },
        { title: { en: "JavaScript & the DOM", ar: "{{JavaScript}} و{{DOM}}" }, body: { en: "Arrays, objects, events, search and localStorage that turn data into a working board.", ar: "المصفوفات والكائنات والأحداث والبحث و{{localStorage}} لتحويل البيانات إلى لوحة تعمل." } },
        { title: { en: "Live data & visualization", ar: "البيانات الحيّة وتمثيلها" }, body: { en: "fetch, async/await, polling, maps and charts with loading and offline states.", ar: "{{fetch}} و{{async/await}} والاستعلام الدوري والخرائط والرسوم مع حالات التحميل وانقطاع الاتصال." } },
        { title: { en: "Auditing & deploying", ar: "التدقيق والنشر" }, body: { en: "DevTools MCP, Lighthouse 90+, Git and three live sites.", ar: "{{DevTools MCP}} و{{Lighthouse}} بنتيجة 90 فأكثر و{{Git}} وثلاثة مواقع مباشرة." } },
      ],
      softSkills: [
        { title: { en: "Thinking before prompting", ar: "التفكير قبل كتابة الأمر" }, body: { en: "Building the structure by hand first, so AI output can be judged rather than trusted.", ar: "بناء الهيكل يدوياً أولاً، ليُحكَم على ناتج الذكاء الاصطناعي بدلاً من الوثوق به." } },
        { title: { en: "Writing rules for AI", ar: "كتابة قواعد للذكاء الاصطناعي" }, body: { en: "Turning a project's standards into a rules file the AI has to follow.", ar: "تحويل معايير المشروع إلى ملف قواعد يلتزم به الذكاء الاصطناعي." } },
        { title: { en: "Attention to the user", ar: "الاهتمام بالمستخدم" }, body: { en: "Empty states, loading skeletons and accessibility scores, not just features.", ar: "الحالات الفارغة وهياكل التحميل ونتائج إمكانية الوصول، لا الميزات فقط." } },
        { title: { en: "Explaining the work", ar: "شرح العمل" }, body: { en: "Walking parents through a live site and the Git history behind it.", ar: "اصطحاب أولياء الأمور في جولة داخل موقع مباشر وسجلّ {{Git}} الذي يقف خلفه." } },
      ],
      showcase: {
        title: { en: "Parent Meeting 1: Front-End Architect Showcase", ar: "لقاء أولياء الأمور 1: عرض مهندس الواجهات" },
        body: {
          en: "In Session 12, students demo VoltDrive, BoardFlow and SpaceTrack live and use their Git history to show the human base and the AI scale.",
          ar: "في الحصّة 12 يعرض الطلاب {{VoltDrive}} و{{BoardFlow}} و{{SpaceTrack}} مباشرة، ويستخدمون سجلّ {{Git}} لإظهار أساس الطالب وتوسيع الذكاء الاصطناعي.",
        },
        points: [
          { en: "Three live sites, each with its own repository", ar: "ثلاثة مواقع مباشرة، لكلٍّ منها مستودعه الخاص" },
          { en: "A Lighthouse-audited dashboard shared by QR code", ar: "لوحة مُدقَّقة بـ {{Lighthouse}} تُشارَك برمز {{QR}}" },
          { en: "A GitHub history that separates human work from AI work", ar: "سجلّ {{GitHub}} يفصل عمل الطالب عن عمل الذكاء الاصطناعي" },
        ],
      },
    },
    {
      hash: "module-2",
      chip: { en: "Module 2 : Full-Stack & AI", ar: "الوحدة 2 : تطوير شامل وذكاء اصطناعي" },
      title: [
        { en: "Build your own backend", ar: "ابنِ خادمك الخاص" },
        { en: "with real security and AI.", ar: "بأمان حقيقي وذكاء اصطناعي." },
      ],
      body: {
        en: "Students write their own APIs in Node.js and Express, store data in MongoDB Atlas, hand-code secure logins, try to hack their own app, and run AI safely from the server. The semester ends with a real product launch for parents.",
        ar: "يكتب الطلاب واجهات {{API}} خاصّة بهم بـ {{Node.js}} و{{Express}}، ويخزّنون البيانات في {{MongoDB Atlas}}، ويكتبون تسجيل دخول آمناً بأيديهم، ويحاولون اختراق تطبيقهم، ويشغّلون الذكاء الاصطناعي بأمان من الخادم. ينتهي الفصل بإطلاق منتج حقيقي أمام أولياء الأمور.",
      },
      stats: { en: "12 sessions · 3 builds · Full-stack launch", ar: "12 حصّة · 3 مشاريع · إطلاق شامل" },
      projects: [
        {
          id: "spotcheck",
          name: "SpotCheck API",
          icon: MapPin,
          tone: "sky",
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
          tone: "orange",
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
          tone: "blue",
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
      tools: [
        { name: "Node.js & Express", group: "code", when: "S1–S10", use: { en: "Hand-coded API routes for every backend in the semester.", ar: "مسارات {{API}} مكتوبة يدوياً لكل خوادم الفصل." } },
        { name: "MongoDB Atlas & Mongoose", group: "code", when: "S2–S10", use: { en: "Cloud database, models and query filters.", ar: "قاعدة بيانات سحابية ونماذج وفلاتر استعلام." } },
        { name: "Postman", group: "code", when: "S1–S6", use: { en: "Testing every request, and attacking the app in the security lab.", ar: "اختبار كل طلب، ومهاجمة التطبيق في مختبر الأمان." } },
        { name: "Zod", group: "code", when: "S3, S8", use: { en: "Validating requests and strict JSON from the AI.", ar: "التحقّق من الطلبات ومن {{JSON}} الصارم القادم من الذكاء الاصطناعي." } },
        { name: "bcrypt & JWT", group: "code", when: "S4–S6", use: { en: "Hashed passwords, signed tokens and role guards.", ar: "كلمات مرور مشفّرة و{{Tokens}} موقَّعة وحماية الأدوار." } },
        { name: "MongoDB MCP", group: "ai", when: "S2", use: { en: "Letting AI read the database safely, in read-only mode.", ar: "السماح للذكاء الاصطناعي بقراءة قاعدة البيانات بأمان، في وضع القراءة فقط." } },
        { name: "Gemini or OpenRouter API", group: "ai", when: "S7–S10", use: { en: "AI called from the server, with keys kept in .env.", ar: "ذكاء اصطناعي يُستدعى من الخادم، مع حفظ المفاتيح في {{.env}}." } },
        { name: "Playwright", group: "ship", when: "S9", use: { en: "Automated browser tests, alongside express-rate-limit and logging.", ar: "اختبارات متصفّح آلية، مع {{express-rate-limit}} والتسجيل." } },
        { name: "Render & Vercel", group: "ship", when: "S3, S10", use: { en: "Live backend on Render and live front end on Vercel.", ar: "خادم مباشر على {{Render}} وواجهة مباشرة على {{Vercel}}." } },
      ],
      techSkills: [
        { title: { en: "API design", ar: "تصميم واجهات {{API}}" }, body: { en: "REST routes, query filters, validation and error middleware in Express.", ar: "مسارات {{REST}} وفلاتر الاستعلام والتحقّق و{{Middleware}} الأخطاء في {{Express}}." } },
        { title: { en: "Databases", ar: "قواعد البيانات" }, body: { en: "MongoDB Atlas models and queries, inspected safely with a read-only MCP.", ar: "نماذج واستعلامات {{MongoDB Atlas}}، تُفحَص بأمان عبر {{MCP}} للقراءة فقط." } },
        { title: { en: "Authentication & security", ar: "المصادقة والأمان" }, body: { en: "bcrypt, JWT, role guards, CORS and patching real flaws in their own app.", ar: "{{bcrypt}} و{{JWT}} وحماية الأدوار و{{CORS}} وسدّ ثغرات حقيقية في تطبيقهم." } },
        { title: { en: "AI platforms", ar: "منصّات الذكاء الاصطناعي" }, body: { en: "Server-side AI with strict schemas, rate limits, token logging and tests.", ar: "ذكاء اصطناعي من جهة الخادم بمخطّطات صارمة وتحديد للمعدّل وتسجيل {{Tokens}} واختبارات." } },
      ],
      softSkills: [
        { title: { en: "Security mindset", ar: "عقلية أمنية" }, body: { en: "Thinking like an attacker to protect real users.", ar: "التفكير كمهاجم لحماية مستخدمين حقيقيين." } },
        { title: { en: "Systems thinking", ar: "التفكير المنظومي" }, body: { en: "Seeing how front end, API, database and AI fit together.", ar: "رؤية كيف تتكامل الواجهة الأمامية والـ {{API}} وقاعدة البيانات والذكاء الاصطناعي." } },
        { title: { en: "Product judgment", ar: "حسّ المنتج" }, body: { en: "Designing a startup validator that gives useful, honest feedback.", ar: "تصميم مقيّم أفكار يقدّم ملاحظات مفيدة وصادقة." } },
        { title: { en: "Launching to real users", ar: "الإطلاق لمستخدمين حقيقيين" }, body: { en: "Running a live launch where parents sign up and use the product.", ar: "إدارة إطلاق مباشر يسجّل فيه أولياء الأمور ويستخدمون المنتج." } },
      ],
      showcase: {
        title: { en: "Parent Meeting 2: Full-Stack Product Launch", ar: "لقاء أولياء الأمور 2: إطلاق منتج شامل" },
        body: {
          en: "The final session is a real launch. Parents scan a QR code, create accounts, book seats in PassGate and try PitchLab AI live, while students present a portfolio hub that links all six builds.",
          ar: "الحصّة الأخيرة إطلاق حقيقي. يمسح أولياء الأمور رمز {{QR}} وينشئون حسابات ويحجزون مقاعد في {{PassGate}} ويجرّبون {{PitchLab AI}} مباشرة، بينما يعرض الطلاب مركز أعمال يربط المشاريع الستّة.",
        },
        points: [
          { en: "Six live builds: three front ends and three full-stack apps", ar: "ستّة مشاريع مباشرة: ثلاث واجهات أمامية وثلاثة تطبيقات شاملة" },
          { en: "A documented API_TEST_CASES.md and a hardened, rate-limited AI API", ar: "ملف {{API_TEST_CASES.md}} موثّق وواجهة ذكاء اصطناعي محصّنة ومحدودة المعدّل" },
          { en: "A developer portfolio with live URLs, repos and architecture diagrams", ar: "ملف أعمال للمطوّر بروابط مباشرة ومستودعات ومخطّطات بنية" },
        ],
      },
    },
  ],
};

// Grade 8 — AI-Accelerated Mobile App Engineering with Flutter (Course V2, 2026–2027).
// Source: "Grade 8 Flutter Course V2 Session Map" and the Grade 8 Outline 2026–2027.

import { ChefHat, Clapperboard, CloudSun, Dumbbell, Shirt, Wallet } from "lucide-react";
import type { Course } from "./types";

// Real screenshots of the course apps (from the project files), composed into phone frames.
import heroPhone from "@/assets/g8-hero-apps.webp";
import heroM2 from "@/assets/g8m2-hero-apps.webp";
import masroofiLive from "@/assets/g8-masroofi-live.webp";
import showcaseS1 from "@/assets/g8-showcase-s1.webp";
import chefLensLive from "@/assets/g8m2-cheflens-live.webp";
import demoDay from "@/assets/g8m2-demo-day.webp";
import g8m2Section1 from "@/assets/g8m2-section1.png";
import g8m2Section2 from "@/assets/g8m2-section2.png";
import g8m2Section3 from "@/assets/g8m2-section3.png";

import iconCodeXml from "@/assets/icons/code-xml.svg";
import iconBrick from "@/assets/icons/brick.svg";
import iconDatabase from "@/assets/icons/database.svg";
import iconController from "@/assets/icons/stadia-controller.svg";
import iconArchitecture from "@/assets/icons/g8-architecture.svg";
import iconData from "@/assets/icons/g8-data.svg";
import iconAi from "@/assets/icons/g8-ai.svg";
import iconLogic from "@/assets/icons/g8-logic.svg";
import iconProblem from "@/assets/icons/g8-problem.svg";
import iconTeam from "@/assets/icons/g8-team.svg";
import iconSpeak from "@/assets/icons/g8-speak.svg";
import iconBrand from "@/assets/icons/g8-brand.svg";

import logoFlutter from "@/assets/logos/flutter.svg";
import logoDart from "@/assets/logos/dart.svg";
import logoAndroidStudio from "@/assets/logos/androidstudio.svg";
import logoCopilot from "@/assets/logos/githubcopilot.svg";
import logoGemini from "@/assets/logos/googlegemini.svg";
import logoGit from "@/assets/logos/git.svg";
import logoGithub from "@/assets/logos/github.svg";
import logoFirebase from "@/assets/logos/firebase.svg";
import logoGooglePlay from "@/assets/logos/googleplay.svg";

export const GRADE_8: Course = {
  grade: 8,
  pdfName: "grade-8-flutter-app-engineering.pdf",
  frame: "phone",
  loop: {
    eyebrow: { en: "Our method · 40/40/20", ar: "منهجيتنا · {{40/40/20}}" },
    title: [
      { en: "Human first. AI second.", ar: "الإنسان أولاً. الذكاء الاصطناعي ثانياً." },
      { en: "Human last.", ar: "والإنسان أخيراً." },
    ],
    body: {
      en: "Every session runs the 40/40/20 loop inside VS Code. Students write the core by hand, save a Git checkpoint, let AI scale it, then audit every change before it ships.",
      ar: "كل حصّة تسير على حلقة {{40/40/20}} داخل {{VS Code}}. يكتب الطلاب الأساس بأيديهم، ويحفظون نقطة {{Git}}، ثم يوسّع الذكاء الاصطناعي العمل، ويراجعون كل تغيير قبل إطلاقه.",
    },
    steps: [
      {
        share: 40,
        title: { en: "Human base", ar: "الأساس البشري" },
        body: {
          en: "AI extensions off. Students hand-code the data model, the logic and the core screen, then save a Git checkpoint.",
          ar: "إضافات الذكاء الاصطناعي مغلقة. يكتب الطلاب بأيديهم نموذج البيانات والمنطق والشاشة الأساسية، ثم يحفظون نقطة في {{Git}}.",
        },
      },
      {
        share: 40,
        title: { en: "AI enhancement", ar: "التوسيع بالذكاء الاصطناعي" },
        body: {
          en: "From the checkpoint, GitHub Copilot, Google Stitch or Antigravity scale the UI, the polish and the edge cases.",
          ar: "انطلاقاً من نقطة الحفظ، يوسّع {{GitHub Copilot}} أو {{Google Stitch}} أو {{Antigravity}} الواجهة والتفاصيل والحالات الطرفية.",
        },
      },
      {
        share: 20,
        title: { en: "Human audit", ar: "المراجعة البشرية" },
        body: {
          en: "Diff review, flutter analyze and real-device testing. Anything a student can't explain is removed.",
          ar: "مراجعة الفروق و{{flutter analyze}} والاختبار على أجهزة حقيقية. أي شيء لا يستطيع الطالب شرحه يُحذف.",
        },
      },
    ],
    rule: {
      en: "The rule: if you can't explain a line, it doesn't ship.",
      ar: "القاعدة: إذا لم تستطع شرح السطر، فلن يُطلق.",
    },
  },
  semesters: [
    {
      hash: "module-1",
      moduleName: { en: "Build It", ar: "ابنِه" },
      title: [
        { en: "Hand-code real apps", ar: "اكتب تطبيقات حقيقية بيدك" },
        { en: "with Dart & Flutter.", ar: "بـ {{Dart}} و{{Flutter}}." },
      ],
      body: {
        en: "Students move from no-code to professional Dart and Flutter in VS Code. They write the core of every app by hand, save a Git checkpoint, then let GitHub Copilot and Google Antigravity help scale it, and audit every change before it ships.",
        ar: "ينتقل الطلاب من البرمجة بدون كود إلى {{Dart}} و{{Flutter}} الاحترافيين في {{VS Code}}. يكتبون أساس كل تطبيق بأيديهم، ويحفظون نقطة {{Git}}، ثم يستعينون بـ {{GitHub Copilot}} و{{Google Antigravity}} لتوسيعه، ويراجعون كل تغيير قبل إطلاقه.",
      },
      stats: [
        { en: "3 apps · 12 sessions", ar: "3 تطبيقات · 12 حصّة" },
        { en: "Human-first AI coding", ar: "برمجة بالذكاء الاصطناعي بقيادة الإنسان" },
      ],
      heroImage: heroPhone,
      heroAlt: "ThreadDrop, Masroofi Pro and FitForge apps on phones",
      badge: {
        label: { en: "Final Project", ar: "المشروع النهائي" },
        title: { en: "Masroofi Pro — Live Wallet App", ar: "{{Masroofi Pro}} — تطبيق محفظة مباشر" },
      },

      outcomesTitle: [
        { en: "Four Learning Outcomes.", ar: "أربع نتائج تعلّم." },
        { en: "One real app engineer.", ar: "مهندس تطبيقات حقيقي." },
      ],
      outcomesBody: {
        en: "Real engineering habits that last longer than any single tool.",
        ar: "عادات هندسية حقيقية تدوم أطول من أي أداة.",
      },
      outcomes: [
        { icon: iconCodeXml, title: { en: "Write Dart by Hand", ar: "اكتب {{Dart}} بيدك" }, body: { en: "Variables, functions, classes and data models written with AI switched off.", ar: "المتغيّرات والدوال والكلاسات ونماذج البيانات تُكتب والذكاء الاصطناعي مغلق." } },
        { icon: iconBrick, title: { en: "Engineer Flutter UIs", ar: "هندسة واجهات {{Flutter}}" }, body: { en: "Widget trees, responsive grids, forms, gestures, timers and animations.", ar: "أشجار {{Widgets}} وشبكات متجاوبة ونماذج وإيماءات ومؤقّتات وحركات." } },
        { icon: iconDatabase, title: { en: "Code with AI, Safely", ar: "برمج مع الذكاء الاصطناعي بأمان" }, body: { en: "The 40/40/20 loop: hand-code the base, scale with AI after a Git checkpoint, then audit every diff.", ar: "حلقة {{40/40/20}}: اكتب الأساس يدوياً، ووسّعه بالذكاء الاصطناعي بعد نقطة {{Git}}، ثم راجع كل فرق." } },
        { icon: iconController, title: { en: "Ship a Live App", ar: "أطلِق تطبيقاً مباشراً" }, body: { en: "Zero-warning builds, a GitHub portfolio and a public web app on Firebase Hosting.", ar: "بناء بلا تحذيرات وملف أعمال على {{GitHub}} وتطبيق ويب عام على {{Firebase Hosting}}." } },
      ],

      stackTitle: { en: "The Tech Stack.", ar: "المنظومة التقنية." },
      stackBody: {
        en: "The same tools professional mobile engineers use every day.",
        ar: "الأدوات نفسها التي يستخدمها مهندسو تطبيقات الموبايل المحترفون يومياً.",
      },
      stack: [
        { id: "flutter", logos: [logoFlutter, logoDart], tint: "bg-primary-soft", title: { en: "Flutter & Dart", ar: "{{Flutter}} و{{Dart}}" }, body: { en: "Flutter 3.50.1 and Dart 3.14, written in VS Code and checked with flutter doctor on day one.", ar: "{{Flutter 3.50.1}} و{{Dart 3.14}}، يُكتبان في {{VS Code}} ويُفحصان بـ {{flutter doctor}} من اليوم الأول." } },
        { id: "emulator", logos: [logoAndroidStudio], tint: "bg-[#E9F8EF]", title: { en: "Android Studio Emulator", ar: "محاكي {{Android Studio}}" }, body: { en: "Running and testing every app on a virtual phone, then on real devices.", ar: "تشغيل كل تطبيق واختباره على هاتف افتراضي، ثم على أجهزة حقيقية." } },
        { id: "ai", logos: [logoCopilot, logoGemini], tint: "bg-[#F3F0FA]", title: { en: "Copilot, Stitch & Antigravity", ar: "{{Copilot}} و{{Stitch}} و{{Antigravity}}" }, body: { en: "GitHub Copilot as a tutor, Google Stitch for UI layouts and Google Antigravity as an agentic IDE, all audited diff by diff.", ar: "{{GitHub Copilot}} كمعلّم، و{{Google Stitch}} لتصميم الواجهات، و{{Google Antigravity}} كبيئة تطوير بوكلاء، وكلها تُراجَع فرقاً بفرق." } },
        { id: "ship", logos: [logoGit, logoGithub, logoFirebase], tint: "bg-accent-soft", title: { en: "Git, GitHub & Firebase Hosting", ar: "{{Git}} و{{GitHub}} و{{Firebase Hosting}}" }, body: { en: "A checkpoint before every AI step, a public commit history, and a live web build shared by QR code.", ar: "نقطة حفظ قبل كل خطوة بالذكاء الاصطناعي، وسجلّ حفظ عام، ونسخة ويب مباشرة تُشارَك برمز {{QR}}." } },
      ],

      roadmapTitle: [
        { en: "Three apps.", ar: "ثلاثة تطبيقات." },
        { en: "Each one builds on the last.", ar: "كلٌّ منها يبني على ما قبله." },
      ],
      roadmapBody: {
        en: "From a streetwear storefront to a live youth wallet app.",
        ar: "من متجر ملابس شبابية إلى تطبيق محفظة مباشر للشباب.",
      },
      projects: [
        {
          id: "threaddrop",
          name: "ThreadDrop",
          icon: Shirt,
          tagline: { en: "Streetwear & hoodie storefront", ar: "متجر ملابس شبابية وهوديز" },
          range: "S1–S4",
          introduces: {
            en: "Dart fundamentals, the widget tree, data models, responsive grids and AI UI design.",
            ar: "أساسيات {{Dart}} وشجرة {{Widgets}} ونماذج البيانات والشبكات المتجاوبة وتصميم الواجهات بالذكاء الاصطناعي.",
          },
          sessions: [
            {
              n: 1,
              title: { en: "Mobile Architecture, VS Code Tour & Dart Basics", ar: "بنية تطبيقات الموبايل وجولة في {{VS Code}} وأساسيات {{Dart}}" },
              focus: [
                { en: "How mobile apps are structured", ar: "كيف تُبنى تطبيقات الموبايل" },
                { en: "Checking the SDK setup", ar: "فحص إعداد {{SDK}}" },
                { en: "Typed variables, conditionals and functions with AI fully off", ar: "المتغيّرات المحدَّدة النوع والشروط والدوال والذكاء الاصطناعي مغلق تماماً" },
              ],
              tools: ["VS Code", "Flutter 3.50.1 SDK", "Dart 3.14 SDK", "flutter doctor"],
              output: { en: "Dart console script (cart_calculator.dart) totaling hoodie prices, discounts and tax", ar: "برنامج {{Dart}} في الطرفية ({{cart_calculator.dart}}) يحسب أسعار الهوديز والخصومات والضريبة" },
            },
            {
              n: 2,
              title: { en: "First Flutter App & GitHub Copilot (Tutor Mode)", ar: "أول تطبيق {{Flutter}} و{{GitHub Copilot}} (وضع المعلّم)" },
              focus: [
                { en: "Creating a Flutter project", ar: "إنشاء مشروع {{Flutter}}" },
                { en: "Scaffold, Column, Row and Container", ar: "{{Scaffold}} و{{Column}} و{{Row}} و{{Container}}" },
                { en: "State with setState", ar: "الحالة باستخدام {{setState}}" },
                { en: "AI as a tutor that explains the widget tree", ar: "الذكاء الاصطناعي كمعلّم يشرح شجرة {{Widgets}}" },
              ],
              tools: ["VS Code", "Android Studio Emulator", "flutter create", "GitHub Copilot Chat"],
              output: { en: "Interactive hoodie preview card with a working favorite counter on the emulator", ar: "بطاقة معاينة هودي تفاعلية مع عدّاد مفضّلة يعمل على المحاكي" },
            },
            {
              n: 3,
              title: { en: "AI UI Design with Google Stitch & the Product Detail Screen", ar: "تصميم الواجهات بالذكاء الاصطناعي مع {{Google Stitch}} وشاشة تفاصيل المنتج" },
              focus: [
                { en: "Turning an AI-generated layout into real code", ar: "تحويل تصميم مولَّد بالذكاء الاصطناعي إلى كود حقيقي" },
                { en: "Hand-coding size and color selection state", ar: "كتابة حالة اختيار المقاس واللون يدوياً" },
                { en: "Reviewing AI changes through diffs", ar: "مراجعة تغييرات الذكاء الاصطناعي عبر الفروق" },
              ],
              tools: ["Google Stitch", "VS Code", "GitHub Copilot Edits"],
              output: { en: "Product Detail screen with size selector, color swatches and Add to Bag feedback", ar: "شاشة تفاصيل المنتج مع اختيار المقاس وعيّنات الألوان وتأكيد الإضافة إلى الحقيبة" },
            },
            {
              n: 4,
              title: { en: "Data Models, Grids, Responsive Layout & Git Checkpoints", ar: "نماذج البيانات والشبكات والتخطيط المتجاوب ونقاط حفظ {{Git}}" },
              focus: [
                { en: "Modeling data with a class (HoodieProduct)", ar: "نمذجة البيانات بكلاس ({{HoodieProduct}})" },
                { en: "Lists and grids built from data", ar: "قوائم وشبكات مبنية من البيانات" },
                { en: "Responsive breakpoints", ar: "نقاط التجاوب" },
                { en: "Version control and the commit-before-AI rule", ar: "إدارة الإصدارات وقاعدة الحفظ قبل الذكاء الاصطناعي" },
              ],
              tools: ["ListView.builder", "GridView.builder", "LayoutBuilder", "Git", "GitHub"],
              output: { en: "ThreadDrop storefront on GitHub with responsive product grid, lookbook and detail view", ar: "متجر {{ThreadDrop}} على {{GitHub}} بشبكة منتجات متجاوبة وصفحة إطلالات وشاشة تفاصيل" },
            },
          ],
        },
        {
          id: "fitforge",
          name: "FitForge",
          icon: Dumbbell,
          tagline: { en: "Interactive workout & rep builder", ar: "مُنشئ تمارين وعدّاد تكرارات تفاعلي" },
          range: "S5–S8",
          introduces: {
            en: "Custom StatefulWidgets, gestures, validated forms, timer lifecycle and refactoring.",
            ar: "{{StatefulWidgets}} مخصّصة والإيماءات والنماذج المتحقَّق منها ودورة حياة المؤقّت وإعادة الهيكلة.",
          },
          sessions: [
            {
              n: 5,
              title: { en: "Custom StatefulWidgets, Callbacks & Gesture Events", ar: "{{StatefulWidgets}} مخصّصة و{{Callbacks}} وأحداث الإيماءات" },
              focus: [
                { en: "Reusable stateful widgets", ar: "{{Widgets}} ذات حالة قابلة لإعادة الاستخدام" },
                { en: "Passing events up with callbacks", ar: "تمرير الأحداث للأعلى عبر {{Callbacks}}" },
                { en: "Tap vs. swipe gestures", ar: "النقر مقابل السحب" },
                { en: "Comparing a human solution with an AI alternative", ar: "مقارنة حل الطالب ببديل من الذكاء الاصطناعي" },
              ],
              tools: ["VS Code", "GitHub Copilot", "Dismissible"],
              output: { en: "FitForge workout checklist with rep counters and swipe/tap completion", ar: "قائمة تمارين {{FitForge}} مع عدّادات تكرار وإكمال بالسحب أو النقر" },
            },
            {
              n: 6,
              title: { en: "Forms, Controllers & Input Validation", ar: "النماذج و{{Controllers}} والتحقّق من المدخلات" },
              focus: [
                { en: "Collecting input with forms and controllers", ar: "جمع المدخلات بالنماذج و{{Controllers}}" },
                { en: "Adding and deleting list items", ar: "إضافة عناصر القائمة وحذفها" },
                { en: "Numeric validation and empty states", ar: "التحقّق من الأرقام والحالات الفارغة" },
              ],
              tools: ["Form", "TextFormField", "TextEditingController", "GitHub Copilot"],
              output: { en: "Custom Workout Creator with validated forms and empty-state handling", ar: "مُنشئ تمارين مخصّص بنماذج متحقَّق منها ومعالجة للحالة الفارغة" },
            },
            {
              n: 7,
              title: { en: "Rest Timers & Widget Lifecycle", ar: "مؤقّتات الراحة ودورة حياة {{Widget}}" },
              focus: [
                { en: "Periodic timers", ar: "المؤقّتات الدورية" },
                { en: "initState and dispose", ar: "{{initState}} و{{dispose}}" },
                { en: "Animated progress", ar: "تقدّم متحرّك" },
                { en: "Testing edge cases like leaving mid-countdown", ar: "اختبار الحالات الطرفية مثل المغادرة أثناء العدّ" },
              ],
              tools: ["Timer.periodic", "GitHub Copilot", "Haptic feedback"],
              output: { en: "Rest Timer with animated ring, pause/reset controls and an audio or haptic cue", ar: "مؤقّت راحة بحلقة متحرّكة وأزرار إيقاف وإعادة وتنبيه صوتي أو اهتزازي" },
            },
            {
              n: 8,
              title: { en: "Refactoring, flutter analyze & Git Checkpoint Audit", ar: "إعادة الهيكلة و{{flutter analyze}} ومراجعة نقاط {{Git}}" },
              focus: [
                { en: "Organizing code into models, widgets and screens", ar: "تنظيم الكود في نماذج و{{Widgets}} وشاشات" },
                { en: "Static analysis and fixing warnings", ar: "التحليل الثابت وإصلاح التحذيرات" },
                { en: "Reading Git history to separate human and AI work", ar: "قراءة سجلّ {{Git}} للتمييز بين عمل الطالب والذكاء الاصطناعي" },
              ],
              tools: ["flutter analyze", "Git", "GitHub"],
              output: { en: "Zero-warning FitForge v1.0 on GitHub with a documented commit history", ar: "{{FitForge v1.0}} بلا أي تحذيرات على {{GitHub}} مع سجلّ حفظ موثّق" },
            },
          ],
        },
        {
          id: "masroofi",
          name: "Masroofi Pro",
          icon: Wallet,
          tagline: { en: "Youth wallet & budget app", ar: "محفظة ومصروف للشباب" },
          range: "S9–S12",
          introduces: {
            en: "Multi-screen navigation, undo rollback, implicit animations and live web deployment.",
            ar: "التنقّل بين شاشات متعدّدة والتراجع واسترجاع الحالة والحركات الضمنية والنشر المباشر على الويب.",
          },
          sessions: [
            {
              n: 9,
              title: { en: "Multi-Screen Architecture & Passing Transaction Data", ar: "بنية الشاشات المتعدّدة وتمرير بيانات المعاملات" },
              focus: [
                { en: "Multi-screen navigation", ar: "التنقّل بين الشاشات" },
                { en: "Passing and returning data between screens", ar: "تمرير البيانات بين الشاشات وإرجاعها" },
                { en: "Material 3 navigation", ar: "تنقّل {{Material 3}}" },
                { en: "Scaffolding summary cards with AI", ar: "بناء بطاقات الملخّص بمساعدة الذكاء الاصطناعي" },
              ],
              tools: ["Navigator.push/pop", "Material 3 NavigationBar", "GitHub Copilot"],
              output: { en: "Multi-tab wallet logging income and expenses with a live balance", ar: "محفظة بعدّة تبويبات تسجّل الدخل والمصروف مع رصيد مباشر" },
            },
            {
              n: 10,
              title: { en: "Google Antigravity: Animations, Undo Rollback & Vaults", ar: "{{Google Antigravity}}: الحركات والتراجع والخزائن" },
              focus: [
                { en: "Working with an agentic AI IDE", ar: "العمل مع بيئة تطوير ذكية بوكلاء" },
                { en: "Undo with state rollback", ar: "التراجع مع استرجاع الحالة" },
                { en: "Implicit animations", ar: "الحركات الضمنية" },
                { en: "Auditing agent changes with Git diff", ar: "مراجعة تغييرات الوكيل عبر {{Git diff}}" },
              ],
              tools: ["Google Antigravity", "SnackBar", "AnimatedContainer", "TweenAnimationBuilder", "Git"],
              output: { en: "Animated Masroofi Pro with Savings Vaults, milestone badges and safe Undo", ar: "{{Masroofi Pro}} متحرّك مع خزائن ادّخار وشارات إنجاز وتراجع آمن" },
            },
            {
              n: 11,
              title: { en: "Build Modes, Automated Audit & Live Web Deployment", ar: "أوضاع البناء والتدقيق الآلي والنشر المباشر على الويب" },
              focus: [
                { en: "Debug vs. Profile vs. Release builds", ar: "بناء {{Debug}} و{{Profile}} و{{Release}}" },
                { en: "Automated code audit", ar: "تدقيق آلي للكود" },
                { en: "Building and deploying a web app", ar: "بناء تطبيق ويب ونشره" },
                { en: "Sharing it by QR code", ar: "مشاركته عبر رمز {{QR}}" },
              ],
              tools: ["flutter analyze", "flutter build web", "Firebase Hosting CLI", "QR code generator"],
              output: { en: "Live public Masroofi Pro URL and QR code tested on real phones", ar: "رابط عام مباشر لـ {{Masroofi Pro}} ورمز {{QR}} مُختبَر على هواتف حقيقية" },
            },
            {
              n: 12,
              title: { en: "Parent Meeting 1: My Developer Journey Showcase", ar: "لقاء أولياء الأمور 1: عرض رحلتي كمطوّر" },
              focus: [
                { en: "Presenting engineering work", ar: "تقديم العمل الهندسي" },
                { en: "Showing human-built vs. AI-accelerated work through GitHub commits", ar: "إظهار ما بناه الطالب وما سرّعه الذكاء الاصطناعي عبر سجلّ {{GitHub}}" },
              ],
              tools: ["GitHub", "Live web apps", "QR codes"],
              output: { en: "Semester 1 showcase, live QR demo and a verified GitHub engineering portfolio", ar: "عرض الفصل الأول وتجربة مباشرة برمز {{QR}} وملف أعمال هندسي موثّق على {{GitHub}}" },
            },
          ],
        },
      ],

      skillsTitle: { en: "More than just code.", ar: "أكثر من مجرّد كود." },
      skillsBody: {
        en: "Every student leaves with hands-on engineering skills and the habits to use AI responsibly.",
        ar: "يغادر كل طالب بمهارات هندسية عملية وعادات تجعله يستخدم الذكاء الاصطناعي بمسؤولية.",
      },
      techSkills: [
        { icon: iconArchitecture, title: { en: "Dart from First Principles", ar: "{{Dart}} من الأساس" }, body: { en: "Typed variables, functions, classes and data models written by hand before any AI help.", ar: "متغيّرات محدَّدة النوع ودوال وكلاسات ونماذج بيانات مكتوبة يدوياً قبل أي مساعدة من الذكاء الاصطناعي." } },
        { icon: iconData, title: { en: "Flutter UI Engineering", ar: "هندسة واجهات {{Flutter}}" }, body: { en: "Widget trees, responsive grids, forms, gestures, timers and implicit animations.", ar: "أشجار {{Widgets}} وشبكات متجاوبة ونماذج وإيماءات ومؤقّتات وحركات ضمنية." } },
        { icon: iconAi, title: { en: "AI-Assisted Development", ar: "التطوير بمساعدة الذكاء الاصطناعي" }, body: { en: "Directing Copilot, Stitch and Antigravity, then reviewing every diff they produce.", ar: "توجيه {{Copilot}} و{{Stitch}} و{{Antigravity}} ثم مراجعة كل فرق ينتجونه." } },
        { icon: iconLogic, title: { en: "Shipping & Version Control", ar: "الإطلاق وإدارة الإصدارات" }, body: { en: "Git checkpoints, zero-warning builds and a live web app on Firebase Hosting.", ar: "نقاط حفظ {{Git}} وبناء بلا تحذيرات وتطبيق ويب مباشر على {{Firebase Hosting}}." } },
      ],
      softSkills: [
        { icon: iconProblem, title: { en: "Ownership of the Code", ar: "امتلاك الكود" }, body: { en: "If a student can't explain a line, it doesn't ship. That rule builds real understanding.", ar: "إذا لم يستطع الطالب شرح سطر فلن يُطلَق. هذه القاعدة تبني فهماً حقيقياً." } },
        { icon: iconTeam, title: { en: "Critical Review", ar: "المراجعة النقدية" }, body: { en: "Comparing human and AI solutions side by side and choosing the better one with reasons.", ar: "مقارنة حلول الطالب والذكاء الاصطناعي جنباً إلى جنب واختيار الأفضل مع التعليل." } },
        { icon: iconBrand, title: { en: "Debugging Mindset", ar: "عقلية تصحيح الأخطاء" }, body: { en: "Testing edge cases on real devices and treating warnings as work still to do.", ar: "اختبار الحالات الطرفية على أجهزة حقيقية والتعامل مع التحذيرات كعمل لم ينتهِ بعد." } },
        { icon: iconSpeak, title: { en: "Presenting to Parents", ar: "العرض أمام أولياء الأمور" }, body: { en: "Walking an audience through live apps and the Git history behind them.", ar: "اصطحاب الجمهور في جولة داخل تطبيقات مباشرة وسجلّ {{Git}} الذي يقف خلفها." } },
      ],

      capstoneTitle: [
        { en: "The Final Project", ar: "المشروع النهائي" },
        { en: "Masroofi Pro, Live.", ar: "{{Masroofi Pro}} مباشرةً." },
      ],
      capstoneBody: {
        en: "The semester ends with a real app on a public URL and a developer journey students present to their parents.",
        ar: "ينتهي الفصل بتطبيق حقيقي على رابط عام ورحلة مطوّر يعرضها الطلاب أمام أولياء أمورهم.",
      },
      capstone: [
        {
          id: "p1",
          title: { en: "Masroofi Pro Youth Wallet", ar: "محفظة {{Masroofi Pro}} للشباب" },
          intro: {
            en: "A multi-screen budget app that logs income and expenses, keeps a live balance, and saves toward goals in animated Savings Vaults.",
            ar: "تطبيق ميزانية متعدّد الشاشات يسجّل الدخل والمصروف، ويحافظ على رصيد مباشر، ويدّخر للأهداف في خزائن ادّخار متحرّكة.",
          },
          bullets: [
            { en: "Multi-Screen Architecture: Tabs, navigation and data passed between screens.", ar: "بنية متعدّدة الشاشات: تبويبات وتنقّل وبيانات تنتقل بين الشاشات." },
            { en: "Safe Undo: State rollback, milestone badges and implicit animations.", ar: "تراجع آمن: استرجاع الحالة وشارات إنجاز وحركات ضمنية." },
            { en: "Live Deploy: Built for the web and shared with a QR code tested on real phones.", ar: "نشر مباشر: مبني للويب ويُشارَك برمز {{QR}} مُختبَر على هواتف حقيقية." },
          ],
          image: masroofiLive,
          alt: "Masroofi Pro screens: wallet, add transaction, savings vaults and summary",
        },
        {
          id: "p2",
          title: { en: "My Developer Journey Showcase", ar: "عرض رحلتي كمطوّر" },
          intro: {
            en: "In Parent Meeting 1, students demo all three apps live and open their GitHub history to show which parts they built by hand and which parts AI accelerated.",
            ar: "في لقاء أولياء الأمور الأول، يعرض الطلاب تطبيقاتهم الثلاثة مباشرة ويفتحون سجلّ {{GitHub}} ليوضّحوا ما بنوه بأيديهم وما سرّعه الذكاء الاصطناعي.",
          },
          bullets: [
            { en: "Live QR Demo: Parents open the app on their own phones.", ar: "تجربة مباشرة برمز {{QR}}: يفتح أولياء الأمور التطبيق على هواتفهم." },
            { en: "Verified GitHub Portfolio: Three repositories with a documented commit history.", ar: "ملف أعمال موثّق على {{GitHub}}: ثلاثة مستودعات بسجلّ حفظ موثّق." },
          ],
          image: showcaseS1,
          alt: "ThreadDrop, Masroofi Pro and FitForge running on phones",
        },
      ],
    },
    {
      hash: "module-2",
      moduleName: { en: "Connect It", ar: "اربطه" },
      title: [
        { en: "Connect your apps", ar: "اربط تطبيقاتك" },
        { en: "to the cloud and AI.", ar: "بالسحابة والذكاء الاصطناعي." },
      ],
      body: {
        en: "Students connect their apps to the world: REST APIs, Cloud Firestore and Firebase Auth, then the Gemini API running inside their own app. Every app is tested, secured and shipped as a web build and an Android APK.",
        ar: "يربط الطلاب تطبيقاتهم بالعالم: واجهات {{REST API}} و{{Cloud Firestore}} و{{Firebase Auth}}، ثم {{Gemini API}} يعمل داخل تطبيقهم. كل تطبيق يُختبَر ويُؤمَّن ويُطلَق كنسخة ويب وملف {{APK}} لأندرويد.",
      },
      stats: [
        { en: "3 apps · 12 sessions", ar: "3 تطبيقات · 12 حصّة" },
        { en: "Web + Android APK", ar: "ويب و{{APK}} أندرويد" },
      ],
      heroImage: heroM2,
      heroAlt: "SkyCast AI, ChefLens AI and CineMatch apps on phones",
      badge: {
        label: { en: "Final Project", ar: "المشروع النهائي" },
        title: { en: "ChefLens AI — Recipe & Macro Coach", ar: "{{ChefLens AI}} — وصفات ومدرّب تغذية" },
      },

      outcomesTitle: [
        { en: "Four Learning Outcomes.", ar: "أربع نتائج تعلّم." },
        { en: "Apps that talk to the world.", ar: "تطبيقات تتحدّث مع العالم." },
      ],
      outcomesBody: {
        en: "From live data to AI features, built to keep working when things go wrong.",
        ar: "من البيانات الحيّة إلى ميزات الذكاء الاصطناعي، مبنية لتستمر في العمل عندما يحدث خطأ.",
      },
      outcomes: [
        { icon: iconCodeXml, title: { en: "Live APIs & Async Data", ar: "واجهات {{API}} حيّة وبيانات غير متزامنة" }, body: { en: "REST calls, JSON models and loading, error and data states that never leave a blank screen.", ar: "استدعاءات {{REST}} ونماذج {{JSON}} وحالات تحميل وخطأ وبيانات لا تترك شاشة فارغة." } },
        { icon: iconBrick, title: { en: "Cloud Data & Sign-In", ar: "بيانات سحابية وتسجيل دخول" }, body: { en: "Cloud Firestore, Firebase Auth and Security Rules for real users.", ar: "{{Cloud Firestore}} و{{Firebase Auth}} و{{Security Rules}} لمستخدمين حقيقيين." } },
        { icon: iconDatabase, title: { en: "AI Inside the App", ar: "الذكاء الاصطناعي داخل التطبيق" }, body: { en: "Gemini with system instructions, memory and validated JSON that becomes UI.", ar: "{{Gemini}} بتعليمات نظام وذاكرة و{{JSON}} متحقَّق منه يتحوّل إلى واجهة." } },
        { icon: iconController, title: { en: "Test & Ship to Android", ar: "اختبر وأطلِق على أندرويد" }, body: { en: "Unit, widget and AI tests, App Check, and release APKs alongside live web builds.", ar: "اختبارات الوحدة و{{Widgets}} والذكاء الاصطناعي، و{{App Check}}، وملفات {{APK}} مع نسخ ويب مباشرة." } },
      ],

      stackTitle: { en: "The Tech Stack.", ar: "المنظومة التقنية." },
      stackBody: {
        en: "Cloud services and AI models used in production apps.",
        ar: "خدمات سحابية ونماذج ذكاء اصطناعي تُستخدم في تطبيقات حقيقية.",
      },
      stack: [
        { id: "firebase", logos: [logoFirebase], tint: "bg-accent-soft", title: { en: "Firebase", ar: "{{Firebase}}" }, body: { en: "Cloud Firestore, Authentication, Security Rules, App Check and Hosting, connected with the FlutterFire CLI.", ar: "{{Cloud Firestore}} والمصادقة و{{Security Rules}} و{{App Check}} والاستضافة، تُربط عبر {{FlutterFire CLI}}." } },
        { id: "gemini", logos: [logoGemini], tint: "bg-[#F3F0FA]", title: { en: "Gemini API", ar: "{{Gemini API}}" }, body: { en: "The model behind ChefLens AI, wrapped in an AiService interface with prompts, temperature and memory.", ar: "النموذج الذي يشغّل {{ChefLens AI}}، مغلَّف بواجهة {{AiService}} مع الأوامر و{{Temperature}} والذاكرة." } },
        { id: "flutter-tools", logos: [logoFlutter, logoDart], tint: "bg-primary-soft", title: { en: "Flutter Packages & Tests", ar: "حزم {{Flutter}} واختباراتها" }, body: { en: "http, fl_chart and flutter_test, chosen from pub.dev with the Dart & Flutter MCP Server, and debugged in DevTools.", ar: "{{http}} و{{fl_chart}} و{{flutter_test}} من {{pub.dev}} بمساعدة خادم {{Dart & Flutter MCP}}، وتُصحَّح بـ {{DevTools}}." } },
        { id: "android", logos: [logoGooglePlay], tint: "bg-[#E9F8EF]", title: { en: "Android Release", ar: "إصدار أندرويد" }, body: { en: "Release APKs for every app, plus an optional add-on to publish the best one on Google Play.", ar: "ملفات {{APK}} لكل تطبيق، مع إضافة اختيارية لنشر أفضلها على {{Google Play}}." } },
      ],

      roadmapTitle: [
        { en: "Three apps.", ar: "ثلاثة تطبيقات." },
        { en: "A real AI product at the end.", ar: "منتج ذكاء اصطناعي حقيقي في النهاية." },
      ],
      roadmapBody: {
        en: "From a live weather app to an AI recipe and nutrition coach.",
        ar: "من تطبيق طقس مباشر إلى مدرّب وصفات وتغذية بالذكاء الاصطناعي.",
      },
      roadmapImages: [g8m2Section2, g8m2Section1, g8m2Section3],
      projects: [
        {
          id: "skycast",
          name: "SkyCast AI",
          icon: CloudSun,
          tagline: { en: "Hyper-local weather & UV radar", ar: "طقس محلّي دقيق ورادار للأشعة فوق البنفسجية" },
          range: "S1–S3",
          introduces: {
            en: "Live REST APIs, async/await, Cloud Firestore, data charts and a first Android APK.",
            ar: "واجهات {{REST API}} حيّة و{{async/await}} و{{Cloud Firestore}} والرسوم البيانية وأول ملف {{APK}} لأندرويد.",
          },
          sessions: [
            {
              n: 1,
              title: { en: "REST APIs, JSON & the Dart/Flutter MCP Server", ar: "واجهات {{REST API}} و{{JSON}} وخادم {{Dart/Flutter MCP}}" },
              focus: [
                { en: "Calling a REST API", ar: "استدعاء {{REST API}}" },
                { en: "Parsing JSON into a Dart model", ar: "تحويل {{JSON}} إلى نموذج {{Dart}}" },
                { en: "Evaluating pub.dev packages", ar: "تقييم حزم {{pub.dev}}" },
                { en: "Giving AI project context through MCP", ar: "إعطاء الذكاء الاصطناعي سياق المشروع عبر {{MCP}}" },
              ],
              tools: ["http package", "pub.dev", "Dart & Flutter MCP Server"],
              output: { en: "Live weather fetcher parsing temperature, UV index and conditions", ar: "جالب طقس مباشر يقرأ الحرارة ومؤشّر الأشعة والحالة الجوية" },
            },
            {
              n: 2,
              title: { en: "async/await, FutureBuilder & Cloud Firestore Sync", ar: "{{async/await}} و{{FutureBuilder}} ومزامنة {{Cloud Firestore}}" },
              focus: [
                { en: "Asynchronous code", ar: "الكود غير المتزامن" },
                { en: "Loading, error and data states", ar: "حالات التحميل والخطأ والبيانات" },
                { en: "Real-time cloud data", ar: "بيانات سحابية لحظية" },
                { en: "Reactive UI and a °C/°F toggle", ar: "واجهة تفاعلية ومفتاح °م/°ف" },
              ],
              tools: ["FutureBuilder", "StreamBuilder", "Cloud Firestore"],
              output: { en: "Cloud-synced SkyCast AI saving favorite cities in Cloud Firestore", ar: "{{SkyCast AI}} متزامن سحابياً يحفظ المدن المفضّلة في {{Cloud Firestore}}" },
            },
            {
              n: 3,
              title: { en: "Hourly Charts, Security Rules, Tests & First APK", ar: "رسوم بيانية بالساعة وقواعد الأمان والاختبارات وأول {{APK}}" },
              focus: [
                { en: "Data visualization", ar: "تمثيل البيانات بصرياً" },
                { en: "Securing cloud data", ar: "تأمين البيانات السحابية" },
                { en: "Unit and widget testing", ar: "اختبارات الوحدة و{{Widgets}}" },
                { en: "Building an Android release", ar: "بناء إصدار أندرويد" },
              ],
              tools: ["fl_chart", "Firestore Security Rules", "flutter_test", "flutter build apk"],
              output: { en: "SkyCast AI release.apk with UV and temperature charts, rules and passing tests", ar: "{{release.apk}} لـ {{SkyCast AI}} مع رسوم الحرارة والأشعة وقواعد أمان واختبارات ناجحة" },
            },
          ],
        },
        {
          id: "cinematch",
          name: "CineMatch",
          icon: Clapperboard,
          tagline: { en: "Movie & series watchlist swiping", ar: "قوائم مشاهدة الأفلام والمسلسلات بالسحب" },
          range: "S4–S5",
          introduces: {
            en: "Nested JSON catalogs, Firebase Auth, lifting state up and shared cloud watchlists.",
            ar: "فهارس {{JSON}} متداخلة و{{Firebase Auth}} ورفع الحالة للأعلى وقوائم مشاهدة سحابية مشتركة.",
          },
          sessions: [
            {
              n: 4,
              title: { en: "Nested JSON, Firebase Auth & Resilient UI States", ar: "{{JSON}} متداخل و{{Firebase Auth}} وحالات واجهة متينة" },
              focus: [
                { en: "Modeling nested JSON", ar: "نمذجة {{JSON}} المتداخل" },
                { en: "User sign-in", ar: "تسجيل دخول المستخدم" },
                { en: "Loading skeletons and swipeable cards", ar: "هياكل التحميل والبطاقات القابلة للسحب" },
                { en: "Offline recovery", ar: "التعافي عند انقطاع الاتصال" },
              ],
              tools: ["Firebase Authentication", "Shimmer skeletons", "Swipeable cards"],
              output: { en: "CineMatch discovery feed with sign-in, loading skeletons and offline recovery", ar: "واجهة اكتشاف {{CineMatch}} مع تسجيل دخول وهياكل تحميل وتعافٍ عند الانقطاع" },
            },
            {
              n: 5,
              title: { en: "Lifting State Up, Filters & Debug-the-Broken Lab", ar: "رفع الحالة للأعلى والفلاتر ومختبر إصلاح الأعطال" },
              focus: [
                { en: "Lifting state up", ar: "رفع الحالة للأعلى" },
                { en: "Diagnosing bugs with DevTools", ar: "تشخيص الأخطاء بـ {{DevTools}}" },
                { en: "Genre and rating filters", ar: "فلاتر النوع والتقييم" },
                { en: "Shared cloud data", ar: "بيانات سحابية مشتركة" },
              ],
              tools: ["Flutter DevTools", "Cloud Firestore"],
              output: { en: "CineMatch with working filters, a details screen and cloud-synced watchlists", ar: "{{CineMatch}} بفلاتر تعمل وشاشة تفاصيل وقوائم مشاهدة متزامنة سحابياً" },
            },
          ],
        },
        {
          id: "cheflens",
          name: "ChefLens AI",
          icon: ChefHat,
          tagline: { en: "Fridge-to-recipe & macro coach", ar: "من الثلاجة إلى الوصفة ومدرّب تغذية" },
          range: "S6–S12",
          introduces: {
            en: "The Gemini API at runtime, prompt controls, conversational memory, structured JSON UI and App Check security.",
            ar: "{{Gemini API}} أثناء التشغيل وأدوات التحكّم في الأوامر والذاكرة الحوارية وواجهات {{JSON}} المنظّمة وأمان {{App Check}}.",
          },
          sessions: [
            {
              n: 6,
              title: { en: "LLM APIs, flutterfire configure & the AiService Contract", ar: "واجهات النماذج اللغوية و{{flutterfire configure}} وعقد {{AiService}}" },
              focus: [
                { en: "Calling an LLM from an app", ar: "استدعاء نموذج لغوي من التطبيق" },
                { en: "Hiding it behind an abstract service interface", ar: "إخفاؤه خلف واجهة خدمة مجرّدة" },
                { en: "Measuring latency and token usage", ar: "قياس زمن الاستجابة واستهلاك {{Tokens}}" },
              ],
              tools: ["FlutterFire CLI", "Gemini API", "AiService interface", "AI Inspector drawer"],
              output: { en: "ChefLens AI core engine with live Gemini responses and a token/latency inspector", ar: "محرّك {{ChefLens AI}} الأساسي بردود {{Gemini}} مباشرة ومراقب {{Tokens}} وزمن الاستجابة" },
            },
            {
              n: 7,
              title: { en: "Prompt Engineering Lab: System Instructions, Temperature & Personas", ar: "مختبر هندسة الأوامر: تعليمات النظام و{{Temperature}} والشخصيات" },
              focus: [
                { en: "System instructions", ar: "تعليمات النظام" },
                { en: "How temperature changes output (0.1 vs. 0.9)", ar: "كيف تغيّر {{Temperature}} الناتج (0.1 مقابل 0.9)" },
                { en: "Personas", ar: "الشخصيات" },
              ],
              tools: ["Gemini API", "System instruction selector", "Temperature slider"],
              output: { en: "Diet & Chef Prompt Lab with switchable personas and live temperature controls", ar: "مختبر أوامر للتغذية والطهي بشخصيات قابلة للتبديل وتحكّم مباشر في {{Temperature}}" },
            },
            {
              n: 8,
              title: { en: "Conversational Memory, Context Windows & Token Trimming", ar: "الذاكرة الحوارية ونوافذ السياق وتقليص {{Tokens}}" },
              focus: [
                { en: "Chat history", ar: "سجلّ المحادثة" },
                { en: "Context windows", ar: "نوافذ السياق" },
                { en: "Sliding-window token trimming", ar: "تقليص {{Tokens}} بنافذة منزلقة" },
                { en: "Role-based chat UI", ar: "واجهة محادثة حسب الدور" },
              ],
              tools: ["Gemini API", "ChatMessage model"],
              output: { en: "Multi-turn nutrition coach chat with memory trimming and live timers", ar: "محادثة مدرّب تغذية متعدّدة الأدوار مع تقليص الذاكرة ومؤقّتات مباشرة" },
            },
            {
              n: 9,
              title: { en: "Structured JSON Outputs & Generative UI Cards", ar: "مخرجات {{JSON}} منظّمة وبطاقات واجهة مولَّدة" },
              focus: [
                { en: "Requesting JSON schema output", ar: "طلب مخرجات وفق مخطّط {{JSON}}" },
                { en: "Defensive parsing and validation", ar: "قراءة دفاعية وتحقّق" },
                { en: "Building UI from AI data", ar: "بناء الواجهة من بيانات الذكاء الاصطناعي" },
                { en: "A fallback for corrupted payloads", ar: "بديل احتياطي للبيانات التالفة" },
              ],
              tools: ["Gemini API (JSON schema output)"],
              output: { en: "Fridge-to-Recipe generator with validated recipe checklists and macro cards", ar: "مولّد وصفات من محتويات الثلاجة بقوائم مكوّنات متحقَّق منها وبطاقات قيم غذائية" },
            },
            {
              n: 10,
              title: { en: "Production Reliability, App Check & AI Test Suite", ar: "موثوقية الإنتاج و{{App Check}} ومجموعة اختبارات الذكاء الاصطناعي" },
              focus: [
                { en: "Graceful error handling", ar: "معالجة الأخطاء بلطف" },
                { en: "Exponential backoff retries", ar: "إعادة المحاولة بتأخير متزايد" },
                { en: "Protecting backend access", ar: "حماية الوصول إلى الخادم" },
                { en: "Writing and running AI regression tests", ar: "كتابة اختبارات انحدار للذكاء الاصطناعي وتشغيلها" },
              ],
              tools: ["Firebase App Check", "AI_TEST_CASES.md"],
              output: { en: "Hardened ChefLens AI v1.0 (web build and release.apk) with a passed test report", ar: "{{ChefLens AI v1.0}} محصَّن (نسخة ويب و{{release.apk}}) مع تقرير اختبار ناجح" },
            },
            {
              n: 11,
              title: { en: "Polish, Multi-App Publishing & QR Portfolio Hub", ar: "التحسين النهائي ونشر عدّة تطبيقات ومركز أعمال برموز {{QR}}" },
              focus: [
                { en: "Bug bashing", ar: "جلسة مطاردة الأخطاء" },
                { en: "Deploying several apps", ar: "نشر عدّة تطبيقات" },
                { en: "Preparing a 3-minute demo", ar: "تحضير عرض مدّته 3 دقائق" },
              ],
              tools: ["Firebase Hosting", "QR codes"],
              output: { en: "Live links and QR codes for all Semester 2 apps plus a Demo Day script", ar: "روابط مباشرة ورموز {{QR}} لكل تطبيقات الفصل الثاني ونص يوم العرض" },
            },
            {
              n: 12,
              title: { en: "Parent Meeting 2: Final Presentations & Live Demos", ar: "لقاء أولياء الأمور 2: العروض النهائية والتجارب المباشرة" },
              focus: [{ en: "Presenting and demoing live apps on multiple devices", ar: "تقديم التطبيقات وتجربتها مباشرة على عدّة أجهزة" }],
              tools: ["Live web apps", "APKs", "QR codes"],
              output: { en: "Completed 6-app engineering portfolio, live links, APKs and a GitHub profile", ar: "ملف أعمال هندسي مكتمل من 6 تطبيقات وروابط مباشرة وملفات {{APK}} وحساب {{GitHub}}" },
            },
          ],
        },
      ],

      skillsTitle: { en: "More than just code.", ar: "أكثر من مجرّد كود." },
      skillsBody: {
        en: "Every student leaves able to build connected, AI-powered apps and to keep them reliable.",
        ar: "يغادر كل طالب قادراً على بناء تطبيقات متّصلة تعمل بالذكاء الاصطناعي والحفاظ على موثوقيتها.",
      },
      techSkills: [
        { icon: iconArchitecture, title: { en: "APIs & Async Data", ar: "واجهات {{API}} والبيانات غير المتزامنة" }, body: { en: "REST calls, JSON models and FutureBuilder/StreamBuilder states.", ar: "استدعاءات {{REST}} ونماذج {{JSON}} وحالات {{FutureBuilder}} و{{StreamBuilder}}." } },
        { icon: iconData, title: { en: "Cloud & Security", ar: "السحابة والأمان" }, body: { en: "Cloud Firestore, Firebase Auth, Security Rules and App Check.", ar: "{{Cloud Firestore}} و{{Firebase Auth}} و{{Security Rules}} و{{App Check}}." } },
        { icon: iconAi, title: { en: "AI Inside the App", ar: "الذكاء الاصطناعي داخل التطبيق" }, body: { en: "Gemini behind a service interface, with prompts, temperature, memory and validated JSON output.", ar: "{{Gemini}} خلف واجهة خدمة، مع الأوامر و{{Temperature}} والذاكرة ومخرجات {{JSON}} متحقَّق منها." } },
        { icon: iconLogic, title: { en: "Testing & Release", ar: "الاختبار والإطلاق" }, body: { en: "Unit, widget and AI regression tests, Android APKs and live web builds.", ar: "اختبارات الوحدة و{{Widgets}} واختبارات انحدار للذكاء الاصطناعي، وملفات {{APK}} ونسخ ويب مباشرة." } },
      ],
      softSkills: [
        { icon: iconProblem, title: { en: "Systematic Debugging", ar: "تصحيح الأخطاء بمنهجية" }, body: { en: "Reproducing, isolating and fixing a planted bug instead of guessing.", ar: "إعادة إنتاج خطأ مقصود وعزله وإصلاحه بدلاً من التخمين." } },
        { icon: iconTeam, title: { en: "Responsible AI Use", ar: "الاستخدام المسؤول للذكاء الاصطناعي" }, body: { en: "Measuring cost and latency, and planning for what happens when the model fails.", ar: "قياس التكلفة وزمن الاستجابة، والتخطيط لما يحدث عندما يفشل النموذج." } },
        { icon: iconBrand, title: { en: "Quality Ownership", ar: "امتلاك الجودة" }, body: { en: "Writing test cases first and shipping only what passes them.", ar: "كتابة حالات الاختبار أولاً وإطلاق ما ينجح فيها فقط." } },
        { icon: iconSpeak, title: { en: "Demo Day Confidence", ar: "الثقة في يوم العرض" }, body: { en: "A rehearsed 3-minute demo on several devices in front of parents.", ar: "عرض مُتمرَّن عليه مدّته 3 دقائق على عدّة أجهزة أمام أولياء الأمور." } },
      ],

      capstoneTitle: [
        { en: "The Graduation Project", ar: "مشروع التخرّج" },
        { en: "ChefLens AI.", ar: "{{ChefLens AI}}." },
      ],
      capstoneBody: {
        en: "Students finish the year with a hardened AI app, a six-app portfolio and a live Demo Day for parents.",
        ar: "ينهي الطلاب العام بتطبيق ذكاء اصطناعي محصّن وملف أعمال من ستّة تطبيقات ويوم عرض مباشر لأولياء الأمور.",
      },
      capstone: [
        {
          id: "p1",
          title: { en: "ChefLens AI: Fridge-to-Recipe Coach", ar: "{{ChefLens AI}}: من الثلاجة إلى الوصفة" },
          intro: {
            en: "Students build an AI app that turns what's in the fridge into recipes and macro cards, with a nutrition coach that remembers the conversation.",
            ar: "يبني الطلاب تطبيق ذكاء اصطناعي يحوّل ما في الثلاجة إلى وصفات وبطاقات قيم غذائية، مع مدرّب تغذية يتذكّر المحادثة.",
          },
          bullets: [
            { en: "Prompt Lab: System instructions, personas and temperature controls.", ar: "مختبر الأوامر: تعليمات النظام والشخصيات والتحكّم في {{Temperature}}." },
            { en: "Generative UI: Validated JSON turned into recipe checklists and macro cards.", ar: "واجهة مولَّدة: {{JSON}} متحقَّق منه يتحوّل إلى قوائم وصفات وبطاقات قيم غذائية." },
            { en: "Production Ready: Retries, App Check and a passed AI test report.", ar: "جاهز للإنتاج: إعادة المحاولة و{{App Check}} وتقرير اختبار ناجح." },
          ],
          image: chefLensLive,
          alt: "ChefLens AI screens: Ask, Prompt Lab, Coach and Fridge",
        },
        {
          id: "p2",
          title: { en: "Demo Day: A Six-App Portfolio", ar: "يوم العرض: ملف أعمال من ستّة تطبيقات" },
          intro: {
            en: "In Parent Meeting 2, parents scan QR codes and try SkyCast AI, CineMatch and ChefLens AI on their own phones while students present their full portfolio.",
            ar: "في لقاء أولياء الأمور الثاني، يمسح أولياء الأمور رموز {{QR}} ويجرّبون {{SkyCast AI}} و{{CineMatch}} و{{ChefLens AI}} على هواتفهم بينما يعرض الطلاب ملف أعمالهم الكامل.",
          },
          bullets: [
            { en: "Live Links & APKs: Every app runs on the web and on Android.", ar: "روابط مباشرة وملفات {{APK}}: كل تطبيق يعمل على الويب وأندرويد." },
            { en: "GitHub Profile: Six repositories with a clear engineering history.", ar: "حساب {{GitHub}}: ستّة مستودعات بسجلّ هندسي واضح." },
          ],
          image: demoDay,
          alt: "SkyCast AI, ChefLens AI and CineMatch running on phones",
        },
        {
          id: "p3",
          title: { en: "Optional Add-On: Publish to Google Play", ar: "إضافة اختيارية: النشر على {{Google Play}}" },
          intro: {
            en: "In three extra sessions, students take their strongest app from laptop to a Google Play listing. Publishing runs through a parent or school account, because Google requires account owners to be 18 or older.",
            ar: "في ثلاث حصص إضافية، ينقل الطلاب أقوى تطبيقاتهم من الحاسوب إلى صفحة على {{Google Play}}. يتم النشر عبر حساب وليّ الأمر أو المدرسة، لأن {{Google}} يشترط أن يكون مالك الحساب 18 عاماً أو أكثر.",
          },
          bullets: [
            { en: "Store Readiness: Icon, screenshots, store copy and privacy declarations.", ar: "جاهزية المتجر: الأيقونة ولقطات الشاشة ووصف المتجر وإقرارات الخصوصية." },
            { en: "Signing & Upload: A signed app bundle (.aab) uploaded to Closed Testing.", ar: "التوقيع والرفع: حزمة تطبيق موقَّعة ({{.aab}}) تُرفع إلى الاختبار المغلق." },
            { en: "Go Live: 12 testers over 14 days, a hotfix, then submission to production.", ar: "الإطلاق: 12 مختبِراً لمدّة 14 يوماً، ثم إصلاح، ثم التقديم للنشر." },
          ],
          mockProject: "play",
          alt: "An app listing on Google Play",
        },
      ],
    },
  ],
};

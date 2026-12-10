// Grade 8 — AI-Accelerated Mobile App Engineering with Flutter (Course V2, 2026–2027).
// Source: "Grade 8 Flutter Course V2 Session Map" and the Grade 8 Outline 2026–2027.

import { ChefHat, Clapperboard, CloudSun, Dumbbell, Shirt, Wallet } from "lucide-react";
import type { Course } from "./types";

export const GRADE_8: Course = {
  grade: 8,
  pdfName: "grade-8-flutter-app-engineering.pdf",
  courseName: {
    en: "AI-Accelerated Mobile App Engineering with Flutter",
    ar: "هندسة تطبيقات الموبايل المسرَّعة بالذكاء الاصطناعي مع {{Flutter}}",
  },
  frame: "phone",
  loop: {
    title: { en: "Human first. AI second. Human last.", ar: "الإنسان أولاً. الذكاء الاصطناعي ثانياً. والإنسان أخيراً." },
    body: {
      en: "Every session runs the 40/40/20 loop inside VS Code. Students write the core by hand, save a Git checkpoint, let AI scale it, then audit every change before it ships.",
      ar: "كل حصّة تسير على حلقة {{40/40/20}} داخل {{VS Code}}. يكتب الطلاب الأساس بأيديهم، ويحفظون نقطة {{Git}}، ثم يوسّع الذكاء الاصطناعي العمل، ويراجعون كل تغيير قبل إطلاقه.",
    },
    steps: [
      {
        share: 40,
        title: { en: "Human base", ar: "الأساس البشري" },
        body: {
          en: "AI extensions off. Students hand-code the data model, the logic and the core screen.",
          ar: "إضافات الذكاء الاصطناعي مغلقة. يكتب الطلاب بأيديهم نموذج البيانات والمنطق والشاشة الأساسية.",
        },
      },
      {
        share: 40,
        title: { en: "AI enhancement", ar: "التوسيع بالذكاء الاصطناعي" },
        body: {
          en: "After a Git checkpoint, Copilot or Antigravity scales the UI and the edge cases.",
          ar: "بعد نقطة حفظ في {{Git}}، يوسّع {{Copilot}} أو {{Antigravity}} الواجهة والحالات الطرفية.",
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
  },
  semesters: [
    {
      hash: "module-1",
      chip: { en: "Module 1 : Build It", ar: "الوحدة 1 : ابنِه" },
      title: [
        { en: "Hand-code real apps", ar: "اكتب تطبيقات حقيقية بيدك" },
        { en: "with Dart & Flutter.", ar: "بـ {{Dart}} و{{Flutter}}." },
      ],
      body: {
        en: "Students move from no-code to professional Dart and Flutter. They build three apps in VS Code, writing the core themselves before GitHub Copilot and Google Antigravity help scale it, and end the semester with a live app on Firebase Hosting.",
        ar: "ينتقل الطلاب من البرمجة بدون كود إلى {{Dart}} و{{Flutter}} الاحترافيين. يبنون ثلاثة تطبيقات في {{VS Code}}، يكتبون أساسها بأنفسهم قبل أن يساعدهم {{GitHub Copilot}} و{{Google Antigravity}} في توسيعها، وينهون الفصل بتطبيق منشور على {{Firebase Hosting}}.",
      },
      stats: { en: "12 sessions · 3 apps · Live on the web", ar: "12 حصّة · 3 تطبيقات · منشور على الويب" },
      projects: [
        {
          id: "threaddrop",
          name: "ThreadDrop",
          icon: Shirt,
          tone: "blue",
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
          tone: "orange",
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
          tone: "sky",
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
      tools: [
        { name: "VS Code", group: "code", when: "S1–S12", use: { en: "The editor for every app, with AI switched on only after the hand-coded base.", ar: "المحرّر لكل التطبيقات، ولا يُفعَّل الذكاء الاصطناعي إلا بعد كتابة الأساس يدوياً." } },
        { name: "Flutter & Dart SDK", group: "code", when: "S1–S12", use: { en: "Flutter 3.50.1 and Dart 3.14, checked with flutter doctor on day one.", ar: "{{Flutter 3.50.1}} و{{Dart 3.14}}، مع الفحص بـ {{flutter doctor}} من اليوم الأول." } },
        { name: "Android Studio Emulator", group: "code", when: "S2–S12", use: { en: "Running and testing apps on a virtual phone.", ar: "تشغيل التطبيقات واختبارها على هاتف افتراضي." } },
        { name: "Git & GitHub", group: "code", when: "S4–S12", use: { en: "A checkpoint before every AI step, and a public portfolio of commits.", ar: "نقطة حفظ قبل كل خطوة بالذكاء الاصطناعي، وملف أعمال عام من سجلّ الحفظ." } },
        { name: "GitHub Copilot", group: "ai", when: "S2–S10", use: { en: "Tutor mode first, then Edits for UI, then agent mode for larger changes.", ar: "وضع المعلّم أولاً، ثم {{Edits}} للواجهات، ثم وضع الوكيل للتغييرات الأكبر." } },
        { name: "Google Stitch", group: "ai", when: "S3", use: { en: "Generating mobile layouts that students turn into real Flutter code.", ar: "توليد تصاميم موبايل يحوّلها الطلاب إلى كود {{Flutter}} حقيقي." } },
        { name: "Google Antigravity", group: "ai", when: "S10", use: { en: "An agentic AI IDE, audited line by line with Git diff.", ar: "بيئة تطوير ذكية بوكلاء، تُراجَع سطراً بسطر عبر {{Git diff}}." } },
        { name: "Firebase Hosting", group: "ship", when: "S11–S12", use: { en: "Publishing the web build to a public URL shared by QR code.", ar: "نشر نسخة الويب على رابط عام يُشارَك برمز {{QR}}." } },
      ],
      techSkills: [
        { title: { en: "Dart from first principles", ar: "{{Dart}} من الأساس" }, body: { en: "Typed variables, functions, classes and data models written by hand before any AI help.", ar: "متغيّرات محدَّدة النوع ودوال وكلاسات ونماذج بيانات مكتوبة يدوياً قبل أي مساعدة من الذكاء الاصطناعي." } },
        { title: { en: "Flutter UI engineering", ar: "هندسة واجهات {{Flutter}}" }, body: { en: "Widget trees, responsive grids, forms, gestures, timers and implicit animations.", ar: "أشجار {{Widgets}} وشبكات متجاوبة ونماذج وإيماءات ومؤقّتات وحركات ضمنية." } },
        { title: { en: "AI-assisted development", ar: "التطوير بمساعدة الذكاء الاصطناعي" }, body: { en: "Directing Copilot, Stitch and Antigravity, then reviewing every diff they produce.", ar: "توجيه {{Copilot}} و{{Stitch}} و{{Antigravity}} ثم مراجعة كل فرق ينتجونه." } },
        { title: { en: "Shipping & version control", ar: "الإطلاق وإدارة الإصدارات" }, body: { en: "Git checkpoints, zero-warning builds and a live web app on Firebase Hosting.", ar: "نقاط حفظ {{Git}} وبناء بلا تحذيرات وتطبيق ويب مباشر على {{Firebase Hosting}}." } },
      ],
      softSkills: [
        { title: { en: "Ownership of the code", ar: "امتلاك الكود" }, body: { en: "If a student can't explain a line, it doesn't ship. That rule builds real understanding.", ar: "إذا لم يستطع الطالب شرح سطر فلن يُطلَق. هذه القاعدة تبني فهماً حقيقياً." } },
        { title: { en: "Critical review", ar: "المراجعة النقدية" }, body: { en: "Comparing human and AI solutions side by side and choosing the better one with reasons.", ar: "مقارنة حلول الطالب والذكاء الاصطناعي جنباً إلى جنب واختيار الأفضل مع التعليل." } },
        { title: { en: "Debugging mindset", ar: "عقلية تصحيح الأخطاء" }, body: { en: "Testing edge cases on real devices and treating warnings as work still to do.", ar: "اختبار الحالات الطرفية على أجهزة حقيقية والتعامل مع التحذيرات كعمل لم ينتهِ بعد." } },
        { title: { en: "Presenting to parents", ar: "العرض أمام أولياء الأمور" }, body: { en: "Walking an audience through live apps and the Git history behind them.", ar: "اصطحاب الجمهور في جولة داخل تطبيقات مباشرة وسجلّ {{Git}} الذي يقف خلفها." } },
      ],
      showcase: {
        title: { en: "Parent Meeting 1: My Developer Journey", ar: "لقاء أولياء الأمور 1: رحلتي كمطوّر" },
        body: {
          en: "In Session 12, students demo ThreadDrop, FitForge and Masroofi Pro live, then open their GitHub history to show which parts they built by hand and which parts AI accelerated.",
          ar: "في الحصّة 12 يعرض الطلاب {{ThreadDrop}} و{{FitForge}} و{{Masroofi Pro}} مباشرة، ثم يفتحون سجلّ {{GitHub}} ليوضّحوا ما بنوه بأيديهم وما سرّعه الذكاء الاصطناعي.",
        },
        points: [
          { en: "Three working apps, each with its own repository", ar: "ثلاثة تطبيقات تعمل، لكلٍّ منها مستودعه الخاص" },
          { en: "Masroofi Pro live on a public URL, scanned by parents with a QR code", ar: "{{Masroofi Pro}} على رابط عام مباشر يفتحه أولياء الأمور برمز {{QR}}" },
          { en: "A verified GitHub engineering portfolio", ar: "ملف أعمال هندسي موثّق على {{GitHub}}" },
        ],
      },
    },
    {
      hash: "module-2",
      chip: { en: "Module 2 : Connect It", ar: "الوحدة 2 : اربطه" },
      title: [
        { en: "Cloud data, live APIs", ar: "بيانات سحابية وواجهات {{API}} حيّة" },
        { en: "and real AI apps.", ar: "وتطبيقات ذكاء اصطناعي حقيقية." },
      ],
      body: {
        en: "Students connect their apps to the world: REST APIs, Cloud Firestore and Firebase Auth, then the Gemini API running inside their own app. Every app is tested, secured and shipped as a web build and an Android APK.",
        ar: "يربط الطلاب تطبيقاتهم بالعالم: واجهات {{REST API}} و{{Cloud Firestore}} و{{Firebase Auth}}، ثم {{Gemini API}} يعمل داخل تطبيقهم. كل تطبيق يُختبَر ويُؤمَّن ويُطلَق كنسخة ويب وملف {{APK}} لأندرويد.",
      },
      stats: { en: "12 sessions · 3 apps · Web + Android APK", ar: "12 حصّة · 3 تطبيقات · ويب و{{APK}} أندرويد" },
      projects: [
        {
          id: "skycast",
          name: "SkyCast AI",
          icon: CloudSun,
          tone: "sky",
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
          tone: "orange",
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
          tone: "blue",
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
      tools: [
        { name: "Dart & Flutter MCP Server", group: "ai", when: "S1", use: { en: "Giving AI assistants real context about the project and its packages.", ar: "إعطاء مساعدي الذكاء الاصطناعي سياقاً حقيقياً عن المشروع وحزمه." } },
        { name: "Gemini API", group: "ai", when: "S6–S10", use: { en: "The model behind ChefLens AI, wrapped in an AiService interface.", ar: "النموذج الذي يشغّل {{ChefLens AI}}، مغلَّف بواجهة {{AiService}}." } },
        { name: "Cloud Firestore", group: "code", when: "S2–S5", use: { en: "Real-time cloud data for favorite cities and shared watchlists.", ar: "بيانات سحابية لحظية للمدن المفضّلة وقوائم المشاهدة المشتركة." } },
        { name: "Firebase Authentication", group: "code", when: "S4–S5", use: { en: "Sign-in for CineMatch users.", ar: "تسجيل الدخول لمستخدمي {{CineMatch}}." } },
        { name: "fl_chart & flutter_test", group: "code", when: "S3", use: { en: "Hourly UV and temperature charts, plus unit and widget tests.", ar: "رسوم الأشعة والحرارة بالساعة، مع اختبارات الوحدة و{{Widgets}}." } },
        { name: "Flutter DevTools", group: "code", when: "S5", use: { en: "Diagnosing a lifted-state bug in the Debug-the-Broken lab.", ar: "تشخيص خطأ في رفع الحالة خلال مختبر إصلاح الأعطال." } },
        { name: "FlutterFire CLI", group: "ship", when: "S6", use: { en: "Connecting the app to Firebase with flutterfire configure.", ar: "ربط التطبيق بـ {{Firebase}} عبر {{flutterfire configure}}." } },
        { name: "Firebase App Check", group: "ship", when: "S10", use: { en: "Protecting backend access before release.", ar: "حماية الوصول إلى الخادم قبل الإطلاق." } },
        { name: "Firebase Hosting", group: "ship", when: "S11–S12", use: { en: "Live links for every app, shared by QR code on Demo Day.", ar: "روابط مباشرة لكل تطبيق تُشارَك برموز {{QR}} في يوم العرض." } },
      ],
      techSkills: [
        { title: { en: "APIs & async data", ar: "واجهات {{API}} والبيانات غير المتزامنة" }, body: { en: "REST calls, JSON models and loading, error and data states that never leave a blank screen.", ar: "استدعاءات {{REST}} ونماذج {{JSON}} وحالات تحميل وخطأ وبيانات لا تترك شاشة فارغة أبداً." } },
        { title: { en: "Cloud & security", ar: "السحابة والأمان" }, body: { en: "Cloud Firestore, Firebase Auth, Security Rules and App Check.", ar: "{{Cloud Firestore}} و{{Firebase Auth}} و{{Security Rules}} و{{App Check}}." } },
        { title: { en: "AI inside the app", ar: "الذكاء الاصطناعي داخل التطبيق" }, body: { en: "Gemini behind a service interface, with prompts, temperature, memory and validated JSON output.", ar: "{{Gemini}} خلف واجهة خدمة، مع الأوامر و{{Temperature}} والذاكرة ومخرجات {{JSON}} متحقَّق منها." } },
        { title: { en: "Testing & release", ar: "الاختبار والإطلاق" }, body: { en: "Unit, widget and AI regression tests, Android APKs and live web builds.", ar: "اختبارات الوحدة و{{Widgets}} واختبارات انحدار للذكاء الاصطناعي، وملفات {{APK}} ونسخ ويب مباشرة." } },
      ],
      softSkills: [
        { title: { en: "Systematic debugging", ar: "تصحيح الأخطاء بمنهجية" }, body: { en: "Reproducing, isolating and fixing a planted bug instead of guessing.", ar: "إعادة إنتاج خطأ مقصود وعزله وإصلاحه بدلاً من التخمين." } },
        { title: { en: "Responsible AI use", ar: "الاستخدام المسؤول للذكاء الاصطناعي" }, body: { en: "Measuring cost and latency, and planning for what happens when the model fails.", ar: "قياس التكلفة وزمن الاستجابة، والتخطيط لما يحدث عندما يفشل النموذج." } },
        { title: { en: "Quality ownership", ar: "امتلاك الجودة" }, body: { en: "Writing test cases first and shipping only what passes them.", ar: "كتابة حالات الاختبار أولاً وإطلاق ما ينجح فيها فقط." } },
        { title: { en: "Demo Day confidence", ar: "الثقة في يوم العرض" }, body: { en: "A rehearsed 3-minute demo on several devices in front of parents.", ar: "عرض مُتمرَّن عليه مدّته 3 دقائق على عدّة أجهزة أمام أولياء الأمور." } },
      ],
      showcase: {
        title: { en: "Parent Meeting 2: Demo Day", ar: "لقاء أولياء الأمور 2: يوم العرض" },
        body: {
          en: "Parents scan QR codes and try SkyCast AI, CineMatch and ChefLens AI on their own phones while students present the full six-app portfolio.",
          ar: "يمسح أولياء الأمور رموز {{QR}} ويجرّبون {{SkyCast AI}} و{{CineMatch}} و{{ChefLens AI}} على هواتفهم بينما يعرض الطلاب ملف أعمالهم الكامل من ستّة تطبيقات.",
        },
        points: [
          { en: "Six apps, each live on the web, with Android APKs", ar: "ستّة تطبيقات، كلٌّ منها مباشر على الويب، مع ملفات {{APK}} لأندرويد" },
          { en: "A passed AI test report for ChefLens AI v1.0", ar: "تقرير اختبار ذكاء اصطناعي ناجح لـ {{ChefLens AI v1.0}}" },
          { en: "A complete GitHub engineering profile", ar: "حساب هندسي مكتمل على {{GitHub}}" },
        ],
      },
      addOn: {
        title: { en: "Optional add-on: Publish to Google Play", ar: "إضافة اختيارية: النشر على {{Google Play}}" },
        body: {
          en: "Students pick their strongest app and take it from laptop to a Google Play listing in three sessions.",
          ar: "يختار الطلاب أقوى تطبيقاتهم وينقلونه من الحاسوب إلى صفحة على {{Google Play}} خلال ثلاث حصص.",
        },
        sessions: [
          {
            n: 1,
            title: { en: "Store Readiness & Assets", ar: "جاهزية المتجر والمواد" },
            focus: { en: "Adaptive icon, screenshots, store copy, privacy and content declarations", ar: "أيقونة متكيّفة ولقطات شاشة ووصف المتجر وإقرارات الخصوصية والمحتوى" },
            output: { en: "Complete store listing asset pack", ar: "حزمة مواد كاملة لصفحة المتجر" },
          },
          {
            n: 2,
            title: { en: "Signing, Packaging & Upload", ar: "التوقيع والتحزيم والرفع" },
            focus: { en: "Upload keystore and flutter build appbundle", ar: "مفتاح الرفع و{{flutter build appbundle}}" },
            output: { en: "Signed .aab uploaded to Closed Testing", ar: "ملف {{.aab}} موقَّع مرفوع إلى الاختبار المغلق" },
          },
          {
            n: 3,
            title: { en: "Closed Testing, Bug Fixes & Go Live", ar: "الاختبار المغلق وإصلاح الأخطاء والإطلاق" },
            focus: { en: "14-day closed test, tester feedback and a version-bumped hotfix", ar: "اختبار مغلق لمدّة 14 يوماً وملاحظات المختبِرين وإصلاح بإصدار جديد" },
            output: { en: "Live or submitted Google Play listing", ar: "صفحة على {{Google Play}} منشورة أو مُقدَّمة للمراجعة" },
          },
        ],
        note: {
          en: "Publishing runs through a parent or school account. Google requires account owners to be 18 or older, and new personal accounts need 12 testers over 14 days of closed testing.",
          ar: "يتم النشر عبر حساب وليّ الأمر أو المدرسة، لأن {{Google}} يشترط أن يكون مالك الحساب 18 عاماً أو أكثر، وتحتاج الحسابات الشخصية الجديدة إلى 12 مختبِراً لمدّة 14 يوماً من الاختبار المغلق.",
        },
      },
    },
  ],
};

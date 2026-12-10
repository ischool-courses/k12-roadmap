import { createFileRoute } from "@tanstack/react-router";
import { CoursePage } from "@/components/course/CoursePage";
import { GRADE_8 } from "@/lib/courses/grade8";

const description =
  "Grade 8 App Engineers: hand-code six Flutter apps in VS Code, scale them with GitHub Copilot and Google Antigravity, connect Firebase and the Gemini API, and ship live web builds and Android APKs.";

export const Route = createFileRoute("/grade-8")({
  head: () => ({
    meta: [
      { title: "Grade 8 — App Engineers · iSchool Roadmap" },
      { name: "description", content: description },
      { property: "og:title", content: "Grade 8 — App Engineers" },
      { property: "og:description", content: description },
    ],
  }),
  component: () => <CoursePage course={GRADE_8} />,
});

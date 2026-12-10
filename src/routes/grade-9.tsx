import { createFileRoute } from "@tanstack/react-router";
import { CoursePage } from "@/components/course/CoursePage";
import { GRADE_9 } from "@/lib/courses/grade9";

const description =
  "Grade 9 Web Builders: hand-code responsive sites and JavaScript apps in Cursor, then build Node.js and MongoDB backends with secure logins and server-side AI, and launch six live projects.";

export const Route = createFileRoute("/grade-9")({
  head: () => ({
    meta: [
      { title: "Grade 9 — Web Builders · iSchool Roadmap" },
      { name: "description", content: description },
      { property: "og:title", content: "Grade 9 — Web Builders" },
      { property: "og:description", content: description },
    ],
  }),
  component: () => <CoursePage course={GRADE_9} />,
});

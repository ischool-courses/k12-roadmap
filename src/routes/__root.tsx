import { withBase } from "@/lib/base";
import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { LanguageProvider } from "@/components/i18n/LanguageContext";
import { BackToTopButton } from "@/components/BackToTopButton";



import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-semibold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "iSchool K-12 Coding & Tech Roadmap" },
      { name: "description", content: "The complete K-12 coding and technology curriculum. From block-based logic to AI and 3D game engineering — turning screen time into professional skills." },
      { property: "og:title", content: "iSchool K-12 Coding & Tech Roadmap" },
      { property: "og:description", content: "The complete K-12 coding and technology curriculum. From block-based logic to AI and 3D game engineering — turning screen time into professional skills." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "iSchool K-12 Coding & Tech Roadmap" },
      { name: "twitter:description", content: "The complete K-12 coding and technology curriculum. From block-based logic to AI and 3D game engineering — turning screen time into professional skills." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/36ec090c-058a-4b6f-8789-f72b8b000d68/id-preview-d89f1d8b--a30088a9-aeba-4d64-969e-267ed096f4b3.lovable.app-1778513300792.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/36ec090c-058a-4b6f-8789-f72b8b000d68/id-preview-d89f1d8b--a30088a9-aeba-4d64-969e-267ed096f4b3.lovable.app-1778513300792.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: withBase("/favicon.ico") },
    ],

  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <LanguageProvider>
      <Outlet />
      <BackToTopButton />
    </LanguageProvider>
  );
}


import { withBase } from "@/lib/base";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import ischoolLogo from "@/assets/ischool-logo.webp";
import { useLang } from "@/components/i18n/LanguageContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { GRADES } from "@/lib/curriculum";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

function smoothScrollTo(hash: string) {
  const el = document.getElementById(hash);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function SiteHeader() {
  const { lang } = useLang();
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Handle in-page hash links smoothly when already on the target route
  useEffect(() => {
    const handler = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) smoothScrollTo(hash);
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  const onModuleClick = (e: React.MouseEvent, to: string, hash: string) => {
    setOpen(false);
    setMobileOpen(false);
    if (currentPath === to) {
      e.preventDefault();
      history.replaceState(null, "", `${withBase(to)}#${hash}`);
      smoothScrollTo(hash);
    } else {
      e.preventDefault();
      navigate({ to, hash });
    }
  };

  const onGradeClick = (e: React.MouseEvent, to: string) => {
    setOpen(false);
    setMobileOpen(false);
    if (currentPath === to) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      e.preventDefault();
      navigate({ to });
    }
  };

  const curriculumLabel = lang === "ar" ? "منهج K12" : "K12 Curriculum";
  const isCurriculumActive = currentPath.startsWith("/grade-");

  return (
    <header className="sm:px-6 md:px-8 sm:pt-4" data-pdf-hide>
      <div className="relative max-w-7xl mx-auto bg-card/95 backdrop-blur border border-[#E6EDF1] rounded-none sm:rounded-full border-x-0 sm:border-x px-4 sm:px-5 md:px-8 py-3 flex items-center gap-2 sm:gap-4 md:gap-8 shadow-sm">
        <Link
          to="/"
          className="flex items-center shrink-0 hover:opacity-80 transition-opacity"
        >
          <img src={ischoolLogo} alt="iSchool" className="h-7 sm:h-8 md:h-9 w-auto" />
        </Link>


        {/* Desktop nav */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex flex-1 items-center justify-center gap-1"
        >
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              aria-current={isCurriculumActive ? "page" : undefined}
              className={
                "relative inline-flex items-center gap-1 font-semibold text-sm px-3 py-2 rounded-full transition-colors outline-none " +
                (isCurriculumActive
                  ? "text-primary bg-primary/5"
                  : "text-foreground hover:text-primary hover:bg-primary/5")
              }
            >
              {curriculumLabel}
              <ChevronDown className="w-4 h-4" aria-hidden />
            </PopoverTrigger>
            <PopoverContent
              align="center"
              sideOffset={12}
              className="w-max max-w-[95vw] p-6 bg-card border border-[#E6EDF1] rounded-2xl shadow-pop"
            >
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-5">
                {GRADES.map((grade) => {
                  const to = `/grade-${grade.g}`;
                  const gradeLabel =
                    lang === "ar" ? `الصفّ ${grade.g}` : `Grade ${grade.g}`;
                  const name = lang === "ar" ? grade.ar : grade.en;
                  return (
                    <div key={grade.g} className="min-w-0">
                      <a
                        href={withBase(to)}
                        onClick={(e) => onGradeClick(e, to)}
                        className="block group"
                      >
                        <div className="text-sm font-bold uppercase tracking-wide text-accent">
                          {gradeLabel}
                        </div>
                        <div className="text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                          {name}
                        </div>
                      </a>
                      {grade.modules.length > 0 && (
                        <ul className="mt-2 ms-4 ps-3 border-s border-border/60 space-y-1">
                          {grade.modules.map((m) => (
                            <li key={m.hash}>
                              <a
                                href={`${to}#${m.hash}`}
                                onClick={(e) => onModuleClick(e, to, m.hash)}
                                className="block whitespace-nowrap text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                              >
                                {lang === "ar" ? m.ar : m.en}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>
        </nav>

        {/* Right cluster */}
        <div className="ms-auto flex items-center gap-4 sm:gap-5">
          <LanguageToggle />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              className="lg:hidden inline-flex items-center justify-center text-foreground hover:text-primary transition-colors"
              aria-label={lang === "ar" ? "القائمة" : "Menu"}
            >
              <Menu className="w-5 h-5" />
            </SheetTrigger>
            <SheetContent side={lang === "ar" ? "left" : "right"} className="w-80 overflow-y-auto">
              <SheetTitle className="mb-4">
                {lang === "ar" ? "منهج K12" : "K12 Curriculum"}
              </SheetTitle>
              <Accordion type="single" collapsible className="w-full">
                {GRADES.map((grade) => {
                  const to = `/grade-${grade.g}`;
                  const gradeLabel =
                    lang === "ar" ? `الصفّ ${grade.g}` : `Grade ${grade.g}`;
                  const name = lang === "ar" ? grade.ar : grade.en;
                  const active = currentPath === to;
                  return (
                    <AccordionItem key={grade.g} value={`g${grade.g}`} className="border-b border-border/60">
                      <div className="flex items-center">
                        <a
                          href={withBase(to)}
                          onClick={(e) => onGradeClick(e, to)}
                          className={
                            "flex-1 py-3 ps-2 text-sm font-semibold " +
                            (active ? "text-primary" : "text-foreground hover:text-primary")
                          }
                        >
                          <span className="block text-[10px] uppercase tracking-wider text-accent font-semibold">
                            {gradeLabel}
                          </span>
                          {name}
                        </a>
                        {grade.modules.length > 0 && (
                          <AccordionTrigger className="px-2 py-3 hover:no-underline" />
                        )}
                      </div>
                      {grade.modules.length > 0 && (
                        <AccordionContent className="pb-2 ps-4">
                          <ul className="flex flex-col gap-1">
                            {grade.modules.map((m) => (
                              <li key={m.hash}>
                                <a
                                  href={`${to}#${m.hash}`}
                                  onClick={(e) => onModuleClick(e, to, m.hash)}
                                  className="block rounded-lg px-2 py-1.5 text-xs text-muted-foreground hover:text-primary hover:bg-primary/5"
                                >
                                  {lang === "ar" ? m.ar : m.en}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      )}
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

import { withBase } from "@/lib/base";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

type Props = {
  g: number;
  to: string;
  active: boolean;
  label: string;
  currentPath: string;
  lang: "en" | "ar";
};

const GRADE_MODULES: Record<number, { hash: string; en: string; ar: string }[]> = {
  1: [
    { hash: "module-1", en: "Module 1 : Hello Tech", ar: "الوحدة 1 : مرحباً بالتقنية" },
    { hash: "module-2", en: "Module 2 : AI Lab", ar: "الوحدة 2 : مختبر الذكاء الاصطناعي" },
  ],
  2: [
    { hash: "module-1", en: "Module 1 : Code & Think", ar: "الوحدة 1 : برمج وفكّر" },
    { hash: "module-2", en: "Module 2 : Game Makers", ar: "الوحدة 2 : صُنّاع الألعاب" },
  ],
  5: [
    { hash: "module-1", en: "Module 1 : Python Starters", ar: "الوحدة 1 : منطلقو بايثون" },
    { hash: "module-2", en: "Module 2 : Super Python", ar: "الوحدة 2 : بايثون الخارق" },
  ],
  6: [
    { hash: "module-1", en: "Module 1 : Game Studio", ar: "الوحدة 1 : استوديو الألعاب" },
    { hash: "module-2", en: "Module 2 : Pixel Heroes", ar: "الوحدة 2 : أبطال البكسل" },
  ],
  7: [
    { hash: "module-1", en: "Module 1 : UI/UX Design", ar: "الوحدة 1 : تصميم واجهات وتجربة المستخدم" },
    { hash: "module-2", en: "Module 2 : Web Design & UX Principles", ar: "الوحدة 2 : تصميم الويب ومبادئ تجربة المستخدم" },
  ],
  11: [
    { hash: "module-1", en: "Module 1 : Reality Studio", ar: "الوحدة 1 : استوديو الواقع" },
    { hash: "module-2", en: "Module 2 : The Last Stand", ar: "الوحدة 2 : الصمود الأخير" },
  ],
};

function smoothScrollTo(hash: string) {
  const el = document.getElementById(hash);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function GradeNavDesktopItem({ g, to, active, label, currentPath, lang }: Props) {
  const navigate = useNavigate();
  const modules = GRADE_MODULES[g];

  if (modules) {
    const onItemClick = (e: React.MouseEvent, hash: string) => {
      if (currentPath === to) {
        e.preventDefault();
        history.replaceState(null, "", `${withBase(to)}#${hash}`);
        smoothScrollTo(hash);
      } else {
        e.preventDefault();
        navigate({ to, hash });
      }
    };
    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-current={active ? "page" : undefined}
          className={
            "relative inline-flex items-center gap-0.5 font-semibold text-[12px] xl:text-[13px] px-1 xl:px-1.5 py-1 rounded-lg transition-colors whitespace-nowrap outline-none " +
            (active ? "text-primary" : "text-foreground hover:text-primary")
          }
        >
          {label}
          <ChevronDown className="w-3 h-3" aria-hidden />
          {active && (
            <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-primary rounded-full" />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="center"
          className="bg-card border border-[#E6EDF1] shadow-lg rounded-xl p-1 min-w-[14rem]"
        >
          {modules.map((m) => (
            <DropdownMenuItem asChild key={m.hash}>
              <a
                href={`${to}#${m.hash}`}
                onClick={(e) => onItemClick(e, m.hash)}
                className="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold text-foreground hover:!text-primary hover:!bg-primary/5 focus:!text-primary focus:!bg-primary/5"
              >
                {lang === "ar" ? m.ar : m.en}
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={
        "relative font-semibold text-[12px] xl:text-[13px] px-1 xl:px-1.5 py-1 rounded-lg transition-colors whitespace-nowrap " +
        (active ? "text-primary" : "text-foreground hover:text-primary")
      }
    >
      {label}
      {active && (
        <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-primary rounded-full" />
      )}
    </Link>
  );
}

export function GradeNavMobileItem({ g, to, active, label, currentPath, lang }: Props) {
  const navigate = useNavigate();
  const modules = GRADE_MODULES[g];

  if (modules) {
    const onItemClick = (e: React.MouseEvent, hash: string) => {
      if (currentPath === to) {
        e.preventDefault();
        history.replaceState(null, "", `${withBase(to)}#${hash}`);
        smoothScrollTo(hash);
      } else {
        e.preventDefault();
        navigate({ to, hash });
      }
    };
    return (
      <Accordion type="single" collapsible defaultValue={active ? `g${g}` : undefined}>
        <AccordionItem value={`g${g}`} className="border-0">
          <AccordionTrigger
            className={
              "rounded-xl px-4 py-3 text-base font-semibold transition-colors hover:no-underline " +
              (active ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted")
            }
          >
            {label}
          </AccordionTrigger>
          <AccordionContent className="pb-1 pt-1">
            <div className="flex flex-col gap-1 ps-3">
              {modules.map((m) => (
                <a
                  key={m.hash}
                  href={`${to}#${m.hash}`}
                  onClick={(e) => onItemClick(e, m.hash)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-foreground hover:text-primary hover:bg-primary/5"
                >
                  {lang === "ar" ? m.ar : m.en}
                </a>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }

  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={
        "rounded-xl px-4 py-3 text-base font-semibold transition-colors " +
        (active ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted")
      }
    >
      {label}
    </Link>
  );
}

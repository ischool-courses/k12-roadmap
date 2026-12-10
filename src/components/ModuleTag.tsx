type Props = {
  number: 1 | 2;
  name: string;
  nameAr?: string;
  lang?: "en" | "ar";
};

export function ModuleTag({ number, name, nameAr, lang = "en" }: Props) {
  const label =
    lang === "ar" && nameAr
      ? `الوحدة ${number} : ${nameAr}`
      : `Module ${number} : ${name}`;
  return (
    <div className="inline-flex mb-4 sm:mb-6">
      <span className="inline-flex items-center rounded-full module-chip px-4 py-1.5 text-sm font-semibold whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

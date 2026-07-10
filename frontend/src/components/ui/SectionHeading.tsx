type SectionHeadingProps = {
  title: string;
  subtitle: string;
  align?: "center" | "left";
};

export function SectionHeading({ title, subtitle, align = "center" }: SectionHeadingProps) {
  return (
    <header className={align === "center" ? "text-center" : "text-left"}>
      <h2 className="font-display text-balance text-3xl font-semibold text-slate-950 dark:text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
        {subtitle}
      </p>
    </header>
  );
}

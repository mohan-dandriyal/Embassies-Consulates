import type { ReactNode } from "react";

type SectionHeaderProps = {
  id: string;
  subtitle: string;
  title: ReactNode;
  description?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export default function SectionHeader({
  id,
  subtitle,
  title,
  description,
  as: Heading = "h2",
  align = "left",
  tone = "light",
}: SectionHeaderProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  const line = <span aria-hidden="true" className="h-0.5 w-6 shrink-0 bg-current" />;

  return (
    <header className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p
        className={`mb-3 flex items-center gap-3 font-sans text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm ${centered ? "justify-center" : ""} ${dark ? "text-[#e7b94e]" : "text-[#8b6416]"}`}
      >
        {line}
        {subtitle}
        {centered && line}
      </p>
      <Heading
        id={id}
        className={`font-heading text-[28px] leading-[1.15] font-bold tracking-[-0.025em] sm:text-4xl lg:text-[40px] ${dark ? "text-white" : "text-primary"}`}
      >
        {title}
      </Heading>
      {description && (
        <p className={`mt-3 max-w-[650px] font-sans text-base leading-[1.75] ${centered ? "mx-auto" : ""} ${dark ? "text-white/80" : "text-slate-700"}`}>
          {description}
        </p>
      )}
    </header>
  );
}

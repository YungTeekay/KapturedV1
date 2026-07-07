import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Small bronze eyebrow label above the title. */
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  /** Heading level for correct document outline. */
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  const titleSize =
    Tag === "h1"
      ? "text-5xl sm:text-6xl 2xl:text-8xl"
      : "text-3xl sm:text-5xl";

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-accent-strong">
          {eyebrow}
        </p>
      )}
      <Tag className={`${titleSize} font-normal leading-tight`}>{title}</Tag>
      {intro && (
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">{intro}</p>
      )}
    </div>
  );
}

import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium tracking-tight rounded-sm transition-colors duration-200 ease-out disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap";

const sizes: Record<Size, string> = {
  md: "text-xs px-5 py-2.5",
  lg: "text-base px-7 py-3.5",
};

const variants: Record<Variant, string> = {
  // Ink fill; bronze on hover (the one accent moment).
  primary:
    "bg-ink text-bg hover:bg-accent hover:text-ink focus-visible:bg-accent focus-visible:text-ink",
  // Hairline outline, fills to ink on hover.
  secondary:
    "border border-ink text-ink hover:bg-ink hover:text-bg",
  // Text-only; bronze underline appears on hover.
  ghost:
    "text-ink hover:text-accent-strong underline decoration-transparent hover:decoration-accent-strong underline-offset-4 px-1 py-1",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

/** Primary / secondary / ghost button. Renders <Link> when given href, else <button>. */
export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkRest } = rest as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as ButtonAsButton;
  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}

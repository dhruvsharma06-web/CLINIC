import type { ComponentPropsWithoutRef, ElementType } from "react";

type Tone = "white" | "tint" | "deep" | "glass";

const TONES: Record<Tone, string> = {
  white: "bg-surface text-ink",
  tint: "bg-brand-100 text-ink",
  deep: "bg-brand-900 text-brand-50",
  glass: "glass text-ink",
};

type CardProps<E extends ElementType> = {
  as?: E;
  tone?: Tone;
  interactive?: boolean;
} & ComponentPropsWithoutRef<E>;

/** Every piece of content sits in a Card (brief: "Everything boxed"). */
export function Card<E extends ElementType = "div">({
  as,
  tone = "white",
  interactive = false,
  className = "",
  ...rest
}: CardProps<E>) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      className={[
        "rounded-[var(--radius-card)] p-6 sm:p-8 shadow-[var(--shadow-card)]",
        TONES[tone],
        interactive
          ? "transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
          : "",
        className,
      ].join(" ")}
      {...rest}
    />
  );
}

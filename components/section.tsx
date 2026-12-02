import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  /** Puts the title beside the content on large screens. */
  split?: boolean;
  children: ReactNode;
};

export function Section({ id, title, split = false, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`wrap grid gap-10 py-14 md:py-20 ${split ? "lg:grid-cols-[13rem_1fr]" : "md:gap-12"}`}
    >
      <h2
        id={`${id}-title`}
        className="text-[clamp(2.125rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.04em]"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

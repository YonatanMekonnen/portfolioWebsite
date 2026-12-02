import type { ReactNode } from "react";

type SectionProps = { id: string; title: string; children: ReactNode };

export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="flex flex-col gap-10 border-t border-line px-5 py-20 md:gap-12 md:px-14 md:py-28"
    >
      <h2
        id={`${id}-title`}
        className="reveal text-[clamp(2.125rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.04em]"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

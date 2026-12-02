import { site } from "@/content/site";
import { Section } from "./section";

export function Leadership() {
  return (
    <Section id="leadership" title="How I lead" split>
      <ul className="flex flex-col gap-10 lg:gap-12">
        {site.leadership.map((item) => (
          <li key={item.title} className="grid gap-3 lg:grid-cols-2 lg:gap-10">
            <h3 className="text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-tight tracking-[-0.03em]">
              {item.title}
            </h3>
            <p className="max-w-[52ch] text-pretty text-[17px] leading-relaxed text-soft">{item.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

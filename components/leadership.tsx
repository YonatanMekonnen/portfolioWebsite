import { site } from "@/content/site";
import { Section } from "./section";

export function Leadership() {
  return (
    <Section id="leadership" title="How I lead">
      <ul className="grid gap-x-16 md:grid-cols-2">
        {site.leadership.map((item) => (
          <li key={item.title} className="reveal flex flex-col gap-3 border-t border-line py-8">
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

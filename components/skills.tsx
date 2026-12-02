import { site } from "@/content/site";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills" title="What I work with">
      <div className="grid gap-10 md:grid-cols-3">
        {site.skills.map((group) => (
          <div key={group.title} className="reveal flex flex-col gap-4">
            <h3 className="text-[22px] font-medium tracking-[-0.02em]">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="border border-line px-3 py-1.5 font-mono text-sm text-soft">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

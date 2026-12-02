import { site } from "@/content/site";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills" title="What I work with">
      <div className="grid gap-10 md:grid-cols-3">
        {site.skills.map((group) => (
          <div key={group.title} className="flex flex-col gap-3">
            <h3 className="text-[22px] font-medium tracking-[-0.02em]">{group.title}</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-[17px] md:grid-cols-1 leading-relaxed text-soft">
              {group.items.map((item) => (
                <li key={item}>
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

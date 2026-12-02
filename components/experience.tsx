import { site } from "@/content/site";
import { Section } from "./section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {site.experience.map((job) => (
          <li
            key={job.period}
            className="reveal grid gap-3 border-t border-line py-7 lg:grid-cols-[13rem_1fr_1.2fr] lg:gap-10"
          >
            <p className="font-mono text-sm leading-7 text-muted">{job.period}</p>
            <div>
              <h3 className="text-[22px] font-medium leading-7 tracking-[-0.02em]">{job.role}</h3>
              <p className="mt-1 text-muted">{job.company}</p>
            </div>
            <p className="max-w-[60ch] text-pretty text-[17px] leading-relaxed text-soft">{job.summary}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

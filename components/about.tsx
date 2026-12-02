import { site } from "@/content/site";
import { Section } from "./section";

export function About() {
  const { statement, credentials } = site.about;

  return (
    <Section id="about" title="About">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <p className="reveal max-w-[38ch] text-pretty text-[clamp(1.375rem,2.2vw,2rem)] leading-snug tracking-[-0.02em]">
          {statement}
        </p>
        <dl className="reveal flex flex-col gap-6">
          {credentials.map((item) => (
            <div key={item.title}>
              <dt className="font-medium">{item.title}</dt>
              <dd className="mt-1 text-muted">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

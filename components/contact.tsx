import { site } from "@/content/site";
import { Section } from "./section";

export function Contact() {
  const { github, email, linkedin, resume } = site.links;
  const primary = email
    ? { label: email, href: `mailto:${email}` }
    : { label: "Find me on GitHub", href: github };
  const others = [
    linkedin && { label: "LinkedIn", href: linkedin },
    email && { label: "GitHub", href: github },
    resume && { label: "Resume (PDF)", href: resume, download: true },
  ].filter((link) => !!link);

  return (
    <Section id="contact" title="Get in touch">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <a
          href={primary.href}
          className="reveal w-fit break-words border-b-2 border-signal pb-2 text-[clamp(1.25rem,4vw,3.5rem)] font-medium leading-tight tracking-[-0.04em] transition-colors duration-200 hover:text-signal"
        >
          {primary.label}
        </a>
        {others.length > 0 && (
          <ul className="flex flex-wrap gap-7">
            {others.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  download={link.download}
                  className="flex min-h-11 items-center transition-colors duration-200 hover:text-signal"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}

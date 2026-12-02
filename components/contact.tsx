import { site } from "@/content/site";

/** The closing panel: the hero's signal color, used once at full size. */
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
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-signal text-ground [&_:focus-visible]:outline-ground"
    >
      <div className="wrap flex flex-col gap-10 py-14 md:py-20">
        <h2
          id="contact-title"
          className="text-[clamp(2.125rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.04em]"
        >
          Get in touch
        </h2>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <a
            href={primary.href}
            className="flex min-h-11 w-fit items-end break-words border-b-2 border-ground pb-2 text-[clamp(1.25rem,4vw,3.5rem)] font-medium leading-tight tracking-[-0.04em] transition-colors duration-200 hover:border-transparent"
          >
            {primary.label}
          </a>
          {others.length > 0 && (
            <ul className="flex flex-wrap gap-x-7">
              {others.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    download={link.download}
                    className="flex min-h-11 items-center font-medium underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-current"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

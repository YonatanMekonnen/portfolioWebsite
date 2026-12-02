import { site } from "@/content/site";

export function Contact() {
  const { github, email, linkedin, resume } = site.links;
  const links = [
    email && { label: email, href: `mailto:${email}` },
    linkedin && { label: "LinkedIn", href: linkedin },
    { label: "GitHub", href: github },
    resume && { label: "Resume (PDF)", href: resume, download: true },
  ].filter((link) => !!link);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="wrap flex flex-col gap-4 py-14 md:py-20 lg:flex-row lg:items-center lg:justify-between"
    >
      <h2 id="contact-title" className="text-2xl font-medium tracking-[-0.02em]">
        Get in touch
      </h2>
      <ul className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              download={link.download}
              className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-signal"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

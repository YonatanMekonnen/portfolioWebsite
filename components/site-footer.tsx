import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 py-6 text-sm text-muted">
      <p>{site.title}</p>
      <a
        href="#top"
        className="flex min-h-11 items-center transition-colors duration-200 hover:text-ink"
      >
        Back to top
      </a>
    </footer>
  );
}

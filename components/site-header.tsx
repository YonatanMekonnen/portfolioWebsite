"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 48rem)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-20 bg-ground">
      <div className="wrap flex items-center justify-between py-3 md:py-5">
        <a href="#top" className="flex min-h-11 items-center font-semibold tracking-[-0.03em]">
          {site.name}
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="flex size-11 flex-col items-center justify-center gap-1.5 rounded-md border border-edge md:hidden"
        >
          <span
            className={`h-0.5 w-4 bg-ink transition-transform duration-200 ${open ? "translate-y-1 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-4 bg-ink transition-transform duration-200 ${open ? "-translate-y-1 -rotate-45" : ""}`}
          />
        </button>

        <nav
          id="site-nav"
          aria-label="Primary"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-y border-line bg-ground px-5 py-2 md:static md:flex md:flex-row md:gap-8 md:border-0 md:p-0`}
        >
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center text-lg transition-colors duration-200 hover:text-signal md:min-h-11 md:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

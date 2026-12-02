import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = { title: `Page not found, ${site.name}` };

export default function NotFound() {
  return (
    <main className="wrap flex min-h-svh flex-col items-start justify-center gap-6">
      <h1 className="text-[clamp(2.375rem,6.6vw,6rem)] font-medium leading-[0.98] tracking-[-0.045em]">
        This page isn&apos;t here.
      </h1>
      <p className="max-w-[46ch] text-[17px] leading-relaxed text-soft">
        The link may be old or mistyped. The home page has my experience, resume and contact details.
      </p>
      <Link
        href="/"
        className="inline-flex h-12 items-center rounded-md bg-ink px-6 text-[15px] font-medium text-ground transition-colors duration-200 hover:bg-signal"
      >
        Go to the home page
      </Link>
    </main>
  );
}

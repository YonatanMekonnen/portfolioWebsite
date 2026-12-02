import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { SignalCanvas } from "./signal-canvas";
import { SignalStill } from "./signal-still";

const delay = (s: number) => ({ "--delay": `${s}s` }) as CSSProperties;

export function Hero() {
  const { headline, summary, signal, facts } = site.hero;
  const { resume } = site.links;

  return (
    <section aria-labelledby="headline" className="flex min-h-[calc(100svh-4.25rem)] flex-col md:min-h-[calc(100svh-5.25rem)]">
      <div className="relative min-h-56 flex-1 md:min-h-64">
        <SignalCanvas
          label={`Noisy lines labelled ${signal.from} pass through a gate and leave as one clean line labelled ${signal.to}`}
        >
          <SignalStill />
        </SignalCanvas>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0">
          <div className="wrap flex justify-between text-sm text-muted">
            <span>{signal.from}</span>
            <span>{signal.to}</span>
          </div>
        </div>
      </div>

      <div className="wrap flex flex-col gap-8 pb-10 pt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pb-12">
        <h1
          id="headline"
          className="rise text-[clamp(2.375rem,11.5vw,2.75rem)] font-medium leading-[0.98] tracking-[-0.045em] md:text-[clamp(2.75rem,6.6vw,6rem)]"
          style={delay(0.1)}
        >
          <span className="block">{headline.lead}</span>
          {headline.rest.map((line) => (
            <span key={line} className="block text-muted">
              {line}
            </span>
          ))}
        </h1>
        <div className="rise flex max-w-lg flex-col gap-6 lg:max-w-[27.5rem]" style={delay(0.25)}>
          <p className="text-pretty text-[17px] leading-relaxed text-soft">{summary}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-md bg-ink px-6 text-[15px] font-medium text-ground transition-colors duration-200 hover:bg-signal"
            >
              Get in touch
            </a>
            <a
              href={resume ?? "#experience"}
              download={resume ? true : undefined}
              className="inline-flex h-12 items-center justify-center rounded-md border border-edge px-6 text-[15px] font-medium transition-colors duration-200 hover:border-ink"
            >
              {resume ? "Download resume" : "See experience"}
            </a>
          </div>
        </div>
      </div>

      <div className="wrap rise" style={delay(0.4)}>
        <dl className="grid gap-5 border-t border-line py-6 sm:grid-cols-3 md:pb-8">
          {facts.map((fact) => (
            <div key={fact.value} className="flex flex-col gap-1">
              <dt className="text-xl font-medium tracking-[-0.02em]">{fact.value}</dt>
              <dd className="text-sm text-muted">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

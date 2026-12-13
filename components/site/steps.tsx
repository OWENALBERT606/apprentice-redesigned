import type { CSSProperties } from "react";
import { Container, Heading } from "./ui";

/** Numbered steps on navy, joined by a line that draws on scroll. */
export function Steps({
  title,
  steps,
}: {
  title: string;
  /** The line is timed for exactly three. */
  steps: { title: string; text: string }[];
}) {
  return (
    <section className="bg-brand-navy py-12 text-white lg:py-16">
      <Container>
        <div data-reveal className="max-w-2xl">
          <Heading>{title}</Heading>
        </div>
        <ol className="steps relative mt-9 grid gap-10 md:grid-cols-3 md:gap-8">
          <li
            aria-hidden
            role="presentation"
            className="absolute bottom-0 left-[27px] top-0 w-0.5 bg-white/15 md:bottom-auto md:left-0 md:right-0 md:top-[27px] md:h-0.5 md:w-auto"
          >
            <span className="steps-line block size-full origin-top bg-brand-sky md:origin-left" />
          </li>
          {steps.map((step, index) => {
            const order = { "--i": index } as CSSProperties;
            return (
              <li
                key={step.title}
                style={order}
                className="relative flex gap-5 md:block"
              >
                <span
                  aria-hidden
                  className="step-number grid size-14 shrink-0 place-items-center rounded-full border-2 border-brand-sky bg-brand-sky text-2xl font-semibold text-brand-navy"
                >
                  {index + 1}
                </span>
                <div data-reveal style={order} className="md:mt-5">
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-white/85">
                    {step.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

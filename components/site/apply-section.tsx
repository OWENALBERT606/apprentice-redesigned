import Link from "next/link";
import { ArrowUpRight, HandHelping } from "lucide-react";
import { ApplicationForm } from "./application-form";
import { Container, Heading, IconBadge, contactHref } from "./ui";

/** The funding form on the Work with us page. */
export function ApplySection() {
  return (
    <section className="bg-brand-mist py-12 lg:py-16">
      <Container className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
        <div className="self-start lg:sticky lg:top-28">
          <div data-reveal="left">
            <Heading>Have a project that needs support?</Heading>
            <p className="mt-5 text-lg leading-relaxed text-brand-slate">
              People and groups with a project that helps their community can
              ask us for funding at any time. Tell us about it and we&apos;ll
              reply by email.
            </p>
          </div>
          <Link
            data-reveal="left"
            href={contactHref("volunteer")}
            className="group mt-8 flex gap-5 rounded-[20px] bg-white p-5 transition-colors hover:text-brand-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue sm:p-6"
          >
            <IconBadge icon={HandHelping} />
            <span className="flex-1">
              <span className="block text-xl font-semibold">
                Volunteer instead
              </span>
              <span className="mt-1 block leading-relaxed text-brand-slate">
                Mentor, teach or lend a skill.
              </span>
            </span>
            <ArrowUpRight
              aria-hidden
              className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
        <div id="apply" data-reveal="right" className="scroll-mt-6">
          <ApplicationForm kind="FUNDING">
            <Heading>Apply for funding</Heading>
            <p className="mb-7 mt-4 text-lg leading-relaxed text-brand-slate">
              Tell us about your project and what it would take to make it
              happen.
            </p>
          </ApplicationForm>
        </div>
      </Container>
    </section>
  );
}

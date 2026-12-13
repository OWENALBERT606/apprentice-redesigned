import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { donationMethods } from "@/components/site/content";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { programs } from "@/components/site/programs";
import { Steps } from "@/components/site/steps";
import { Container, Heading, IconBadge } from "@/components/site/ui";

const description =
  "Support education, clean water, health, skills and women's businesses in South Sudan with a gift to APPRENTICE.";

export const metadata: Metadata = {
  title: "Donate | APPRENTICE",
  description,
  alternates: { canonical: "/donate" },
  openGraph: { title: "Donate to APPRENTICE", description, url: "/donate" },
};

const steps = [
  {
    title: "Tell us what you'd like to support",
    text: "Pick a program, or leave it to us to use your gift where it is needed.",
  },
  {
    title: "We reply by email",
    text: "We'll send you the ways to give and answer any questions you have.",
  },
  {
    title: "Send your gift",
    text: "Give once or regularly, in the way that suits you.",
  },
];

export default function DonatePage() {
  return (
    <div className="overflow-x-clip bg-white text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title="Donate"
          trail={[{ href: "/", label: "Home" }, { label: "Donate" }]}
          image="/6621760575653donations-img-11.jpg"
          alt="Clean water running from a tap into a cupped hand"
        />

        {/* What to support, beside the form it fills in */}
        <section className="bg-brand-mist py-12 lg:py-16">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-14">
            <div>
              <div data-reveal="left">
                <Heading>Choose where your gift helps</Heading>
                <p className="mt-5 text-lg leading-relaxed text-brand-slate">
                  Select a program and we&apos;ll add it to your message, or go
                  straight to the form.
                </p>
              </div>
              <ul className="mt-8 grid gap-3">
                {programs.map((program, index) => (
                  <li
                    key={program.slug}
                    data-reveal="left"
                    style={{ "--i": index % 3 } as CSSProperties}
                  >
                    <Link
                      href={`/donate?program=${program.slug}#contact`}
                      className="group flex items-center gap-4 rounded-[20px] bg-white p-4 text-lg font-semibold leading-snug transition-colors hover:text-brand-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue sm:pr-6"
                    >
                      <IconBadge icon={program.icon} />
                      {program.title}
                      <ArrowUpRight
                        aria-hidden
                        className="ml-auto size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <div
                data-reveal="photo"
                className="relative mt-6 aspect-[16/9] overflow-clip rounded-[20px]"
              >
                <Image
                  src="/photos/school-lunch.jpg"
                  alt="Schoolchildren in uniform lining up with their plates"
                  fill
                  sizes="(min-width: 1024px) 660px, 110vw"
                  className="parallax object-cover object-[50%_46%]"
                />
              </div>
            </div>
            {/* Next.js won't scroll to a sticky element, so the id sits outside. */}
            <div id="contact" className="scroll-mt-6">
              <div data-reveal="right" className="lg:sticky lg:top-24">
                <Suspense>
                  <ContactForm
                    className="bg-white"
                    defaultTopic="donate"
                    programs={programs.map(({ slug, title }) => ({ slug, title }))}
                  >
                    <Heading>Start your donation</Heading>
                    <p className="mb-7 mt-4 text-lg leading-relaxed text-brand-slate">
                      No payment is taken here. We&apos;ll reply with the ways
                      you can give.
                    </p>
                  </ContactForm>
                </Suspense>
              </div>
            </div>
          </Container>
        </section>

        {/* Appears once methods are added in components/site/content.ts */}
        {donationMethods.length > 0 && (
          <section className="py-12 lg:py-16">
            <Container>
              <div data-reveal className="mx-auto max-w-2xl text-center">
                <Heading>Ways to give</Heading>
              </div>
              <ul className="mt-9 flex flex-wrap justify-center gap-6">
                {donationMethods.map((method, index) => (
                  <li
                    key={method.name}
                    data-reveal="pop"
                    style={{ "--i": index % 3 } as CSSProperties}
                    className="w-full rounded-[20px] bg-brand-mist p-8 md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                  >
                    <h3 className="text-xl font-semibold">{method.name}</h3>
                    {method.details.map((line) => (
                      <p key={line} className="mt-2 break-words text-brand-slate">
                        {line}
                      </p>
                    ))}
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}

        <Steps title="How giving works" steps={steps} />
      </main>
      <SiteFooter />
    </div>
  );
}

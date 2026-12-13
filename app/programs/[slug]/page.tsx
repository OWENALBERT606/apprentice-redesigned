import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MessageCircle, Plus } from "lucide-react";
import type { CSSProperties } from "react";
import { ContactDetails } from "@/components/site/contact-details";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { programs } from "@/components/site/programs";
import {
  ArrowButton,
  Container,
  Heading,
  IconBadge,
  contactHref,
} from "@/components/site/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  programs.map(({ slug }) => ({ slug }));

async function findProgram({ params }: Props) {
  const { slug } = await params;
  return programs.find((program) => program.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, summary, slug, photo } = await findProgram(props);
  return {
    title: `${title} | APPRENTICE`,
    description: summary,
    alternates: { canonical: `/programs/${slug}` },
    openGraph: {
      title,
      description: summary,
      url: `/programs/${slug}`,
      images: [encodeURI(photo.src)],
    },
  };
}

const questions = [
  {
    question: "How do I join this program, or refer someone?",
    answer:
      "Send us a message with the name of the program and where you are. We'll reply by email with what is available and what to do next.",
    link: { topic: "programs", label: "Ask about a program" },
  },
  {
    question: "Can I volunteer?",
    answer:
      "Yes. You can mentor, teach or lend a skill. Tell us what you'd like to do and when you are free.",
    link: { topic: "volunteer", label: "Offer to volunteer" },
  },
  {
    question: "Can my organization support this work?",
    answer:
      "Yes. We welcome partners who bring funding, expertise or people on the ground. Tell us what you have in mind.",
    link: { topic: "partner", label: "Talk to us about partnering" },
  },
  {
    question: "How can I donate?",
    answer:
      "Choose the program you'd like to support on our Donate page and send us a message. We'll reply with the ways you can give.",
    link: { topic: "donate", label: "Go to the Donate page" },
  },
];

export default async function ProgramPage(props: Props) {
  const program = await findProgram(props);

  return (
    <div className="overflow-x-clip bg-white text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title={program.title}
          trail={[
            { href: "/", label: "Home" },
            { href: "/programs", label: "Programs" },
            { label: program.title },
          ]}
          image="/child-right.jpg"
          alt="Two girls smiling and holding a sign that says Hope"
        />
        <section className="bg-brand-mist py-12 lg:py-16">
          <Container className="grid gap-12 lg:grid-cols-[340px_minmax(0,1fr)]">
            <article className="lg:col-start-2 lg:row-start-1">
              <div
                data-reveal="photo"
                className="relative aspect-[8/5] overflow-clip rounded-[20px]"
              >
                <Image
                  src={program.photo.src}
                  alt={program.photo.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 980px, 120vw"
                  style={{ objectPosition: program.photo.focus }}
                  className="parallax object-cover"
                />
              </div>
              <div data-reveal className="mt-8 space-y-4">
                <p className="text-xl font-medium leading-relaxed">
                  {program.intro[0]}
                </p>
                {program.intro.slice(1).map((text) => (
                  <p key={text} className="text-lg leading-relaxed text-brand-slate">
                    {text}
                  </p>
                ))}
              </div>

              <div className="mt-12 grid gap-8 md:grid-cols-[1fr_0.85fr] md:gap-10">
                <div>
                  <div data-reveal>
                    <Heading>What to expect</Heading>
                  </div>
                  <ul className="mt-7 space-y-6">
                    {program.expect.map((item, index) => (
                      <li
                        key={item.title}
                        data-reveal="left"
                        style={{ "--i": index } as CSSProperties}
                        className="flex gap-5"
                      >
                        <IconBadge icon={Check} />
                        <div>
                          <h3 className="text-xl font-semibold">{item.title}</h3>
                          <p className="mt-1 leading-relaxed text-brand-slate">
                            {item.text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  data-reveal="photo"
                  className="relative aspect-[4/3] overflow-clip rounded-[20px] md:aspect-auto md:min-h-[360px]"
                >
                  <Image
                    src={program.secondPhoto.src}
                    alt={program.secondPhoto.alt}
                    fill
                    sizes="(min-width: 768px) 800px, 120vw"
                    style={{ objectPosition: program.secondPhoto.focus }}
                    className="parallax object-cover"
                  />
                </div>
              </div>

              <div className="mt-14">
                <div data-reveal>
                  <Heading>Frequently asked questions</Heading>
                </div>
                <div className="mt-7 space-y-4">
                  {questions.map((item, index) => (
                    <div key={item.question} data-reveal>
                      <details
                        name="questions"
                        open={index === 0}
                        className="faq group rounded-[20px] bg-white"
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-[20px] p-5 text-lg font-semibold leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue sm:px-7 [&::-webkit-details-marker]:hidden">
                          {item.question}
                          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-blue text-white transition-colors group-open:bg-brand-navy">
                            <Plus
                              aria-hidden
                              className="size-5 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                            />
                          </span>
                        </summary>
                        <div className="mx-5 border-t border-brand-navy/10 pb-6 pt-4 sm:mx-7">
                          <p className="leading-relaxed text-brand-slate">
                            {item.answer}
                          </p>
                          <Link
                            href={contactHref(item.link.topic)}
                            className="mt-3 inline-block font-semibold text-brand-blue underline underline-offset-4 hover:text-brand-navy"
                          >
                            {item.link.label}
                          </Link>
                        </div>
                      </details>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <aside className="space-y-6 self-start lg:sticky lg:top-24 lg:col-start-1 lg:row-start-1">
              <nav
                aria-labelledby="explore-programs"
                data-reveal="left"
                className="overflow-hidden rounded-[20px] bg-white"
              >
                <h2
                  id="explore-programs"
                  className="bg-brand-blue px-7 py-4 text-xl font-semibold text-white"
                >
                  Explore our programs
                </h2>
                <ul className="divide-y divide-brand-navy/10 px-7 py-1.5">
                  {programs.map((item) => {
                    const current = item.slug === program.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/programs/${item.slug}`}
                          aria-current={current ? "page" : undefined}
                          className={`group flex items-center justify-between gap-4 py-3 font-semibold transition-colors hover:text-brand-blue ${
                            current ? "text-brand-blue" : ""
                          }`}
                        >
                          {item.title}
                          {current ? (
                            <span
                              aria-hidden
                              className="mr-1.5 size-2 shrink-0 rounded-full bg-brand-blue"
                            />
                          ) : (
                            <ArrowUpRight
                              aria-hidden
                              className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div
                data-reveal="left"
                className="relative isolate overflow-clip rounded-[20px] bg-brand-navy p-7 text-white"
              >
                <Image
                  src="/A5C3C0E0-8D7E-4F95-B1F9-6B402D1512CA.jpeg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 560px, 130vw"
                  className="-z-10 object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-brand-navy/85 to-brand-navy/50"
                />
                <IconBadge icon={MessageCircle} />
                <h2 className="mt-5 text-xl font-semibold">Contact us</h2>
                <p className="mt-1.5 leading-relaxed text-white/90">
                  Ask a question, join the program or offer your help.
                </p>
                <ContactDetails className="mt-4" />
                <div className="mt-5">
                  <ArrowButton href={contactHref("programs")}>
                    Send a message
                  </ArrowButton>
                </div>
              </div>
            </aside>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

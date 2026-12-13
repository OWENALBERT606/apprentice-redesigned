import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, HeartHandshake, MapPin } from "lucide-react";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { EmptyState } from "@/components/site/post-pages";
import { Steps } from "@/components/site/steps";
import { ArrowButton, Container, Heading } from "@/components/site/ui";
import { getChildren } from "@/lib/content";
import { ageFrom } from "@/lib/labels";

const description =
  "Sponsor a child in South Sudan through APPRENTICE and help them stay in school, healthy and hopeful.";

export const metadata: Metadata = {
  title: "Sponsor a child | APPRENTICE",
  description,
  alternates: { canonical: "/sponsor-a-child" },
  openGraph: { title: "Sponsor a child", description, url: "/sponsor-a-child" },
};

export const revalidate = 60;

const steps = [
  {
    title: "Choose a child",
    text: "Read their story and offer to sponsor them with the form on their page.",
  },
  {
    title: "We reply by email",
    text: "We'll answer your questions and explain how your support is given.",
  },
  {
    title: "Stay in touch",
    text: "Your gift helps with school, health and everyday needs.",
  },
];

export default async function SponsorPage() {
  const children = await getChildren();

  return (
    <div className="overflow-x-clip bg-white text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title="Sponsor a child"
          text="Stand beside one child as they grow, learn and plan for the future."
          trail={[{ href: "/", label: "Home" }, { label: "Sponsor a child" }]}
          image="/photos/school-lunch.jpg"
          alt="Schoolchildren in uniform lining up with their plates"
          focus="50%"
        />
        <section className="bg-brand-mist py-12 lg:py-16">
          <Container>
            {children.length > 0 ? (
              <>
                <div data-reveal className="mx-auto max-w-2xl text-center">
                  <Heading>Children waiting for a sponsor</Heading>
                </div>
                <ul className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                  {children.map((child, index) => (
                    <li
                      key={child.slug}
                      data-reveal="pop"
                      style={{ "--i": index % 3 } as CSSProperties}
                      className="group relative flex flex-col rounded-[20px] bg-white p-2.5 transition-shadow duration-300 focus-within:ring-2 focus-within:ring-brand-blue hover:shadow-[0_18px_40px_-18px_rgba(16,32,68,0.35)]"
                    >
                      <div className="relative aspect-[4/5] overflow-clip rounded-[14px] bg-brand-mist">
                        {child.photo && (
                          <Image
                            src={`/media/${child.photo.id}`}
                            alt={child.photo.alt}
                            fill
                            sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                            className="parallax object-cover transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:transform-none"
                          />
                        )}
                        {child.sponsored && (
                          <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1.5 font-semibold text-brand-deep">
                            Has a sponsor
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-5 pb-4">
                        <h3 className="text-2xl font-semibold">{child.firstName}</h3>
                        <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-brand-slate">
                          <span>{ageFrom(child.birthYear)}</span>
                          <span className="flex items-center gap-1.5">
                            <MapPin aria-hidden className="size-4 text-brand-blue" />
                            {child.area}
                          </span>
                        </p>
                        <p className="mb-6 mt-3 leading-relaxed text-brand-slate">
                          {child.summary}
                        </p>
                        {/* The link covers the whole card. */}
                        <Link
                          href={`/sponsor-a-child/${child.slug}`}
                          className="mt-auto flex items-center gap-2 border-t border-brand-navy/15 pt-5 font-semibold outline-none after:absolute after:inset-0 after:rounded-[20px] group-hover:text-brand-blue"
                        >
                          {child.sponsored ? `Read ${child.firstName}'s story` : `Sponsor ${child.firstName}`}
                          <ArrowUpRight
                            aria-hidden
                            className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <EmptyState
                icon={HeartHandshake}
                title="No children listed right now"
                text="We'll share the children who are looking for a sponsor here. Until then, you can support all the children in our programs with a gift."
              >
                <ArrowButton href="/donate">Donate</ArrowButton>
                <Link
                  href="/contact"
                  className="py-2 font-semibold underline decoration-brand-blue decoration-2 underline-offset-8 hover:text-brand-blue"
                >
                  Ask us about sponsoring
                </Link>
              </EmptyState>
            )}
          </Container>
        </section>
        <Steps title="How sponsoring works" steps={steps} />
      </main>
      <SiteFooter />
    </div>
  );
}

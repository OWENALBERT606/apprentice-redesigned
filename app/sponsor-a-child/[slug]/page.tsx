import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Cake, HandHeart, MapPin } from "lucide-react";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { RichText } from "@/components/site/rich-text";
import { SponsorForm } from "@/components/site/sponsor-form";
import { ArrowButton, Container, Heading } from "@/components/site/ui";
import { getChild } from "@/lib/content";
import { ageFrom } from "@/lib/labels";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

/** Pages are made on the first visit, then kept. */
export const generateStaticParams = async () => [];

const find = async ({ params }: Props) =>
  (await getChild((await params).slug)) ?? notFound();

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { firstName, summary, slug } = await find(props);
  const url = `/sponsor-a-child/${slug}`;
  return {
    title: `Sponsor ${firstName} | APPRENTICE`,
    description: summary,
    alternates: { canonical: url },
    openGraph: { title: `Sponsor ${firstName}`, description: summary, url },
  };
}

export default async function ChildPage(props: Props) {
  const child = await find(props);
  const facts = [
    { icon: Cake, text: ageFrom(child.birthYear) },
    { icon: MapPin, text: child.area },
    ...(child.support ? [{ icon: HandHeart, text: child.support }] : []),
  ];

  return (
    <div className="overflow-x-clip bg-white text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title={`Meet ${child.firstName}`}
          trail={[
            { href: "/", label: "Home" },
            { href: "/sponsor-a-child", label: "Sponsor a child" },
            { label: child.firstName },
          ]}
          image="/photos/school-lunch.jpg"
          alt="Schoolchildren in uniform lining up with their plates"
        />
        <section className="bg-brand-mist py-12 lg:py-16">
          <Container className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
            <div className="self-start lg:sticky lg:top-24">
              <div
                data-reveal="photo"
                className="relative aspect-[4/5] overflow-clip rounded-[20px] bg-white"
              >
                {child.photo && (
                  <Image
                    src={`/media/${child.photo.id}`}
                    alt={child.photo.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 520px, 100vw"
                    className="parallax object-cover"
                  />
                )}
              </div>
              <ul data-reveal className="mt-5 space-y-3 rounded-[20px] bg-white p-6">
                {facts.map((fact) => (
                  <li key={fact.text} className="flex gap-3 text-lg">
                    <fact.icon aria-hidden className="mt-1 size-5 shrink-0 text-brand-blue" />
                    {fact.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-8">
              <article data-reveal className="rounded-[20px] bg-white p-6 sm:p-10">
                <Heading>{`${child.firstName}'s story`}</Heading>
                <p className="mb-6 mt-5 text-xl font-medium leading-relaxed">
                  {child.summary}
                </p>
                <RichText text={child.story} />
              </article>
              {child.sponsored ? (
                <div data-reveal className="rounded-[20px] bg-white p-6 sm:p-10">
                  <p className="text-2xl font-semibold">
                    {child.firstName} already has a sponsor
                  </p>
                  <p className="mt-2 leading-relaxed text-brand-slate">
                    Thank you for wanting to help. Other children are still
                    waiting.
                  </p>
                  <div className="mt-6">
                    <ArrowButton href="/sponsor-a-child">Meet other children</ArrowButton>
                  </div>
                </div>
              ) : (
                <div id="sponsor" data-reveal className="scroll-mt-6">
                  <SponsorForm child={child.slug} firstName={child.firstName}>
                    <h2 className="mb-7 text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2rem]">
                      Sponsor {child.firstName}
                    </h2>
                  </SponsorForm>
                </div>
              )}
              <Link
                href="/sponsor-a-child"
                className="flex items-center gap-2 font-semibold hover:text-brand-blue"
              >
                <ArrowLeft aria-hidden className="size-5" />
                All children
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

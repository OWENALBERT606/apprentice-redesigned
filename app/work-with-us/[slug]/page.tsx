import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarClock, MapPin, Tag } from "lucide-react";
import { ApplicationForm } from "@/components/site/application-form";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { RichText } from "@/components/site/rich-text";
import { ArrowButton, Container } from "@/components/site/ui";
import { getOpportunity } from "@/lib/content";
import { formatDate, opportunityKinds } from "@/lib/labels";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

/** Pages are made on the first visit, then kept. */
export const generateStaticParams = async () => [];

const find = async ({ params }: Props) =>
  (await getOpportunity((await params).slug)) ?? notFound();

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, summary, slug } = await find(props);
  const url = `/work-with-us/${slug}`;
  return {
    title: `${title} | APPRENTICE`,
    description: summary,
    alternates: { canonical: url },
    openGraph: { title, description: summary, url, images: ["/opengraph-image"] },
  };
}

export default async function OpportunityPage(props: Props) {
  const item = await find(props);
  const facts = [
    { icon: Tag, label: "Type", value: opportunityKinds[item.kind].label },
    { icon: MapPin, label: "Location", value: item.location },
    {
      icon: CalendarClock,
      label: "Apply by",
      value: item.deadline && formatDate(item.deadline),
    },
  ].filter((fact) => fact.value);

  return (
    <div className="overflow-x-clip text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title={item.title}
          trail={[
            { href: "/", label: "Home" },
            { href: "/work-with-us", label: "Work with us" },
            { label: item.title },
          ]}
          image="/images/hero.webp"
          alt="A woman and a young girl looking at a tablet together"
        />
        <section className="py-12 lg:py-16">
          <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
            <aside
              data-reveal="right"
              className="self-start rounded-[20px] glass p-7 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1"
            >
              <dl className="space-y-5">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex gap-4">
                    <fact.icon
                      aria-hidden
                      className="mt-0.5 size-6 shrink-0 text-brand-blue"
                    />
                    <div>
                      <dt className="text-brand-slate">{fact.label}</dt>
                      <dd className="text-lg font-semibold">{fact.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="mt-7">
                <ArrowButton href="#apply">Apply now</ArrowButton>
              </div>
              <Link
                href="/work-with-us"
                className="mt-6 flex items-center gap-2 font-semibold hover:text-brand-blue"
              >
                <ArrowLeft aria-hidden className="size-5" />
                All opportunities
              </Link>
            </aside>
            <div className="space-y-8 lg:col-start-1 lg:row-start-1">
              <article data-reveal="left" className="rounded-[20px] glass p-6 sm:p-10">
                <p className="mb-6 text-xl font-medium leading-relaxed">
                  {item.summary}
                </p>
                <RichText text={item.body} />
              </article>
              <div id="apply" data-reveal className="scroll-mt-6">
                <ApplicationForm kind="OPPORTUNITY" opportunity={item.slug}>
                  <h2 className="mb-7 text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2rem]">
                    Apply
                  </h2>
                </ApplicationForm>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Briefcase,
  CalendarClock,
  FileText,
  HandCoins,
  MapPin,
  Sparkles,
} from "lucide-react";
import { ApplySection } from "@/components/site/apply-section";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { EmptyState } from "@/components/site/post-pages";
import {
  ArrowButton,
  Container,
  Heading,
  contactHref,
} from "@/components/site/ui";
import { getOpportunities } from "@/lib/content";
import { formatDate, opportunityKinds } from "@/lib/labels";

const description =
  "Jobs, tenders and funding from APPRENTICE in South Sudan, and how to apply or volunteer.";

export const metadata: Metadata = {
  title: "Work with us | APPRENTICE",
  description,
  alternates: { canonical: "/work-with-us" },
  openGraph: { title: "Work with us", description, url: "/work-with-us", images: ["/opengraph-image"] },
};

export const revalidate = 60;

const icons = {
  JOB: Briefcase,
  TENDER: FileText,
  FUNDING: HandCoins,
  OTHER: Sparkles,
};

export default async function WorkWithUsPage() {
  const opportunities = await getOpportunities();
  const groups = (["JOB", "TENDER", "FUNDING", "OTHER"] as const)
    .map((kind) => ({
      kind,
      items: opportunities.filter((item) => item.kind === kind),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="overflow-x-clip text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title="Work with us"
          text="Find a job, bid for a tender, apply for funding or give your time."
          trail={[{ href: "/", label: "Home" }, { label: "Work with us" }]}
          image="/images/hero.webp"
          alt="A woman and a young girl looking at a tablet together"
        />

        <section id="open" className="py-12 lg:py-16">
          <Container>
            {groups.length > 0 ? (
              <>
                <div data-reveal>
                  <Heading>Open now</Heading>
                </div>
                <div className="mt-9 space-y-12">
                  {groups.map(({ kind, items }) => {
                    const Icon = icons[kind];
                    return (
                      <div key={kind}>
                        <h3
                          data-reveal
                          className="flex items-center gap-3 text-2xl font-semibold"
                        >
                          <Icon aria-hidden className="size-6 text-brand-blue" />
                          {opportunityKinds[kind].plural}
                        </h3>
                        <ul className="mt-5 grid gap-5 lg:grid-cols-2">
                          {items.map((item, index) => (
                            <li
                              key={item.slug}
                              data-reveal="pop"
                              style={{ "--i": index % 2 } as CSSProperties}
                              className="group relative flex flex-col rounded-[20px] glass p-6 focus-within:ring-2 focus-within:ring-brand-blue sm:p-8"
                            >
                              <h4 className="text-[1.375rem] font-semibold leading-snug">
                                {item.title}
                              </h4>
                              <p className="mb-5 mt-2 leading-relaxed text-brand-slate">
                                {item.summary}
                              </p>
                              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-brand-navy/15 pt-5">
                                {item.location && (
                                  <span className="flex items-center gap-2">
                                    <MapPin aria-hidden className="size-5 text-brand-blue" />
                                    {item.location}
                                  </span>
                                )}
                                {item.deadline && (
                                  <span className="flex items-center gap-2">
                                    <CalendarClock aria-hidden className="size-5 text-brand-blue" />
                                    Apply by {formatDate(item.deadline)}
                                  </span>
                                )}
                                {/* The link covers the whole card. */}
                                <Link
                                  href={`/work-with-us/${item.slug}`}
                                  className="ml-auto flex items-center gap-2 font-semibold outline-none after:absolute after:inset-0 after:rounded-[20px] group-hover:text-brand-blue"
                                >
                                  Details
                                  <span className="sr-only"> for {item.title}</span>
                                  <ArrowUpRight
                                    aria-hidden
                                    className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                  />
                                </Link>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <EmptyState
                icon={Briefcase}
                title="No open listings right now"
                text="Jobs, tenders and other opportunities appear here when they open. You can still apply for funding or volunteer."
                className="glass"
              >
                <ArrowButton href="#apply">
                  Apply for funding
                </ArrowButton>
                <Link
                  href={contactHref("volunteer")}
                  className="py-2 font-semibold underline decoration-brand-blue decoration-2 underline-offset-8 hover:text-brand-blue"
                >
                  Volunteer
                </Link>
              </EmptyState>
            )}
          </Container>
        </section>

        <ApplySection />
      </main>
      <SiteFooter />
    </div>
  );
}

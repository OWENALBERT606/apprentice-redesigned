import type { Metadata } from "next";
import Link from "next/link";
import { Megaphone } from "lucide-react";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { EmptyState, PostGrid } from "@/components/site/post-pages";
import { ArrowButton, Container, contactHref } from "@/components/site/ui";
import { getPosts } from "@/lib/content";

const description =
  "Campaigns run by APPRENTICE to raise support for communities in South Sudan.";

export const metadata: Metadata = {
  title: "Campaigns | APPRENTICE",
  description,
  alternates: { canonical: "/campaigns" },
  openGraph: { title: "Campaigns", description, url: "/campaigns", images: ["/opengraph-image"] },
};

export const revalidate = 60;

export default async function CampaignsPage() {
  const campaigns = await getPosts("CAMPAIGN");

  return (
    <div className="overflow-x-clip text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title="Campaigns"
          trail={[{ href: "/", label: "Home" }, { label: "Campaigns" }]}
          image="/16192535022-min.jpg"
          alt="A group of schoolchildren in uniform, smiling and waving"
        />
        <section className="py-12 lg:py-16">
          <Container>
            {campaigns.length > 0 ? (
              <>
                <h2 className="sr-only">All campaigns</h2>
                <PostGrid posts={campaigns} base="/campaigns" />
              </>
            ) : (
              <EmptyState
                icon={Megaphone}
                title="No campaigns right now"
                text="When we launch a campaign, you'll find it here. Until then, you can still support our programs with a gift."
              >
                <ArrowButton href={contactHref("donate")}>Donate</ArrowButton>
                <Link
                  href="/programs"
                  className="py-2 font-semibold underline decoration-brand-blue decoration-2 underline-offset-8 hover:text-brand-blue"
                >
                  See our programs
                </Link>
              </EmptyState>
            )}
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

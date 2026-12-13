import type { Metadata } from "next";
import Link from "next/link";
import { BookHeart } from "lucide-react";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { EmptyState, PostGrid } from "@/components/site/post-pages";
import { ArrowButton, Container, contactHref } from "@/components/site/ui";
import { getPosts } from "@/lib/content";

const description =
  "Stories from the people and communities APPRENTICE works with in South Sudan.";

export const metadata: Metadata = {
  title: "Stories | APPRENTICE",
  description,
  alternates: { canonical: "/stories" },
  openGraph: { title: "Stories", description, url: "/stories", images: ["/opengraph-image"] },
};

export const revalidate = 60;

export default async function StoriesPage() {
  const stories = await getPosts("STORY");

  return (
    <div className="overflow-x-clip text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title="Stories"
          trail={[{ href: "/", label: "Home" }, { label: "Stories" }]}
          image="/photos/children-waving.jpg"
          alt="A group of boys smiling and waving outdoors"
        />
        <section className="py-12 lg:py-16">
          <Container>
            {stories.length > 0 ? (
              <>
                <h2 className="sr-only">All stories</h2>
                <PostGrid posts={stories} base="/stories" />
              </>
            ) : (
              <EmptyState
                icon={BookHeart}
                title="Do you have a story to share?"
                text="We haven't published any stories yet. If you have taken part in a program, volunteered or worked with us, we would love to hear from you."
              >
                <ArrowButton href={contactHref("story")}>
                  Share your story
                </ArrowButton>
                <Link
                  href="/gallery"
                  className="py-2 font-semibold underline decoration-brand-blue decoration-2 underline-offset-8 hover:text-brand-blue"
                >
                  See the gallery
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

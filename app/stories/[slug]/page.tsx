import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/site/post-pages";
import { ArrowButton, contactHref } from "@/components/site/ui";
import { getPost } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

/** Pages are made on the first visit, then kept. */
export const generateStaticParams = async () => [];

const findStory = async ({ params }: Props) =>
  (await getPost("STORY", (await params).slug)) ?? notFound();

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, summary, slug, photo } = await findStory(props);
  return {
    title: `${title} | APPRENTICE`,
    description: summary,
    alternates: { canonical: `/stories/${slug}` },
    openGraph: {
      title,
      description: summary,
      url: `/stories/${slug}`,
      images: [photo ? `/media/${photo.id}` : "/opengraph-image"],
    },
  };
}

export default async function StoryPage(props: Props) {
  return (
    <PostArticle post={await findStory(props)} base="/stories" section="Stories">
      <ArrowButton href={contactHref("story")}>Share your story</ArrowButton>
    </PostArticle>
  );
}

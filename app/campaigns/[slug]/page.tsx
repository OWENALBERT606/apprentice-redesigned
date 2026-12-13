import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/site/post-pages";
import { ArrowButton, contactHref } from "@/components/site/ui";
import { getPost } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

/** Pages are made on the first visit, then kept. */
export const generateStaticParams = async () => [];

const findCampaign = async ({ params }: Props) =>
  (await getPost("CAMPAIGN", (await params).slug)) ?? notFound();

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, summary, slug, photo } = await findCampaign(props);
  return {
    title: `${title} | APPRENTICE`,
    description: summary,
    alternates: { canonical: `/campaigns/${slug}` },
    openGraph: {
      title,
      description: summary,
      url: `/campaigns/${slug}`,
      images: [photo ? `/media/${photo.id}` : "/opengraph-image"],
    },
  };
}

export default async function CampaignPage(props: Props) {
  return (
    <PostArticle
      post={await findCampaign(props)}
      base="/campaigns"
      section="Campaigns"
    >
      <ArrowButton href={contactHref("donate")}>
        Support this campaign
      </ArrowButton>
    </PostArticle>
  );
}

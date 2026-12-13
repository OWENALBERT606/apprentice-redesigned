import type { MetadataRoute } from "next";
import { programs } from "@/components/site/programs";
import { getChildren, getOpportunities, getPosts } from "@/lib/content";
import { absolute } from "@/lib/seo";

export const revalidate = 3600;

const pages = [
  "/",
  "/about",
  "/programs",
  "/campaigns",
  "/stories",
  "/gallery",
  "/donate",
  "/volunteer",
  "/work-with-us",
  "/sponsor-a-child",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [campaigns, stories, opportunities, children] = await Promise.all([
    getPosts("CAMPAIGN"),
    getPosts("STORY"),
    getOpportunities(),
    getChildren(),
  ]);

  return [
    ...pages.map((path) => ({ url: absolute(path) })),
    ...programs.map(({ slug }) => ({ url: absolute(`/programs/${slug}`) })),
    ...campaigns.map(({ slug, date }) => ({
      url: absolute(`/campaigns/${slug}`),
      lastModified: date,
    })),
    ...stories.map(({ slug, date }) => ({
      url: absolute(`/stories/${slug}`),
      lastModified: date,
    })),
    ...opportunities.map(({ slug }) => ({ url: absolute(`/work-with-us/${slug}`) })),
    ...children.map(({ slug }) => ({ url: absolute(`/sponsor-a-child/${slug}`) })),
  ];
}

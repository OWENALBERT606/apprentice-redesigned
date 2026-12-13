import "server-only";
import type { Prisma } from "@prisma/client";
import { db } from "@/prisma/db";

export const hasDatabase = () => Boolean(process.env.DATABASE_URL);

/**
 * What the public pages read. Without a database they show their empty state.
 * A failed read after launch is thrown on purpose: Next.js then keeps serving
 * the last good copy of the page instead of replacing it with an empty one.
 */
async function read<T>(query: () => Promise<T>, empty: T): Promise<T> {
  if (!hasDatabase()) return empty;
  try {
    // One more try, since a connection to a distant server can drop.
    return await query().catch(query);
  } catch (error) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.error("Built without database content:", error);
    return empty;
  }
}

const postFields = {
  slug: true,
  title: true,
  summary: true,
  body: true,
  date: true,
  photo: { select: { id: true, alt: true } },
} satisfies Prisma.PostSelect;

export type PublicPost = Prisma.PostGetPayload<{ select: typeof postFields }>;

export const getPosts = (kind: "CAMPAIGN" | "STORY") =>
  read<PublicPost[]>(
    () =>
      db.post.findMany({
        where: { kind, published: true },
        orderBy: [{ date: "desc" }, { createdAt: "desc" }],
        select: postFields,
      }),
    []
  );

export const getPost = (kind: "CAMPAIGN" | "STORY", slug: string) =>
  read<PublicPost | null>(
    () =>
      db.post.findFirst({
        where: { kind, slug, published: true },
        select: postFields,
      }),
    null
  );

/** Midnight UTC today, so a listing stays open through its last day. */
export const today = () => new Date(new Date().toISOString().slice(0, 10));

const openNow = (): Prisma.OpportunityWhereInput => ({
  published: true,
  OR: [{ deadline: null }, { deadline: { gte: today() } }],
});

const opportunityFields = {
  id: true,
  kind: true,
  slug: true,
  title: true,
  summary: true,
  body: true,
  location: true,
  deadline: true,
} satisfies Prisma.OpportunitySelect;

export type PublicOpportunity = Prisma.OpportunityGetPayload<{
  select: typeof opportunityFields;
}>;

export const getOpportunities = () =>
  read<PublicOpportunity[]>(
    () =>
      db.opportunity.findMany({
        where: openNow(),
        orderBy: [{ deadline: { sort: "asc", nulls: "last" } }],
        select: opportunityFields,
      }),
    []
  );

export const getOpportunity = (slug: string) =>
  read<PublicOpportunity | null>(
    () =>
      db.opportunity.findFirst({
        where: { slug, ...openNow() },
        select: opportunityFields,
      }),
    null
  );

const childFields = {
  id: true,
  slug: true,
  firstName: true,
  birthYear: true,
  area: true,
  summary: true,
  story: true,
  support: true,
  sponsored: true,
  photo: { select: { id: true, alt: true } },
} satisfies Prisma.ChildSelect;

export type PublicChild = Prisma.ChildGetPayload<{ select: typeof childFields }>;

/** Children still waiting for a sponsor come first. */
export const getChildren = () =>
  read<PublicChild[]>(
    () =>
      db.child.findMany({
        where: { published: true },
        orderBy: [{ sponsored: "asc" }, { createdAt: "desc" }],
        select: childFields,
      }),
    []
  );

export const getChild = (slug: string) =>
  read<PublicChild | null>(
    () =>
      db.child.findFirst({
        where: { slug, published: true },
        select: childFields,
      }),
    null
  );

export const getGalleryPhotos = () =>
  read(
    () =>
      db.photo.findMany({
        where: { inGallery: true },
        orderBy: { createdAt: "desc" },
        select: { id: true, alt: true, width: true, height: true },
      }),
    []
  );

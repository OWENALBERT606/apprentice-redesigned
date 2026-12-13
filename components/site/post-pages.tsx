import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, type LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { PublicPost } from "@/lib/content";
import { formatDate } from "@/lib/labels";
import { SiteFooter } from "./footer";
import { SiteHeader } from "./header";
import { ScrollReveal } from "./motion";
import { absolute, organizationId } from "@/lib/seo";
import { JsonLd } from "./json-ld";
import { PageHero } from "./page-hero";
import { RichText } from "./rich-text";
import { Container, Heading, IconBadge, PetalMark } from "./ui";

const isoDay = (date: Date) => date.toISOString().slice(0, 10);

/** Photo cards with the date and title on top. */
export function PostGrid({ posts, base }: { posts: PublicPost[]; base: string }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {posts.map((post, index) => (
        <li
          key={post.slug}
          data-reveal="pop"
          style={{ "--i": index % 3 } as CSSProperties}
        >
          <Link
            href={`${base}/${post.slug}`}
            className="group relative flex aspect-[5/6] flex-col justify-end overflow-clip rounded-[20px] bg-brand-navy text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            {post.photo && (
              <Image
                src={`/media/${post.photo.id}`}
                alt={post.photo.alt}
                fill
                sizes="(min-width: 1024px) 720px, (min-width: 768px) 90vw, 170vw"
                className="parallax object-cover transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:transform-none"
              />
            )}
            <div className="relative bg-gradient-to-t from-brand-navy via-brand-navy/85 via-55% to-transparent p-7 pt-24 sm:p-8 sm:pt-28">
              <p className="flex items-center gap-2.5 font-medium">
                <CalendarDays aria-hidden className="size-5 text-brand-sky" />
                <time dateTime={isoDay(post.date)}>{formatDate(post.date)}</time>
              </p>
              <h3 className="mt-3 text-2xl font-semibold leading-snug group-hover:text-brand-sky">
                {post.title}
              </h3>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Shown in place of the cards while there is nothing to list. */
export function EmptyState({
  icon,
  title,
  text,
  children,
  className = "glass",
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-reveal="pop"
      className={`relative overflow-clip rounded-[20px] px-6 py-14 sm:px-10 lg:py-20 ${className}`}
    >
      <PetalMark className="-bottom-24 -right-16 w-[320px]" />
      <div className="relative mx-auto flex max-w-xl flex-col items-center text-center">
        <IconBadge icon={icon} />
        <Heading className="mt-6">{title}</Heading>
        <p className="mt-4 text-lg leading-relaxed text-brand-slate">{text}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
          {children}
        </div>
      </div>
    </div>
  );
}

export function PostArticle({
  post,
  base,
  section,
  children,
}: {
  post: PublicPost;
  base: string;
  /** Name of the list page, e.g. "Campaigns". */
  section: string;
  /** What the reader can do next. */
  children: ReactNode;
}) {
  return (
    <div className="overflow-x-clip text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title={post.title}
          trail={[
            { href: "/", label: "Home" },
            { href: base, label: section },
            { label: post.title },
          ]}
          image={post.photo ? `/media/${post.photo.id}` : "/child-right.jpg"}
          alt={post.photo?.alt ?? ""}
        />
        <article className="py-12 lg:py-16">
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Article",
              headline: post.title,
              description: post.summary,
              datePublished: isoDay(post.date),
              mainEntityOfPage: absolute(`${base}/${post.slug}`),
              ...(post.photo && { image: absolute(`/media/${post.photo.id}`) }),
              author: { "@id": organizationId },
              publisher: { "@id": organizationId },
            }}
          />
          <Container>
            <div
              data-reveal
              className="mx-auto max-w-3xl rounded-[20px] glass p-6 sm:p-10 lg:p-12"
            >
              <p className="flex items-center gap-2.5 text-brand-slate">
                <CalendarDays aria-hidden className="size-5 text-brand-blue" />
                <time dateTime={isoDay(post.date)}>{formatDate(post.date)}</time>
              </p>
              <div className="mt-6">
                <RichText text={post.body} />
              </div>
              <div
                data-reveal
                className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-brand-navy/15 pt-8"
              >
                {children}
                <Link
                  href={base}
                  className="flex items-center gap-2 font-semibold hover:text-brand-blue"
                >
                  <ArrowLeft aria-hidden className="size-5" />
                  All {section.toLowerCase()}
                </Link>
              </div>
            </div>
          </Container>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

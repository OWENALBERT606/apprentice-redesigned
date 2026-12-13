import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { breadcrumbs } from "@/lib/seo";
import { JsonLd } from "./json-ld";
import { Container, RisingWords } from "./ui";

/** Photo banner for inner pages, matching the home page hero. */
export function PageHero({
  title,
  text,
  trail,
  image,
  alt,
  focus = "50%",
  focusSmall = focus,
}: {
  title: string;
  text?: string;
  /** Breadcrumb; the last item is the current page and has no link. */
  trail?: { label: string; href?: string }[];
  image: string;
  alt: string;
  /** Horizontal point of the photo to keep in view. */
  focus?: string;
  /** The same, for phones and tablets. */
  focusSmall?: string;
}) {
  return (
    <section className="relative flex h-[520px] flex-col justify-end overflow-clip bg-brand-ink text-white lg:h-[460px]">
      <div className="hero-depth absolute inset-0 isolate">
        <Image
          src={image}
          alt=""
          fill
          sizes="200px"
          loading="eager"
          className="scale-125 object-cover blur-2xl"
        />
        <div className="hero-photo absolute inset-x-0 top-0 h-[72%] overflow-hidden lg:left-auto lg:h-full lg:w-[68%]">
          <Image
            src={image}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 130vw, 1400px"
            style={
              {
                "--focus": focus,
                "--focus-small": focusSmall,
              } as CSSProperties
            }
            className="object-cover [object-position:var(--focus-small)_50%] lg:[object-position:var(--focus)_50%]"
          />
        </div>
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brand-ink/80 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-gradient-to-r from-brand-ink/80 via-brand-ink/55 via-35% to-transparent to-65% lg:block"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-ink/75 via-45% to-transparent to-75% lg:via-brand-ink/30 lg:via-30% lg:to-60%"
      />
      <Container className="page-hero-leave relative pb-12">
        <div className="page-hero-text max-w-[620px]">
          <h1 className="text-balance text-[2.5rem] font-semibold leading-[1.08] tracking-tight sm:text-[3.5rem] xl:text-[4rem]">
            <RisingWords text={title} />
          </h1>
          {text && (
            <p className="mt-5 max-w-[520px] text-lg leading-relaxed text-white/90">
              {text}
            </p>
          )}
          {trail && (
            <nav aria-label="Breadcrumb" className="mt-4">
              <JsonLd data={breadcrumbs(trail)} />
              <ol className="flex flex-wrap gap-x-2.5 text-white/90">
                {trail.map((item, index) => (
                  <li key={item.label} className="flex gap-x-2.5">
                    {index > 0 && <span aria-hidden>/</span>}
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="underline-offset-4 hover:text-brand-sky hover:underline"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span aria-current="page">{item.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
      </Container>
    </section>
  );
}

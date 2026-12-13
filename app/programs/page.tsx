import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { programs } from "@/components/site/programs";
import { Container } from "@/components/site/ui";

const description =
  "Education, youth mentorship, women's empowerment, digital literacy, community health and clean water: the programs APPRENTICE runs with communities in South Sudan.";

export const metadata: Metadata = {
  title: "Our programs | APPRENTICE",
  description,
  alternates: { canonical: "/programs" },
  openGraph: { title: "Our programs", description, url: "/programs", images: ["/opengraph-image"] },
};

export default function ProgramsPage() {
  return (
    <div className="overflow-x-clip text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title="Our programs"
          trail={[{ href: "/", label: "Home" }, { label: "Programs" }]}
          image="/child-right.jpg"
          alt="Two girls smiling and holding a sign that says Hope"
        />
        <section className="py-12 lg:py-16">
          <Container>
            <h2 className="sr-only">All programs</h2>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {programs.map((program, index) => (
                <li
                  key={program.slug}
                  data-reveal="pop"
                  style={{ "--i": index % 3 } as CSSProperties}
                  className="group relative flex flex-col rounded-[20px] glass p-2.5 transition-shadow duration-300 focus-within:ring-2 focus-within:ring-brand-blue hover:shadow-[0_18px_40px_-18px_rgba(16,32,68,0.35)]"
                >
                  <div className="relative aspect-[11/8] overflow-clip rounded-[14px]">
                    <Image
                      src={program.photo.src}
                      alt={program.photo.alt}
                      fill
                      sizes="(min-width: 1024px) 520px, (min-width: 768px) 60vw, 120vw"
                      style={{ objectPosition: program.photo.focus }}
                      className="parallax object-cover transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:transform-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 pb-4">
                    <p className="flex items-center gap-2.5 text-brand-slate">
                      <program.icon
                        aria-hidden
                        className="size-5 shrink-0 text-brand-blue"
                        strokeWidth={1.75}
                      />
                      {program.goal}
                    </p>
                    <h3 className="mt-3 text-[1.375rem] font-semibold leading-snug">
                      {program.title}
                    </h3>
                    <p className="mb-6 mt-2 leading-relaxed text-brand-slate">
                      {program.summary}
                    </p>
                    {/* The link covers the whole card. */}
                    <Link
                      href={`/programs/${program.slug}`}
                      className="mt-auto flex items-center gap-2 border-t border-brand-navy/15 pt-5 font-semibold outline-none transition-colors after:absolute after:inset-0 after:rounded-[20px] group-hover:text-brand-blue"
                    >
                      Read more
                      <span className="sr-only"> about {program.title}</span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

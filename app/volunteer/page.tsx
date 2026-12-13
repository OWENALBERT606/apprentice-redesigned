import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { Steps } from "@/components/site/steps";
import { ArrowButton, Container, Heading, LitText } from "@/components/site/ui";
import { VolunteerSection } from "@/components/site/volunteer-section";

const description =
  "Volunteer with APPRENTICE: mentor, teach or lend a skill to communities in South Sudan.";

export const metadata: Metadata = {
  title: "Volunteer | APPRENTICE",
  description,
  alternates: { canonical: "/volunteer" },
  openGraph: { title: "Volunteer with APPRENTICE", description, url: "/volunteer", images: ["/opengraph-image"] },
};

const steps = [
  {
    title: "Tell us about yourself",
    text: "Fill in the form with your skills, where you are and when you are free.",
  },
  {
    title: "Talk with us",
    text: "We'll reply by email to answer your questions and find the right fit.",
  },
  {
    title: "Start helping",
    text: "Join a program and work alongside the community it serves.",
  },
];

export default function VolunteerPage() {
  return (
    <div className="overflow-x-clip text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title="Volunteer"
          text="Give your time and skills to communities in South Sudan."
          trail={[{ href: "/", label: "Home" }, { label: "Volunteer" }]}
          image="/62ff2501467761660888321.png"
          alt="A teacher helping a boy with his writing at a school desk"
        />

        <section className="py-12 lg:py-16">
          <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div data-reveal="left">
              <Heading>What you know can open a door for someone else</Heading>
              <LitText
                className="mt-5 text-xl font-medium leading-relaxed"
                text="You don't need to be an expert. A patient hour with a student, a skill shared with a new business owner or a story told well can all make a difference."
              />
              <p className="mt-4 text-lg leading-relaxed text-brand-slate">
                Some roles are in South Sudan and others can be done from
                wherever you live. Tell us what you enjoy and how much time you
                have, and we&apos;ll look for a place where it helps.
              </p>
              <div className="mt-8">
                <ArrowButton href="#apply">Sign up</ArrowButton>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="glide-down">
                <div
                  data-reveal="photo"
                  className="relative aspect-[3/4] overflow-clip rounded-[20px]"
                >
                  <Image
                    src="/photos/new-shoes.jpg"
                    alt="Children holding up pairs of new shoes beside a man in a yellow vest"
                    fill
                    sizes="(min-width: 1024px) 560px, 80vw"
                    className="parallax object-cover object-[60%_70%]"
                  />
                </div>
              </div>
              <div className="glide-up mt-12">
                <div
                  data-reveal="photo"
                  className="relative aspect-[3/4] overflow-clip rounded-[20px]"
                >
                  <Image
                    src="/Teen Mums Photo 1.jpg"
                    alt="Two young women smiling with their arms around each other"
                    fill
                    sizes="(min-width: 1024px) 700px, 90vw"
                    className="parallax object-cover object-[62%_50%]"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        <VolunteerSection />

        <Steps title="How it works" steps={steps} />
      </main>
      <SiteFooter />
    </div>
  );
}

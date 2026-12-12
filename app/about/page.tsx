import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Eye, Target } from "lucide-react";
import { team } from "@/components/site/content";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { programs } from "@/components/site/programs";
import {
  ArrowButton,
  Container,
  Heading,
  IconBadge,
  LitText,
  PetalMark,
  contactHref,
} from "@/components/site/ui";

const description =
  "APPRENTICE is a nonprofit working with communities in South Sudan on economic well-being, social equity and environmental sustainability.";

export const metadata: Metadata = {
  title: "About us | APPRENTICE",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About APPRENTICE", description, url: "/about" },
};

const goals = [
  {
    image: "/Teen Mums Photo 1.jpg",
    alt: "Two young women smiling with their arms around each other",
    title: "Economic well-being",
    text: "Training, mentoring and small loans that help people earn a steady living.",
  },
  {
    image: "/16192535022-min.jpg",
    alt: "A group of schoolchildren in uniform, smiling and waving",
    title: "Social equity",
    text: "School, health and opportunity for the people who are most often left out.",
  },
  {
    image: "/6621760575653donations-img-11.jpg",
    alt: "Clean water running from a tap into a cupped hand",
    title: "Environmental sustainability",
    text: "Projects that protect the land and water the next generation will depend on.",
  },
];

const steps = [
  {
    title: "Listen",
    text: "We start with the community and the needs its people name themselves.",
  },
  {
    title: "Build together",
    text: "We plan and carry out the work side by side, with local people taking part.",
  },
  {
    title: "Hand over",
    text: "We pass on the skills to run and maintain it, so the benefit stays.",
  },
];

const order = (index: number) => ({ "--i": index }) as CSSProperties;

export default function AboutPage() {
  return (
    <div className="overflow-x-clip bg-white text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title="About APPRENTICE"
          text="We work with communities in South Sudan so that families can learn, earn and stay healthy."
          image="/about-image-apprentice.jpg"
          alt="A young boy laughing and looking up"
          focus="0%"
          focusSmall="24%"
        />

        {/* Who we are */}
        <section className="bg-brand-mist py-12 lg:py-16">
          <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div data-reveal="left">
              <Heading>We start with people, not projects</Heading>
              <LitText
                className="mt-5 text-xl font-medium leading-relaxed"
                text="APPRENTICE is a nonprofit organization committed to empowering communities in South Sudan. We focus on the things that shape everyday life: a place in school, a way to earn, good health and water that is safe to drink."
              />
              <p className="mt-4 text-lg leading-relaxed text-brand-slate">
                We work alongside the people we serve, so that what we build
                together keeps helping the next generation as well as this one.
              </p>
              <div className="mt-8">
                <ArrowButton href={contactHref("partner")}>
                  Work with us
                </ArrowButton>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="glide-down">
                <div
                  data-reveal="photo"
                  className="relative aspect-[3/4] overflow-clip rounded-[20px]"
                >
                  <Image
                    src="/62ff2501467761660888321.png"
                    alt="A teacher helping a boy with his writing at a school desk"
                    fill
                    sizes="(min-width: 1024px) 560px, 80vw"
                    className="parallax object-cover object-[42%_50%]"
                  />
                </div>
              </div>
              <div className="glide-up mt-12">
                <div
                  data-reveal="photo"
                  style={order(2)}
                  className="relative aspect-[3/4] overflow-clip rounded-[20px]"
                >
                  <Image
                    src="/16192539057-min.jpg"
                    alt="Two boys leaning out of a wooden window"
                    fill
                    sizes="(min-width: 1024px) 700px, 90vw"
                    className="parallax object-cover object-[45%_50%]"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Mission and vision */}
        <section className="relative overflow-clip py-12 lg:py-16">
          <PetalMark className="-right-20 -top-16 w-[320px]" />
          <Container className="relative grid gap-6 md:grid-cols-2">
            <div
              data-reveal="left"
              className="rounded-[20px] bg-brand-navy p-8 text-white sm:p-10"
            >
              <IconBadge icon={Target} />
              <h2 className="mt-7 text-2xl font-semibold">Our mission</h2>
              <p className="mt-3 text-lg leading-relaxed text-white/85">
                To empower communities in South Sudan by improving economic
                well-being, promoting social equity and protecting the
                environment.
              </p>
            </div>
            <div
              data-reveal="right"
              style={order(1)}
              className="rounded-[20px] bg-brand-mist p-8 sm:p-10"
            >
              <IconBadge icon={Eye} />
              <h2 className="mt-7 text-2xl font-semibold">Our vision</h2>
              <p className="mt-3 text-lg leading-relaxed text-brand-slate">
                A brighter, more equitable South Sudan, where everyone has the
                chance to thrive, in this generation and the ones that follow.
              </p>
            </div>
          </Container>
        </section>

        {/* Goals */}
        <section className="bg-brand-mist py-12 lg:py-16">
          <Container>
            <div data-reveal className="mx-auto max-w-2xl text-center">
              <Heading>Three goals behind everything we do</Heading>
            </div>
            <ul className="mt-9 grid gap-6 md:grid-cols-3">
              {goals.map((goal, index) => (
                <li
                  key={goal.title}
                  data-reveal="deal"
                  style={order(index)}
                  className="rounded-[20px] bg-white p-2.5"
                >
                  <div className="relative aspect-[4/3] overflow-clip rounded-[14px]">
                    <Image
                      src={goal.image}
                      alt={goal.alt}
                      fill
                      sizes="(min-width: 768px) 520px, 110vw"
                      className="parallax object-cover"
                    />
                  </div>
                  <div className="p-5 pb-6">
                    <h3 className="text-xl font-semibold">{goal.title}</h3>
                    <p className="mt-2 leading-relaxed text-brand-slate">
                      {goal.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* How a project runs */}
        <section className="bg-brand-navy py-12 text-white lg:py-16">
          <Container>
            <div data-reveal className="max-w-2xl">
              <Heading>How we work with a community</Heading>
            </div>
            <ol className="steps relative mt-9 grid gap-10 md:grid-cols-3 md:gap-8">
              <li
                aria-hidden
                role="presentation"
                className="absolute bottom-0 left-[27px] top-0 w-0.5 bg-white/15 md:bottom-auto md:left-0 md:right-0 md:top-[27px] md:h-0.5 md:w-auto"
              >
                <span className="steps-line block size-full origin-top bg-brand-sky md:origin-left" />
              </li>
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  style={order(index)}
                  className="relative flex gap-5 md:block"
                >
                  <span
                    aria-hidden
                    className="step-number grid size-14 shrink-0 place-items-center rounded-full border-2 border-brand-sky bg-brand-sky text-2xl font-semibold text-brand-navy"
                  >
                    {index + 1}
                  </span>
                  <div data-reveal style={order(index)} className="md:mt-5">
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 text-lg leading-relaxed text-white/85">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Team: appears once people are added in components/site/content.ts */}
        {team.length > 0 && (
          <section className="py-12 lg:py-16">
            <Container>
              <div data-reveal className="mx-auto max-w-2xl text-center">
                <Heading>Meet our team</Heading>
              </div>
              <ul className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {team.map((person, index) => (
                  <li
                    key={person.name}
                    data-reveal="pop"
                    style={order(index % 3)}
                    className="rounded-[20px] bg-brand-mist p-2.5"
                  >
                    <div className="relative aspect-[11/10] overflow-clip rounded-[14px]">
                      <Image
                        src={person.photo}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-2.5 rounded-[14px] bg-white p-6">
                      <h3 className="text-xl font-semibold">{person.name}</h3>
                      <p className="mt-1 text-brand-slate">{person.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}

        {/* What we do */}
        <section className="relative overflow-clip bg-brand-mist py-12 lg:py-16">
          <Container className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div data-reveal="left">
              <Heading>What we work on</Heading>
              <p className="mt-5 text-lg leading-relaxed text-brand-slate">
                Our programs support each other. A healthy child can stay in
                school, and a parent with an income can keep them there.
              </p>
              <div className="mt-8">
                <ArrowButton href="/programs">See our programs</ArrowButton>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {programs.map((item, index) => (
                <li key={item.slug} data-reveal="right" style={order(index % 2)}>
                  <Link
                    href={`/programs/${item.slug}`}
                    className="flex h-full items-center gap-4 rounded-[20px] bg-white p-5 text-lg font-semibold leading-snug transition-colors hover:text-brand-blue"
                  >
                    <IconBadge icon={item.icon} />
                    {item.title}
                  </Link>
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

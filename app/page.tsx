import Image from "next/image";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CircleCheck,
  Droplets,
  Eye,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Laptop,
  Leaf,
  Scale,
  School,
  Sprout,
  Target,
  Users,
} from "lucide-react";
import { ContactDetails } from "@/components/site/contact-details";
import { ContactForm } from "@/components/site/contact-form";
import { SiteFooter } from "@/components/site/footer";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { SiteHeader } from "@/components/site/header";
import { CountUp, ScrollReveal } from "@/components/site/motion";
import {
  ArrowButton,
  Container,
  Heading,
  IconBadge,
  PetalMark,
  contactHref,
} from "@/components/site/ui";

const commitments = [
  {
    title: "Economic well-being",
    text: "Skills and support that help families earn a steady living.",
  },
  {
    title: "Social equity",
    text: "Opportunity for the people who are most often left out.",
  },
  {
    title: "Environmental sustainability",
    text: "Progress today that protects land and water for tomorrow.",
  },
];

const programs = [
  {
    icon: BookOpen,
    title: "Education support",
    text: "School supplies, tutoring and scholarship opportunities for children who need them most.",
  },
  {
    icon: GraduationCap,
    title: "Youth mentorship and skills",
    text: "Mentors and practical training that help young people move from learning into work.",
  },
  {
    icon: HandHeart,
    title: "Women's empowerment",
    text: "Financial literacy, business training and small loans for women starting or growing a business.",
  },
];

const principles = [
  {
    icon: Users,
    title: "Communities lead",
    text: "We plan with the people a project is for, so it answers the needs they name.",
  },
  {
    icon: Scale,
    title: "The most vulnerable come first",
    text: "We start where the need is most urgent and the options are fewest.",
  },
  {
    icon: Sprout,
    title: "Built to last",
    text: "We teach communities to run and maintain what we build together.",
  },
  {
    icon: Leaf,
    title: "Care for the environment",
    text: "We weigh what each project means for the next generation as well as this one.",
  },
];

const waysToHelp = [
  {
    topic: "volunteer",
    image: "/images/hero.webp",
    alt: "A woman and a young girl looking at a tablet together",
    title: "Volunteer",
    text: "Mentor, teach or lend a skill",
  },
  {
    topic: "partner",
    image: "/images/signup.webp",
    alt: "A doctor in a white coat talking at his desk",
    title: "Partner with us",
    text: "Bring your organization's expertise",
  },
  {
    topic: "donate",
    image: "/images/slide-1.jpg",
    alt: "A family putting coins into a piggy bank",
    title: "Donate",
    text: "Give once or support us regularly",
  },
];

const initiatives = [
  { icon: School, title: "Education for All" },
  { icon: Droplets, title: "Clean Water Project" },
  { icon: Laptop, title: "Digital literacy training" },
  { icon: HeartPulse, title: "Community health education" },
];

const facts = [
  {
    figure: "2.8 million",
    text: "school-age children are out of school. That is more than 7 in every 10.",
    source: "UNICEF, July 2025",
    href: "https://www.unicef.org/southsudan/press-releases/south-sudan-58-million-education-program-reach-thousands-out-school-children",
  },
  {
    figure: "39%",
    text: "of people had access to safe drinking water in 2023.",
    source: "UNICEF annual report, 2023",
    href: "https://www.unicef.org/media/152296/file/South-Sudan-2023-COAR.pdf",
  },
  {
    figure: "14%",
    text: "of people had access to basic sanitation in 2023.",
    source: "UNICEF annual report, 2023",
    href: "https://www.unicef.org/media/152296/file/South-Sudan-2023-COAR.pdf",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-x-clip bg-white text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        {/* Hero */}
        <section className="bg-brand-navy text-white">
          <HeroCarousel />
          <Container>
            <ul className="hero-points grid gap-8 border-t border-white/15 py-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15">
              {commitments.map((item) => (
                <li
                  key={item.title}
                  className="md:px-8 md:first:pl-0 md:last:pr-0"
                >
                  <h2 className="flex items-center gap-2.5 text-xl font-semibold">
                    <CircleCheck
                      aria-hidden
                      className="size-5 shrink-0 text-brand-sky"
                    />
                    {item.title}
                  </h2>
                  <p className="mt-2 leading-relaxed text-white/80">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* About */}
        <section id="about" className="bg-brand-mist py-12 lg:py-16">
          <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <div className="relative pb-14 pl-10 sm:pl-20">
              <div data-reveal="photo" className="relative aspect-[5/6] overflow-clip rounded-[20px]">
                <Image
                  src="/161925420616-min.jpg"
                  alt="A young boy looking out from a doorway"
                  fill
                  sizes="(min-width: 1024px) 520px, 90vw"
                  className="parallax object-cover object-[66%_50%]"
                />
              </div>
              <div
                data-reveal="pop"
                style={{ "--i": 3 } as CSSProperties}
                className="absolute bottom-0 left-0 aspect-square w-[46%] overflow-clip rounded-[20px] border-[6px] border-brand-mist"
              >
                <Image
                  src="/16192539057-min.jpg"
                  alt="Two boys leaning out of a wooden window"
                  fill
                  sizes="(min-width: 1024px) 450px, 75vw"
                  className="parallax object-cover object-[48%_50%]"
                />
              </div>
            </div>
            <div data-reveal="right">
              <Heading>
                Helping South Sudan&apos;s communities grow stronger
              </Heading>
              <p className="mt-5 text-lg leading-relaxed text-brand-slate">
                APPRENTICE is a nonprofit organization. We work alongside
                communities on the things that shape everyday life: a place in
                school, a way to earn, good health and water that is safe to
                drink.
              </p>
              <div className="mt-9 grid gap-5 sm:grid-cols-2">
                <div className="rounded-[20px] bg-white p-7">
                  <IconBadge icon={Target} />
                  <h3 className="mt-7 text-xl font-semibold">Our mission</h3>
                  <p className="mt-2 leading-relaxed text-brand-slate">
                    To empower communities through better livelihoods, social
                    equity and care for the environment.
                  </p>
                </div>
                <div className="rounded-[20px] bg-white p-7">
                  <IconBadge icon={Eye} />
                  <h3 className="mt-7 text-xl font-semibold">Our vision</h3>
                  <p className="mt-2 leading-relaxed text-brand-slate">
                    A brighter, more equitable South Sudan for this generation
                    and the ones that follow.
                  </p>
                </div>
              </div>
              <div className="mt-9">
                <ArrowButton href="/#how-we-work">How we work</ArrowButton>
              </div>
            </div>
          </Container>
        </section>

        {/* Programs */}
        <section
          id="programs"
          className="relative overflow-clip py-12 lg:py-16"
        >
          <PetalMark className="-right-20 -top-16 w-[320px]" />
          <Container className="relative">
            <div data-reveal className="mx-auto max-w-2xl text-center">
              <Heading>Practical help that opens doors</Heading>
            </div>
            <ul className="mt-9 grid gap-6 md:grid-cols-3">
              {programs.map((program, index) => (
                <li
                  key={program.title}
                  data-reveal
                  style={{ "--i": index } as CSSProperties}
                  className="flex flex-col rounded-[20px] bg-brand-mist p-8"
                >
                  <IconBadge icon={program.icon} />
                  <h3 className="mt-9 text-[1.375rem] font-semibold leading-snug">
                    {program.title}
                  </h3>
                  <p className="mb-8 mt-3 leading-relaxed text-brand-slate">
                    {program.text}
                  </p>
                  <Link
                    href={contactHref("programs")}
                    className="group mt-auto flex items-center gap-2 border-t border-brand-navy/15 pt-6 font-semibold hover:text-brand-blue"
                  >
                    Ask about this program
                    <span className="sr-only">: {program.title}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* How we work */}
        <section id="how-we-work" className="bg-brand-mist py-12 lg:py-16">
          <Container>
            <div data-reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
              <div>
                <Heading>
                  Change lasts when the community owns it
                </Heading>
              </div>
              <p className="text-lg leading-relaxed text-brand-slate">
                Four principles guide where we work, who we work with and what
                we leave behind.
              </p>
            </div>
            <div className="mt-9 grid gap-6 lg:grid-cols-2">
              <div data-reveal="photo" className="relative aspect-[4/3] overflow-clip rounded-[20px] lg:aspect-auto">
                <Image
                  src="/cg-5.jpg"
                  alt="Children sitting together while corn roasts over a fire"
                  fill
                  sizes="(min-width: 1024px) 900px, 92vw"
                  className="parallax object-cover object-[60%_50%]"
                />
              </div>
              <ul className="divide-y divide-brand-navy/10 rounded-[20px] bg-white">
                {principles.map((item, index) => (
                  <li
                    key={item.title}
                    data-reveal="right"
                    style={{ "--i": index } as CSSProperties}
                    className="flex gap-5 p-7 sm:p-8"
                  >
                    <IconBadge icon={item.icon} />
                    <div>
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-brand-slate">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* Get involved */}
        <section
          id="get-involved"
          className="relative overflow-clip py-12 lg:py-16"
        >
          <PetalMark className="-bottom-24 -left-24 w-[340px]" />
          <Container className="relative">
            <div data-reveal className="mx-auto max-w-2xl text-center">
              <Heading>
                Three ways to stand with South Sudan
              </Heading>
            </div>
            <ul className="mt-9 grid gap-6 md:grid-cols-3">
              {waysToHelp.map((way, index) => (
                <li
                  key={way.topic}
                  data-reveal="pop"
                  style={{ "--i": index } as CSSProperties}
                >
                  <Link
                    href={contactHref(way.topic)}
                    className="group flex h-full flex-col rounded-[20px] bg-brand-mist p-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                  >
                    <div className="relative aspect-[11/10] overflow-clip rounded-[14px]">
                      <Image
                        src={way.image}
                        alt={way.alt}
                        fill
                        sizes="(min-width: 768px) 600px, 130vw"
                        className="parallax object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
                      />
                    </div>
                    <div className="mt-2.5 flex flex-1 items-center justify-between gap-4 rounded-[14px] bg-white p-6">
                      <div>
                        <h3 className="text-xl font-semibold">{way.title}</h3>
                        <p className="mt-1 text-brand-slate">{way.text}</p>
                      </div>
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-blue text-white transition-colors group-hover:bg-brand-navy">
                        <ArrowUpRight aria-hidden className="size-[22px]" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Initiatives */}
        <section className="bg-brand-mist py-12 lg:py-16">
          <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div data-reveal="photo" className="relative aspect-[8/7] overflow-clip rounded-[20px]">
              <Image
                src="/62ff2501467761660888321.png"
                alt="A teacher helping a boy with his writing at a school desk"
                fill
                sizes="(min-width: 1024px) 800px, 130vw"
                className="parallax object-cover object-[55%_50%]"
              />
            </div>
            <div data-reveal="right">
              <Heading>
                From the classroom to the water point
              </Heading>
              <p className="mt-5 text-lg leading-relaxed text-brand-slate">
                A child who is healthy and has clean water nearby can stay in
                school. That is why our initiatives work side by side.
              </p>
              <ul className="mt-9 grid gap-x-6 gap-y-5 border-b border-brand-navy/15 pb-9 sm:grid-cols-2">
                {initiatives.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-4 text-lg font-semibold leading-snug"
                  >
                    <IconBadge icon={item.icon} />
                    {item.title}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <ArrowButton href="/#contact">Contact us</ArrowButton>
              </div>
            </div>
          </Container>
        </section>

        {/* Facts */}
        <section className="bg-brand-navy py-12 text-white lg:py-16">
          <Container>
            <div data-reveal className="max-w-2xl">
              <Heading>
                What families in South&nbsp;Sudan are facing
              </Heading>
            </div>
            <ul className="mt-9 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15">
              {facts.map((fact, index) => (
                <li
                  key={fact.figure}
                  data-reveal
                  style={{ "--i": index } as CSSProperties}
                  className="flex flex-col md:px-8 md:first:pl-0 md:last:pr-0"
                >
                  <p className="whitespace-nowrap text-5xl font-semibold tracking-tight text-brand-sky md:text-4xl lg:text-[3.5rem] lg:leading-none">
                    <CountUp value={fact.figure} />
                  </p>
                  <p className="mb-6 mt-4 text-lg leading-relaxed text-white/90">
                    {fact.text}
                  </p>
                  <a
                    href={fact.href}
                    className="mt-auto self-start text-sm text-white/75 underline underline-offset-4 hover:text-brand-sky"
                  >
                    {fact.source}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Contact */}
        <section id="contact" className="py-12 lg:py-16">
          <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div data-reveal="left">
              <Heading>
                Tell us how you&apos;d like to help
              </Heading>
              <p className="mt-5 text-lg leading-relaxed text-brand-slate">
                Whether you want to donate, volunteer, partner with us or ask a
                question, send a message and we&apos;ll reply by email with the
                next steps.
              </p>
              <ContactDetails className="mt-8 text-lg font-medium" />
              <div className="relative mt-10 hidden aspect-[2/1] overflow-clip rounded-[20px] lg:block">
                <Image
                  src="/A5C3C0E0-8D7E-4F95-B1F9-6B402D1512CA.jpeg"
                  alt="A crowd of children smiling up at the camera"
                  fill
                  sizes="500px"
                  className="parallax object-cover"
                />
              </div>
            </div>
            <div data-reveal="right">
              <Suspense>
                <ContactForm />
              </Suspense>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

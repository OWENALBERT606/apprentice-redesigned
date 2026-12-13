import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Laptop,
} from "lucide-react";
import { Container, Heading, IconBadge } from "./ui";
import { VolunteerForm } from "./volunteer-form";

const ways = [
  {
    key: "mentoring",
    icon: GraduationCap,
    title: "Mentor a young person",
    text: "Share what you know about work, study and planning ahead.",
  },
  {
    key: "tutoring",
    icon: BookOpen,
    title: "Tutor or teach",
    text: "Help children who have missed school or fallen behind.",
  },
  {
    key: "digital-skills",
    icon: Laptop,
    title: "Teach digital skills",
    text: "Guide beginners through computers and the internet.",
  },
  {
    key: "business",
    icon: HandHeart,
    title: "Support women in business",
    text: "Pass on bookkeeping, pricing, selling or planning skills.",
  },
  {
    key: "health",
    icon: HeartPulse,
    title: "Share health knowledge",
    text: "Explain healthy habits and how to prevent common illnesses.",
  },
  {
    key: "professional-skills",
    icon: BriefcaseBusiness,
    title: "Lend a professional skill",
    text: "Writing, design, photography, accounts or anything else you do well.",
  },
];

/** Choosing a way to help adds it to the form, through ?help= in the address. */
export function VolunteerSection() {
  return (
    <section className="bg-brand-mist py-12 lg:py-16">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-14">
        <div>
          <div data-reveal="left">
            <Heading>Ways you can help</Heading>
            <p className="mt-5 text-lg leading-relaxed text-brand-slate">
              Choose one and we&apos;ll add it to your message, or go straight
              to the form and tell us your own idea.
            </p>
          </div>
          <ul className="mt-8 grid gap-3">
            {ways.map((way, index) => (
              <li
                key={way.key}
                data-reveal="left"
                style={{ "--i": index % 3 } as CSSProperties}
              >
                <Link
                  href={`/volunteer?help=${way.key}#apply`}
                  className="group flex gap-5 rounded-[20px] bg-white p-5 transition-colors hover:text-brand-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue"
                >
                  <IconBadge icon={way.icon} />
                  <span className="flex-1">
                    <span className="block text-lg font-semibold leading-snug">
                      {way.title}
                    </span>
                    <span className="mt-1 block leading-relaxed text-brand-slate">
                      {way.text}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 shrink-0 self-center transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* Next.js won't scroll to a sticky element, so the id sits outside. */}
        <div id="apply" className="scroll-mt-6">
          <div data-reveal="right" className="lg:sticky lg:top-24">
            <Suspense>
              <VolunteerForm
                ways={ways.map(({ key, title }) => ({ key, title }))}
              >
                <Heading>Sign up to volunteer</Heading>
                <p className="mb-7 mt-4 text-lg leading-relaxed text-brand-slate">
                  Tell us a little about yourself and we&apos;ll reply by
                  email.
                </p>
              </VolunteerForm>
            </Suspense>
          </div>
        </div>
      </Container>
    </section>
  );
}

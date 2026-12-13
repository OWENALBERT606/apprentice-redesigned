import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { Container, Heading, IconBadge } from "@/components/site/ui";
import { siteConfig } from "@/config/site";

const description =
  "Contact APPRENTICE to donate, volunteer, partner with us or ask about a program in South Sudan.";

export const metadata: Metadata = {
  title: "Contact us | APPRENTICE",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact APPRENTICE", description, url: "/contact", images: ["/opengraph-image"] },
};

const { emails, phone, whatsapp, address } = siteConfig.contact;

/** Only the details filled in under `contact` in config/site.ts are shown. */
const details = [
  {
    icon: Phone,
    label: "Call us",
    values: phone ? [phone] : [],
    href: (value: string) => `tel:${value.replace(/\s/g, "")}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp us",
    values: whatsapp ? [whatsapp] : [],
    href: (value: string) => `https://wa.me/${value.replace(/\D/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email us",
    values: emails,
    href: (value: string) => `mailto:${value}`,
  },
  { icon: MapPin, label: "Visit us", values: address ? [address] : [] },
].filter((item) => item.values.length > 0);

/** Shows the whole country until there is an office address to point to. */
const mapUrl = `https://www.google.com/maps?${new URLSearchParams({
  q: address || "South Sudan",
  z: address ? "14" : "6",
  output: "embed",
})}`;

export default function ContactPage() {
  return (
    <div className="overflow-x-clip text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title="Contact us"
          trail={[{ href: "/", label: "Home" }, { label: "Contact us" }]}
          image="/child-right.jpg"
          alt="Two girls smiling and holding a sign that says Hope"
        />

        <section className="py-12 lg:py-16">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col">
              <div data-reveal="left">
                <Heading>Let&apos;s work on this together</Heading>
                <p className="mt-5 text-lg leading-relaxed text-brand-slate">
                  Whether you want to donate, volunteer, partner with us or
                  join a program, it starts with a message. Tell us what you
                  have in mind and we&apos;ll reply with the next steps.
                </p>
              </div>
              <div
                data-reveal="photo"
                className="relative mt-8 flex min-h-[360px] flex-1 flex-col justify-end overflow-clip rounded-[20px] bg-brand-navy text-white"
              >
                <Image
                  src="/photos/joyful-crowd.jpg"
                  alt="A large crowd of children laughing and cheering at the camera"
                  fill
                  sizes="(min-width: 1024px) 900px, 170vw"
                  className="parallax object-cover"
                />
                <div className="relative bg-gradient-to-t from-brand-navy via-brand-navy/85 via-60% to-transparent p-6 pt-20 sm:p-8 sm:pt-24">
                  {details.length > 0 ? (
                    <address className="flex flex-wrap gap-x-10 gap-y-5 not-italic">
                      {details.map((item) => (
                        <div key={item.label} className="flex items-center gap-4">
                          <IconBadge icon={item.icon} />
                          <div className="min-w-0">
                            <p className="text-white/90">{item.label}</p>
                            {item.values.map((value) => (
                              <p key={value} className="text-lg font-semibold">
                                {item.href ? (
                                  <a
                                    href={item.href(value)}
                                    className="break-words underline-offset-4 hover:underline"
                                  >
                                    {value}
                                  </a>
                                ) : (
                                  value
                                )}
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </address>
                  ) : (
                    <div className="flex items-center gap-4">
                      <IconBadge icon={MessageCircle} />
                      <div>
                        <p className="text-lg font-semibold">
                          Send us a message
                        </p>
                        <p className="text-white/90">We reply by email.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* "Donate" and "Volunteer" links land here with a topic chosen. */}
            <div id="contact" data-reveal="right" className="scroll-mt-6">
              <Suspense>
                <ContactForm className="glass h-full">
                  <Heading>Get in touch</Heading>
                  <p className="mb-7 mt-4 text-lg leading-relaxed text-brand-slate">
                    Fill in the form and your message goes straight to our team.
                  </p>
                </ContactForm>
              </Suspense>
            </div>
          </Container>
        </section>

        <section className="py-12 lg:py-16">
          <Container>
            <div data-reveal className="mx-auto max-w-2xl text-center">
              <Heading>
                {address
                  ? "Where to find us"
                  : "Working with communities across South Sudan"}
              </Heading>
            </div>
            <div
              data-reveal="photo"
              className="mt-9 h-[380px] overflow-clip rounded-[20px] glass lg:h-[500px]"
            >
              <iframe
                src={mapUrl}
                title={address ? `Map showing ${address}` : "Map of South Sudan"}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="size-full border-0"
              />
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

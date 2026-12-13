import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/footer";
import { Gallery, type GalleryPhoto } from "@/components/site/gallery";
import { SiteHeader } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/page-hero";
import { Container } from "@/components/site/ui";
import { getGalleryPhotos } from "@/lib/content";

const description = "Photos from APPRENTICE, a nonprofit in South Sudan.";

export const metadata: Metadata = {
  title: "Gallery | APPRENTICE",
  description,
  alternates: { canonical: "/gallery" },
  openGraph: { title: "Gallery", description, url: "/gallery", images: ["/opengraph-image"] },
};

/** The photos that came with the website. New ones are added in the dashboard. */
const originals: GalleryPhoto[] = [
  {
    src: "/photos/children-waving.jpg",
    alt: "A group of boys smiling and waving outdoors",
    width: 640,
    height: 640,
  },
  {
    src: "/photos/school-lunch.jpg",
    alt: "Schoolchildren in uniform lining up with their plates",
    width: 736,
    height: 981,
  },
  {
    src: "/photos/children-drawing.jpg",
    alt: "Children around a table drawing with colored pencils",
    width: 736,
    height: 726,
  },
  {
    src: "/photos/new-shoes.jpg",
    alt: "Children holding up pairs of new shoes beside a man in a yellow vest",
    width: 736,
    height: 981,
  },
  {
    src: "/photos/joyful-crowd.jpg",
    alt: "A large crowd of children laughing and cheering at the camera",
    width: 736,
    height: 552,
  },
  {
    src: "/16192535022-min.jpg",
    alt: "A group of schoolchildren in uniform, smiling and waving",
    width: 800,
    height: 500,
  },
  {
    src: "/62ff2501467761660888321.png",
    alt: "A teacher helping a boy with his writing at a school desk",
    width: 555,
    height: 458,
  },
  {
    src: "/161925418515-min.jpg",
    alt: "Children gathered behind a wire fence, in black and white",
    width: 800,
    height: 500,
  },
  {
    src: "/African-children-1.png",
    alt: "A group of children, one laughing at the camera",
    width: 511,
    height: 395,
  },
  {
    src: "/Teen Mums Photo 1.jpg",
    alt: "Two young women smiling with their arms around each other",
    width: 680,
    height: 434,
  },
  {
    src: "/cg-5.jpg",
    alt: "Children sitting together while corn roasts over a fire",
    width: 1080,
    height: 720,
  },
  {
    src: "/6621760575653donations-img-11.jpg",
    alt: "Clean water running from a tap into a cupped hand",
    width: 800,
    height: 507,
  },
  {
    src: "/161925420616-min.jpg",
    alt: "A young boy looking out from a doorway",
    width: 800,
    height: 500,
  },
  {
    src: "/A5C3C0E0-8D7E-4F95-B1F9-6B402D1512CA.jpeg",
    alt: "A crowd of children smiling up at the camera",
    width: 607,
    height: 356,
  },
  {
    src: "/16192539057-min.jpg",
    alt: "Two boys leaning out of a wooden window",
    width: 800,
    height: 500,
  },
  {
    src: "/child-right.jpg",
    alt: "Two girls smiling and holding a sign that says Hope",
    width: 1280,
    height: 720,
  },
  {
    src: "/details-small-2.9022279f877b78140cc4.png",
    alt: "Four students in school uniform, two giving a thumbs up",
    width: 450,
    height: 280,
  },
];

export const revalidate = 60;

export default async function GalleryPage() {
  const added = await getGalleryPhotos();
  const photos = [
    ...added.map(({ id, ...photo }) => ({ src: `/media/${id}`, ...photo })),
    ...originals,
  ];

  return (
    <div className="overflow-x-clip text-brand-navy">
      <ScrollReveal />
      <SiteHeader overlay />
      <main>
        <PageHero
          title="Gallery"
          trail={[{ href: "/", label: "Home" }, { label: "Gallery" }]}
          image="/child-right.jpg"
          alt="Two girls smiling and holding a sign that says Hope"
        />
        <section className="py-12 lg:py-16">
          <Container>
            <h2 className="sr-only">Photos</h2>
            <Gallery photos={photos} />
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

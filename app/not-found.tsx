import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ArrowButton, Container, Heading } from "@/components/site/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-brand-navy">
      <SiteHeader />
      <main className="flex-1">
        <Container className="py-28">
          <Heading>We couldn&apos;t find that page</Heading>
          <p className="mb-8 mt-4 max-w-lg text-lg text-brand-slate">
            It may have moved, or the link may be out of date.
          </p>
          <ArrowButton href="/">Go to the home page</ArrowButton>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}

import type { Metadata } from "next";
import Container from "../components/ui/Container";
import Eyebrow from "../components/ui/Eyebrow";
import Button from "../components/ui/Button";

export const metadata: Metadata = {
  title: "Not found — Umber",
  description: "The page you're looking for doesn't exist. See Umber's work or get in touch instead.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container className="max-w-3xl py-32">
      <Eyebrow>404</Eyebrow>
      <h1 className="mt-6 text-4xl sm:text-5xl">This page doesn&apos;t exist.</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
        You&apos;ve followed a broken link, or the page moved. Here&apos;s where to go instead.
      </p>
      <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
        <Button href="/#work">See the work</Button>
        <Button href="/#contact">Get in touch</Button>
      </div>
    </Container>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { PortfolioSection } from "@/components/site/PortfolioSection";
import { DemoSection } from "@/components/site/DemoSection";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "My Work & Sample Demonstrations — Nicole Creative Studio" },
      { name: "description", content: "Interactive fictional samples across executive support, bookkeeping, business organization, automation, research and creative digital work." },
      { property: "og:title", content: "My Work & Sample Demonstrations — Nicole Creative Studio" },
      { property: "og:description", content: "Explore clearly labeled sample projects: financial trackers, invoice organization, executive systems, automation and creative digital work." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <DemoSection headingAs="h1" first />
      <PortfolioSection />
      <CtaBand />
    </>
  );
}

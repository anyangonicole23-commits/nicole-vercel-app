import { createFileRoute } from "@tanstack/react-router";
import { WhySection } from "@/components/site/WhySection";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/why")({
  head: () => ({
    meta: [
      { title: "Why Work With Me — Nicole Creative Studio" },
      { name: "description", content: "A smarter way to work: proactive, organized and reliable executive, bookkeeping, AI-enhanced and creative business support." },
      { property: "og:title", content: "Why Work With Me — Nicole Creative Studio" },
      { property: "og:description", content: "An organized, detail-oriented and adaptable approach to business operations, executive support, bookkeeping and digital services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WhyPage,
});

function WhyPage() {
  return (
    <>
      <WhySection headingAs="h1" first />
      <CtaBand />
    </>
  );
}

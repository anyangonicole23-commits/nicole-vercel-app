import { createFileRoute } from "@tanstack/react-router";
import { ServicesSection } from "@/components/site/ServicesSection";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Executive, AI, Bookkeeping & Creative Services — Nicole Creative Studio" },
      { name: "description", content: "Explore four professional divisions: Executive & Administrative Support, AI & Workflow Automation, Bookkeeping Support, and Creative & Digital Services." },
      { property: "og:title", content: "Four Divisions of Business Support — Nicole Creative Studio" },
      { property: "og:description", content: "Executive assistance, workflow automation, organized bookkeeping support, design, content, websites and branding for growing businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <ServicesSection headingAs="h1" first />
      <CtaBand />
    </>
  );
}

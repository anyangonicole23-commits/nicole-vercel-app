import { createFileRoute } from "@tanstack/react-router";
import { PracticalPortfolioPage } from "@/components/site/PracticalPortfolioPage";

export const Route = createFileRoute("/practical-portfolio")({
  head: () => ({
    meta: [
      { title: "Practical Portfolio & Work Samples — Nicole Creative Studio" },
      {
        name: "description",
        content:
          "Explore fictional practical demonstrations in executive virtual assistance, bookkeeping administration and AI workflow automation.",
      },
      {
        property: "og:title",
        content: "Practical Portfolio & Work Samples — Nicole Creative Studio",
      },
      {
        property: "og:description",
        content:
          "Interactive fictional work samples across executive assistance, bookkeeping and conceptual workflow automation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PracticalPortfolioPage,
});

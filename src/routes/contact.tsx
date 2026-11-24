import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/site/ContactSection";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Book a Consultation — Nicole Creative Studio" },
      { name: "description", content: "Enquire about executive support, AI automation, bookkeeping support or creative digital services via the form, WhatsApp, email or LinkedIn." },
      { property: "og:title", content: "Contact & Book a Consultation — Nicole Creative Studio" },
      { property: "og:description", content: "Let's simplify your business operations. Enquire about executive support, bookkeeping, automation and creative digital services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <ContactSection headingAs="h1" first />
    </>
  );
}

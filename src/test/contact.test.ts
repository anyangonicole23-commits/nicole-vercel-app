import { describe, expect, it } from "vitest";
import { buildMailtoUrl, buildWhatsAppUrl, contactSchema } from "@/lib/contact";
import { SITE } from "@/lib/site";

const valid = {
  name: "Ada",
  email: "ada@example.com",
  company: "",
  service: "AI Tools & Workflow Automation",
  details: "I need help automating lead follow-ups.",
};

describe("contact form rules", () => {
  it("accepts a complete enquiry with company left blank", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("requires a service to be chosen", () => {
    expect(contactSchema.safeParse({ ...valid, service: "" }).success).toBe(false);
  });
  it("builds a WhatsApp link with digits only", () => {
    expect(buildWhatsAppUrl("+254 700-000-000", "Hi")).toBe("https://wa.me/254700000000?text=Hi");
  });
  it("puts the chosen service in the email subject", () => {
    const parsed = contactSchema.parse(valid);
    expect(buildMailtoUrl("a@b.com", parsed)).toContain(encodeURIComponent("Consultation request — AI Tools & Workflow Automation"));
  });
  it("accepts a Bookkeeping Support enquiry and keeps it in the email subject", () => {
    const parsed = contactSchema.parse({ ...valid, service: "Bookkeeping Support", details: "I need help organizing my monthly business records." });
    expect(buildMailtoUrl("a@b.com", parsed)).toContain(encodeURIComponent("Consultation request — Bookkeeping Support"));
  });
});

describe("Nicole's real contact details", () => {
  it("sends enquiries to the supplied email", () => {
    expect(SITE.email).toBe("anyangonicole23@gmail.com");
  });
  it("opens WhatsApp on the supplied number in international digits-only form", () => {
    expect(SITE.whatsapp).toBe("254702022443");
    expect(buildWhatsAppUrl(SITE.whatsapp)).toContain("https://wa.me/254702022443");
  });
  it("links the confirmed LinkedIn profile without sharing codes", () => {
    expect(SITE.linkedin).toBe("https://www.linkedin.com/in/nicole-anyango-a427a6358");
  });
  it("links the supplied Instagram account without sharing codes", () => {
    expect(SITE.instagram).toBe("https://www.instagram.com/victor_nicky254");
  });
});

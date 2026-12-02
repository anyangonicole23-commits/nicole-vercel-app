import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "@/lib/contact";

/** Public: saves an enquiry, then drafts a reply with AI and stores it beside the submission. */
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ name: data.name, email: data.email, company: data.company || null, service: data.service, details: data.details })
      .select("id")
      .single();
    if (error || !row) {
      console.error("Enquiry insert failed", error);
      throw new Error("We couldn't save your enquiry. Please try WhatsApp or email instead.");
    }

    try {
      const { streamResponse } = await import("@lovable.dev/ai-gateway");
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions:
          "You are Nicole of Nicole Creative Studio (Executive Virtual Assistance, AI & workflow automation, bookkeeping support, creative & digital services, based in Nairobi). Draft a concise, warm, professional email reply (under 120 words) to this enquiry. Thank them, reflect their need, propose a short discovery call and ask for 2-3 times that suit them. Do not promise prices, timelines, credentials or past client results. Sign off as Nicole. Return only the email body.",
        input: `Name: ${data.name}\nCompany: ${data.company || "-"}\nService: ${data.service}\nDetails: ${data.details}`,
      });
      let text = "";
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") text += event.delta;
      }
      await supabaseAdmin
        .from("contact_submissions")
        .update({ ai_reply: text.trim() || null, ai_reply_status: text.trim() ? "ready" : "failed" })
        .eq("id", row.id);
    } catch (err) {
      console.error("AI draft failed", err);
      await supabaseAdmin.from("contact_submissions").update({ ai_reply_status: "failed" }).eq("id", row.id);
    }
    return { ok: true };
  });

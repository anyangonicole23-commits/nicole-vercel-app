import { useState } from "react";
import { Check, Copy, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MESSAGES = [
  {
    id: "appointment",
    label: "Appointment",
    subject: "Appointment confirmed — Thursday, 3 December",
    body: "Hello Jordan,\n\nThis is a confirmation of your planning session on Thursday, 3 December 2026, at 10:30 EAT. The 45-minute meeting will be held online; the calendar invitation includes the access details.\n\nPlease let me know if you need to adjust the time.\n\nKind regards,\nNicole",
  },
  {
    id: "follow-up",
    label: "Follow-up",
    subject: "Following up on the information requested",
    body: "Hello Casey,\n\nI am following up on the documents requested for the upcoming review. When convenient, please share the latest version by Tuesday so the team has time to prepare.\n\nThank you, and please let me know if anything is unclear.\n\nWarm regards,\nNicole",
  },
  {
    id: "scheduling",
    label: "Scheduling",
    subject: "Two options for next week’s review",
    body: "Hello Morgan,\n\nI have checked the calendar and can offer Wednesday at 11:00 EAT or Thursday at 14:00 EAT for a 30-minute review. If neither time works, please share a preferred window and I will check availability.\n\nBest regards,\nNicole",
  },
  {
    id: "admin-request",
    label: "Admin request",
    subject: "Re: Updated supplier details",
    body: "Hello Taylor,\n\nThank you for sending the updated supplier details. I have recorded the change in the sample vendor register and flagged the supporting document for finance review. No payment has been scheduled from this update.\n\nKind regards,\nNicole",
  },
] as const;

export function ClientCommunicationDemo() {
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");

  const copyDraft = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setCopyMessage("Sample draft copied to clipboard.");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyMessage("Clipboard access is unavailable in this browser.");
    }
  };

  return (
    <div className="space-y-4">
      <p className="rounded-xl border border-gold/30 bg-gold/10 p-3 text-xs text-gold-deep">
        Fictional examples for tone and structure; confirm names, dates and details before sending.
      </p>
      <Tabs defaultValue="appointment">
        <div className="overflow-x-auto pb-2">
          <TabsList
            aria-label="Client communication examples"
            className="h-auto min-w-max flex-nowrap justify-start bg-secondary/70"
          >
            {MESSAGES.map((message) => (
              <TabsTrigger
                key={message.id}
                value={message.id}
                className="rounded-full px-3 text-xs data-[state=active]:bg-gradient-royal data-[state=active]:text-primary-foreground"
              >
                {message.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {MESSAGES.map((message) => (
          <TabsContent key={message.id} value={message.id} className="mt-3">
            <section className="rounded-2xl border border-border bg-card p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                  <MailCheck aria-hidden />
                </span>
                <div>
                  <p className="eyebrow text-gold-deep">Subject</p>
                  <h3 className="mt-1 text-base font-medium">{message.subject}</h3>
                </div>
              </div>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                {message.body}
              </p>
              <Button
                type="button"
                size="sm"
                variant="elegant"
                className="mt-4"
                onClick={() => void copyDraft(`${message.subject}\n\n${message.body}`)}
              >
                {copied ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
                {copied ? "Copied" : "Copy sample text"}
              </Button>
              <p className="sr-only" aria-live="polite">
                {copyMessage}
              </p>
            </section>
          </TabsContent>
        ))}
      </Tabs>
      <p className="text-xs text-muted-foreground">
        All correspondence is illustrative; no real client or recipient is represented.
      </p>
    </div>
  );
}

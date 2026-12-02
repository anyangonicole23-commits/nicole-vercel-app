import { useState } from "react";
import { ArrowUpRight, Check, Clock3, Mail, Reply } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Urgent", "Important", "Follow-up", "General"] as const;
type Category = (typeof CATEGORIES)[number];

const EMAILS = [
  {
    id: "urgent-board-pack",
    category: "Urgent",
    sender: "Board secretary · fictional",
    subject: "Board pack review requested by 3:00 pm",
    received: "08:12",
    nextAction: "Alert the executive; confirm the financial appendix is ready before sharing.",
    response:
      "Hello Morgan,\n\nThank you for flagging the deadline. I am confirming the latest finance appendix now and will send the complete review pack for approval before 2:30 pm.\n\nBest,\nNicole",
  },
  {
    id: "important-investor",
    category: "Important",
    sender: "Investor relations · fictional",
    subject: "Follow-up discussion on revised terms",
    received: "09:05",
    nextAction: "Share two available times and hold a 30-minute review slot.",
    response:
      "Hello Jordan,\n\nThank you for sharing the updated terms. The executive team is reviewing them and would be glad to schedule a 30-minute discussion. Would Thursday at 10:00 or Friday at 14:00 EAT work for you?\n\nKind regards,\nNicole",
  },
  {
    id: "follow-up-proposal",
    category: "Follow-up",
    sender: "Partnership team · fictional",
    subject: "Proposal follow-up — reminder due today",
    received: "Yesterday",
    nextAction: "Send a courteous check-in and set a second reminder only if needed.",
    response:
      "Hello Casey,\n\nI am following up on the proposal shared last week. Please let me know if you would like any additional details or a brief call to discuss the next steps.\n\nWarm regards,\nNicole",
  },
  {
    id: "general-receipt",
    category: "General",
    sender: "Operations desk · fictional",
    subject: "Receipt for the team supplies order",
    received: "10:18",
    nextAction: "File the receipt in the monthly records folder; no reply is required.",
    response:
      "Hello Taylor,\n\nThank you for sending the receipt. It has been filed with the November records for review.\n\nBest,\nNicole",
  },
] as const;

const categoryTone: Record<string, string> = {
  Urgent: "border-destructive/30 bg-destructive/10 text-destructive",
  Important: "border-primary/20 bg-primary/10 text-primary",
  "Follow-up": "border-gold/40 bg-gold/15 text-gold-deep",
  General: "border-border bg-secondary text-secondary-foreground",
};

export function ExecutiveInboxDemo() {
  const [category, setCategory] = useState<Category>("All");
  const [selectedId, setSelectedId] = useState<string>(EMAILS[0].id);
  const filtered =
    category === "All" ? EMAILS : EMAILS.filter((email) => email.category === category);
  const selected = EMAILS.find((email) => email.id === selectedId) ?? EMAILS[0];

  const setFilter = (next: Category) => {
    setCategory(next);
    const nextEmail = next === "All" ? EMAILS[0] : EMAILS.find((email) => email.category === next);
    if (nextEmail) setSelectedId(nextEmail.id);
  };

  return (
    <div className="space-y-4">
      <p className="rounded-xl border border-gold/30 bg-gold/10 p-3 text-xs leading-relaxed text-gold-deep">
        Fictional sample inbox. Drafts are examples for executive approval, not sent messages.
      </p>
      <div
        className="flex gap-2 overflow-x-auto pb-1"
        role="group"
        aria-label="Filter sample inbox"
      >
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setFilter(item)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-xs transition",
              category === item
                ? "border-transparent bg-gradient-royal text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-gold hover:text-primary",
            )}
          >
            {item}
            {item !== "All" && (
              <span className="ml-1 opacity-70">
                ({EMAILS.filter((email) => email.category === item).length})
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div
          className="overflow-hidden rounded-2xl border border-border bg-card"
          aria-label="Sample emails"
        >
          {filtered.map((email) => (
            <button
              key={email.id}
              type="button"
              aria-pressed={selectedId === email.id}
              onClick={() => setSelectedId(email.id)}
              className={cn(
                "block w-full border-b border-border p-3 text-left transition last:border-0 hover:bg-secondary/50",
                selectedId === email.id && "bg-secondary/70",
              )}
            >
              <span className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="truncate">{email.sender}</span>
                <span className="shrink-0">{email.received}</span>
              </span>
              <span className="mt-1 block text-sm font-medium">{email.subject}</span>
              <Badge variant="outline" className={cn("mt-2", categoryTone[email.category])}>
                {email.category}
              </Badge>
            </button>
          ))}
        </div>
        <section
          className="rounded-2xl border border-border bg-card p-4 sm:p-5"
          aria-label="Selected message and response draft"
        >
          <div className="flex items-center gap-2">
            <Mail aria-hidden className="size-4 text-gold-deep" />
            <p className="text-xs font-medium text-muted-foreground">Suggested next action</p>
          </div>
          <p className="mt-2 text-sm leading-relaxed">{selected.nextAction}</p>
          <div className="mt-4 rounded-xl bg-secondary/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="eyebrow text-primary">Draft for review</p>
              <Badge variant="secondary">
                <Clock3 data-icon="inline-start" />
                Approval pending
              </Badge>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">{selected.response}</p>
          </div>
          <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <Reply aria-hidden className="size-4 text-gold-deep" />
            The executive reviews and sends the final reply.
          </p>
          <span className="sr-only" aria-live="polite">
            Selected {selected.category} email from {selected.sender}
          </span>
        </section>
      </div>
      <p className="flex items-center gap-2 text-xs text-primary">
        <Check aria-hidden />
        Follow-up date and handling priority stay visible with the message.
      </p>
    </div>
  );
}

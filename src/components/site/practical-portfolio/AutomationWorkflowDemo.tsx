import { useState } from "react";
import { ArrowRight, Bot, Check, RotateCcw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Stage = "Trigger" | "Automation" | "Action" | "Result";
type Scenario = {
  id: string;
  name: string;
  tools: string[];
  steps: Array<{ stage: Stage; title: string; detail: string }>;
};

const SCENARIOS: Scenario[] = [
  {
    id: "email-follow-up-automation",
    name: "Automated email follow-up",
    tools: ["Gmail", "Make.com or Zapier", "Human approval"],
    steps: [
      {
        stage: "Trigger",
        title: "No reply after 3 business days",
        detail: "A fictional proposal email is tagged for follow-up.",
      },
      {
        stage: "Automation",
        title: "Check reply and stop rules",
        detail: "Look for a new reply, opt-out or changed status before continuing.",
      },
      {
        stage: "Action",
        title: "Prepare a courteous draft",
        detail: "Create a personalized reminder and a review task; do not auto-send.",
      },
      {
        stage: "Result",
        title: "Approved follow-up tracked",
        detail: "A person reviews the draft; any reply stops further reminders.",
      },
    ],
  },
  {
    id: "lead-capture-organization",
    name: "Lead capture and organization",
    tools: ["Google Forms", "Google Sheets", "Make.com / Zapier"],
    steps: [
      {
        stage: "Trigger",
        title: "New enquiry submitted",
        detail: "A fictional prospect completes a sample business enquiry form.",
      },
      {
        stage: "Automation",
        title: "Validate and deduplicate",
        detail: "Check required fields, consent, email format and existing records.",
      },
      {
        stage: "Action",
        title: "Create an organized lead row",
        detail: "Add source, received date, owner and next-action date to a sample CRM sheet.",
      },
      {
        stage: "Result",
        title: "Owner receives a review task",
        detail: "A notification includes the record link and a suggested response deadline.",
      },
    ],
  },
  {
    id: "automated-task-creation",
    name: "Automated task creation",
    tools: ["Gmail", "Asana / Trello", "Zapier or Make.com"],
    steps: [
      {
        stage: "Trigger",
        title: "Request email is labeled",
        detail: "An executive marks a fictional request as ready for task conversion.",
      },
      {
        stage: "Automation",
        title: "Extract proposed task fields",
        detail: "Rules identify a summary, requested due date and suggested owner.",
      },
      {
        stage: "Action",
        title: "Create a reviewable task",
        detail: "Add a draft task with source-email link, priority and approval status.",
      },
      {
        stage: "Result",
        title: "Owner confirms assignment",
        detail: "The owner checks the details before the deadline reminder is scheduled.",
      },
    ],
  },
  {
    id: "meeting-reminders",
    name: "Meeting reminder workflow",
    tools: ["Google Calendar", "Gmail", "Make.com / Zapier"],
    steps: [
      {
        stage: "Trigger",
        title: "Meeting is 24 hours away",
        detail: "A sample calendar event reaches its reminder window.",
      },
      {
        stage: "Automation",
        title: "Check attendees and agenda",
        detail: "Confirm invite status, time zone and that the approved agenda link is present.",
      },
      {
        stage: "Action",
        title: "Prepare reminder message",
        detail: "Send or queue a concise reminder with meeting details and preparation link.",
      },
      {
        stage: "Result",
        title: "Exceptions go to the assistant",
        detail: "Missing agenda or unanswered invitations are flagged for a human follow-up.",
      },
    ],
  },
  {
    id: "ai-document-preparation",
    name: "AI-assisted document preparation",
    tools: ["Google Docs", "AI productivity tool", "Human fact-check"],
    steps: [
      {
        stage: "Trigger",
        title: "Approved notes are ready",
        detail: "A sanitized sample agenda and meeting notes are placed in a draft folder.",
      },
      {
        stage: "Automation",
        title: "Draft from allowed sources",
        detail:
          "AI organizes the supplied material into a brief with source notes and open questions.",
      },
      {
        stage: "Action",
        title: "Create a review document",
        detail: "Save a clearly labeled draft; do not send it to attendees automatically.",
      },
      {
        stage: "Result",
        title: "Human verifies and approves",
        detail: "The owner checks names, figures, context and confidentiality before sharing.",
      },
    ],
  },
  {
    id: "spreadsheet-updates",
    name: "Automated spreadsheet updates",
    tools: ["Google Sheets", "CSV intake", "Make.com / Zapier"],
    steps: [
      {
        stage: "Trigger",
        title: "New sample CSV arrives",
        detail: "A monthly records file is dropped into a designated review folder.",
      },
      {
        stage: "Automation",
        title: "Validate columns and duplicates",
        detail: "Check dates, required fields, currency and possible duplicate transaction IDs.",
      },
      {
        stage: "Action",
        title: "Update a draft register",
        detail: "Append valid rows to a sample spreadsheet and separate exceptions for review.",
      },
      {
        stage: "Result",
        title: "Reconciled update summary",
        detail: "A reviewer sees rows added, skipped and flagged before the month is closed.",
      },
    ],
  },
];

const STAGES: Stage[] = ["Trigger", "Automation", "Action", "Result"];

export function AutomationWorkflowDemo({ demoId }: { demoId: string }) {
  const scenario = SCENARIOS.find((item) => item.id === demoId) ?? SCENARIOS[0]!;
  const [activeStep, setActiveStep] = useState(-1);

  const advance = () =>
    setActiveStep((current) => (current >= STAGES.length - 1 ? 0 : current + 1));
  const reset = () => setActiveStep(-1);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-xl border border-gold/30 bg-gold/10 p-4 sm:flex-row sm:items-start">
        <Bot aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-deep" />
        <div>
          <p className="text-sm font-medium">Conceptual workflow demonstration</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            No live Make.com, Zapier, Google Workspace or AI integration is connected. This diagram
            describes a proposed flow; human review and approval remain explicit.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2" aria-label="Tools in this proposed workflow">
        {scenario.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground"
          >
            {tool}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-border bg-card px-3 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
        {STAGES.map((stage, index) => (
          <span key={stage} className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-full px-2.5 py-1",
                activeStep >= index && "bg-primary/10 text-primary",
              )}
            >
              {stage}
            </span>
            {index < STAGES.length - 1 && (
              <ArrowRight aria-hidden className="size-3 text-gold-deep" />
            )}
          </span>
        ))}
      </div>
      <ol
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        aria-label={`${scenario.name} steps`}
      >
        {scenario.steps.map((step, index) => (
          <li
            key={step.stage}
            className={cn(
              "rounded-2xl border p-4 transition-colors",
              activeStep >= index ? "border-primary/40 bg-secondary/70" : "border-border bg-card",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="eyebrow text-gold-deep">{step.stage}</span>
              <span className="grid size-7 place-items-center rounded-full bg-secondary text-xs text-primary">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-3 text-lg leading-snug">{step.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{step.detail}</p>
            {activeStep === index && (
              <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-primary">
                <Check aria-hidden className="size-3.5" />
                Current sample step
              </p>
            )}
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="hero" onClick={advance}>
          <Zap data-icon="inline-start" />
          {activeStep < 0
            ? "Run sample workflow"
            : activeStep === STAGES.length - 1
              ? "Restart walkthrough"
              : "Advance to next step"}
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={reset} disabled={activeStep < 0}>
          <RotateCcw data-icon="inline-start" />
          Reset
        </Button>
        <span className="text-xs text-muted-foreground" aria-live="polite">
          {activeStep < 0
            ? "Walk through the proposed flow one step at a time."
            : `${STAGES[activeStep]} · ${scenario.name}`}
        </span>
      </div>
    </div>
  );
}

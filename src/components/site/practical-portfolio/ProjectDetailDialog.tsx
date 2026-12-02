import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, ChartColumn, Workflow } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AutomationWorkflowDemo } from "./AutomationWorkflowDemo";
import { BookkeepingWorkbench } from "./BookkeepingWorkbench";
import { ClientCommunicationDemo } from "./ClientCommunicationDemo";
import { ExecutiveInboxDemo } from "./ExecutiveInboxDemo";
import type { WorkSample } from "./work-samples";
import { CalendarDemo, MeetingDemo, TasksDemo, TravelDemo } from "../demos/Demos";

const BOOKKEEPING_TABS: Record<
  string,
  "journal" | "tracker" | "profit-loss" | "receivables" | "payables" | "reconciliation" | "reports"
> = {
  journal: "journal",
  tracker: "tracker",
  "profit-loss": "profit-loss",
  receivables: "receivables",
  payables: "payables",
  reconciliation: "reconciliation",
  reports: "reports",
};

const CATEGORY_LABELS = {
  executive: "Executive Virtual Assistance",
  bookkeeping: "Bookkeeping & Financial Administration",
  automation: "AI & Workflow Automation",
} as const;

export function ProjectDetailDialog({
  project,
  onOpenChange,
}: {
  project: WorkSample | null;
  onOpenChange: (project: WorkSample | null) => void;
}) {
  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => !open && onOpenChange(null)}>
      {project && (
        <DialogContent className="max-h-[90dvh] w-[calc(100vw-1.25rem)] max-w-6xl overflow-y-auto rounded-3xl border-gold/30 p-4 sm:p-7">
          <DialogHeader className="pr-8 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Practical Demonstration</Badge>
              <span className="text-xs text-muted-foreground">
                {CATEGORY_LABELS[project.category]}
              </span>
            </div>
            <DialogTitle className="font-display text-3xl font-medium sm:text-4xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="max-w-3xl leading-relaxed">
              Fictional example created to demonstrate a repeatable working process. No paid-client
              project or live third-party integration is implied.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-5 lg:grid-cols-[minmax(15rem,0.75fr)_minmax(0,1.5fr)]">
            <aside className="order-2 grid content-start gap-3 lg:order-1">
              <DetailBlock title="Business problem" text={project.problem} />
              <DetailBlock title="Task performed" text={project.task} />
              <section
                className="rounded-2xl border border-border bg-card p-4"
                aria-label="Tools used"
              >
                <p className="eyebrow text-primary">Tools used</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <Badge key={tool} variant="outline" className="font-normal">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </section>
              <section className="rounded-2xl border border-gold/30 bg-gold/10 p-4">
                <p className="eyebrow text-gold-deep">Final result</p>
                <p className="mt-2 text-sm leading-relaxed">{project.result}</p>
              </section>
            </aside>

            <section
              className="order-1 min-w-0 rounded-2xl border border-border bg-background p-3 sm:p-5 lg:order-2"
              aria-label={`${project.title} interactive demonstration`}
            >
              <div className="mb-4 flex items-center gap-2">
                {project.category === "executive" ? (
                  <CalendarDays aria-hidden className="size-4 text-gold-deep" />
                ) : project.category === "bookkeeping" ? (
                  <ChartColumn aria-hidden className="size-4 text-gold-deep" />
                ) : (
                  <Workflow aria-hidden className="size-4 text-gold-deep" />
                )}
                <p className="eyebrow text-primary">Interactive sample workspace</p>
              </div>
              <DemoWorkspace project={project} />
            </section>
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Sample workflow only · review all details before applying to a real business.
            </p>
            <Button asChild variant="hero" size="lg">
              <Link to="/contact" onClick={() => onOpenChange(null)}>
                Discuss similar support <ArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}

function DemoWorkspace({ project }: { project: WorkSample }) {
  switch (project.demo) {
    case "calendar":
      return <CalendarDemo />;
    case "inbox":
      return <ExecutiveInboxDemo />;
    case "meeting":
      return <MeetingDemo />;
    case "travel":
      return <TravelDemo />;
    case "tasks":
      return <TasksDemo />;
    case "client-communications":
      return <ClientCommunicationDemo />;
    case "journal":
      return <BookkeepingWorkbench initialTab="journal" />;
    case "tracker":
      return <BookkeepingWorkbench initialTab="tracker" />;
    case "profit-loss":
      return <BookkeepingWorkbench initialTab="profit-loss" />;
    case "receivables":
      return <BookkeepingWorkbench initialTab="receivables" />;
    case "payables":
      return <BookkeepingWorkbench initialTab="payables" />;
    case "reconciliation":
      return <BookkeepingWorkbench initialTab="reconciliation" />;
    case "reports":
      return <BookkeepingWorkbench initialTab="reports" />;
    default:
      return <AutomationWorkflowDemo demoId={project.demo} />;
  }
}

function DetailBlock({ title, text }: { title: string; text: string }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4">
      <p className="eyebrow text-primary">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
    </section>
  );
}

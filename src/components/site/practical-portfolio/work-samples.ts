import {
  Bell,
  BookOpen,
  CalendarDays,
  Calculator,
  ChartColumn,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Landmark,
  ListTodo,
  Mail,
  MessageSquare,
  Plane,
  ReceiptText,
  Scale,
  Users,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type PortfolioCategory = "executive" | "bookkeeping" | "automation";

export type WorkSample = {
  id: string;
  category: PortfolioCategory;
  title: string;
  problem: string;
  task: string;
  tools: string[];
  result: string;
  demo: string;
  icon: LucideIcon;
};

export const PORTFOLIO_CATEGORIES: Array<{
  id: PortfolioCategory;
  label: string;
  description: string;
}> = [
  {
    id: "executive",
    label: "Executive Virtual Assistance",
    description:
      "Practical systems for protecting executive time, keeping communication clear and moving work forward.",
  },
  {
    id: "bookkeeping",
    label: "Bookkeeping & Financial Administration",
    description:
      "A fictional month of balanced records, payable and receivable tracking, reconciliations and core reports.",
  },
  {
    id: "automation",
    label: "AI & Workflow Automation",
    description:
      "Conceptual workflows that show how routine business admin could be connected, reviewed and streamlined.",
  },
];

export const WORK_SAMPLES: WorkSample[] = [
  {
    id: "executive-calendar",
    category: "executive",
    title: "Executive Calendar Management",
    problem: "A busy week has overlapping meetings, deadlines and no protected focus time.",
    task: "Build a time-blocked weekly calendar, identify a client-priority conflict, and demonstrate a coordinated reschedule with reminders.",
    tools: ["Google Calendar (example)", "Priority blocks", "Meeting reminders"],
    result: "A readable weekly plan with a resolved conflict and protected preparation time.",
    demo: "calendar",
    icon: CalendarDays,
  },
  {
    id: "executive-inbox",
    category: "executive",
    title: "Professional Email Management",
    problem: "Important requests can disappear in a crowded inbox or wait too long for a response.",
    task: "Sort fictional messages into Urgent, Important, Follow-up and General; surface the next action and draft a polished reply for approval.",
    tools: ["Gmail / Outlook (example)", "Priority labels", "Follow-up reminders"],
    result:
      "A triaged inbox where urgent items are visible and drafts remain ready for executive review.",
    demo: "inbox",
    icon: Mail,
  },
  {
    id: "meeting-coordination",
    category: "executive",
    title: "Meeting Coordination Pack",
    problem: "A planning meeting needs preparation, clear notes and accountable follow-through.",
    task: "Coordinate the invitation, agenda and fictional attendees; capture decisions, assign action items and prepare the follow-up email.",
    tools: ["Google Calendar (example)", "Google Docs (example)", "Action tracker"],
    result: "A complete meeting record with checked-off actions and a ready-to-send recap.",
    demo: "meeting",
    icon: Users,
  },
  {
    id: "travel-itinerary",
    category: "executive",
    title: "Travel & Itinerary Planning",
    problem:
      "A multi-day business trip involves disconnected travel, accommodation and meeting details.",
    task: "Arrange the fictional flight itinerary, hotel, local transport, meeting schedule, reminders and packing checklist in one view.",
    tools: ["Itinerary template", "Calendar (example)", "Travel checklist"],
    result:
      "A day-by-day itinerary with logistics and a clear note that every booking detail is fictional.",
    demo: "travel",
    icon: Plane,
  },
  {
    id: "project-task-board",
    category: "executive",
    title: "Project & Task Management",
    problem: "Tasks are spread across a team with varying owners, deadlines and progress.",
    task: "Organize fictional work into a live task board with owners, priorities, due dates, progress and status updates.",
    tools: ["Asana / Trello (example)", "Task board", "Progress tracker"],
    result: "A working status board that makes completed, active and pending work easy to review.",
    demo: "tasks",
    icon: ListTodo,
  },
  {
    id: "client-communications",
    category: "executive",
    title: "Professional Client Communication",
    problem: "Routine client interactions need a consistent, warm and precise tone.",
    task: "Prepare fictional appointment confirmations, scheduling options, administrative replies and follow-up messages for review.",
    tools: ["Email templates", "Calendar availability", "Communication checklist"],
    result:
      "Reusable, professional message drafts with clear dates, next steps and courteous sign-offs.",
    demo: "client-communications",
    icon: MessageSquare,
  },
  {
    id: "transaction-journal",
    category: "bookkeeping",
    title: "Transaction Recording & Journal",
    problem: "A small studio needs a clear audit trail and entries that balance debit to credit.",
    task: "Record opening balances and November transactions with dates, references, account names, categories, debits and credits.",
    tools: ["Double-entry journal", "Spreadsheet-ready records", "Fictional USD data"],
    result:
      "Every journal entry balances; the closing trial balance supports the reports in this demonstration.",
    demo: "journal",
    icon: BookOpen,
  },
  {
    id: "income-expense-tracker",
    category: "bookkeeping",
    title: "Monthly Income & Expense Tracker",
    problem:
      "Owners need to see categorized monthly activity and its cumulative effect at a glance.",
    task: "Track November income and expenses by account, calculate totals automatically and show a running profit balance.",
    tools: ["Monthly ledger", "Account categories", "Running calculation"],
    result:
      "Accrual-basis activity reconciles to the profit and loss statement for the same month.",
    demo: "tracker",
    icon: Calculator,
  },
  {
    id: "profit-loss",
    category: "bookkeeping",
    title: "Profit & Loss Statement",
    problem: "Revenue alone does not explain the month’s gross margin or operating result.",
    task: "Summarize service revenue, cost of sales, gross profit, categorized operating expenses and net profit.",
    tools: ["Income statement", "Chart of accounts", "Monthly close review"],
    result:
      "The sample statement calculates November net profit of $4,338 from the journal entries.",
    demo: "profit-loss",
    icon: ChartColumn,
  },
  {
    id: "accounts-receivable",
    category: "bookkeeping",
    title: "Accounts Receivable & Invoice Tracking",
    problem: "Outstanding customer invoices need payment visibility and timely follow-up.",
    task: "Track fictional invoices, issue and due dates, payments received, remaining balances and overdue status.",
    tools: ["Invoice register", "Payment log", "Due-date review"],
    result: "Open receivables total $4,200, including one clearly identified overdue balance.",
    demo: "receivables",
    icon: ReceiptText,
  },
  {
    id: "accounts-payable",
    category: "bookkeeping",
    title: "Accounts Payable & Payment Schedule",
    problem: "Supplier bills need due-date monitoring without overstating amounts already paid.",
    task: "Record fictional supplier bills, payments, outstanding balances and upcoming payment dates.",
    tools: ["Bill register", "Payment schedule", "Supplier ledger"],
    result: "Open supplier balances total $380; paid bills remain visible as completed records.",
    demo: "payables",
    icon: Wallet,
  },
  {
    id: "bank-reconciliation",
    category: "bookkeeping",
    title: "Bank Reconciliation",
    problem:
      "The bank statement and bookkeeping cash ledger differ because a deposit has not cleared.",
    task: "Match statement activity, identify the $450 deposit in transit and calculate the adjusted balance difference.",
    tools: ["Bank statement", "Cash ledger", "Reconciliation checklist"],
    result:
      "The adjusted statement balance and book cash both equal $6,818; the reconciliation difference is $0.",
    demo: "reconciliation",
    icon: Landmark,
  },
  {
    id: "financial-reports",
    category: "bookkeeping",
    title: "Financial Reports & Cash Flow",
    problem: "A business needs a consistent view of what it owns, owes, earned and spent.",
    task: "Prepare a balance sheet, profit and loss report, and cash flow summary from the same fictional journal.",
    tools: ["Balance sheet", "P&L", "Cash flow report"],
    result:
      "Assets equal liabilities plus equity, and the cash flow closing balance agrees with the ledger.",
    demo: "reports",
    icon: FileSpreadsheet,
  },
  {
    id: "email-follow-up-automation",
    category: "automation",
    title: "Automated Email Follow-up",
    problem: "Prospective enquiries can go quiet after an initial reply or proposal.",
    task: "Map a consent-aware reminder that checks for a response, prepares a courteous follow-up and pauses for review where appropriate.",
    tools: ["Gmail (example)", "Make.com / Zapier concept", "Human review"],
    result:
      "A consistent follow-up sequence with clear stop conditions and no claim of a live connection.",
    demo: "email-follow-up",
    icon: Mail,
  },
  {
    id: "lead-capture-organization",
    category: "automation",
    title: "Lead Capture & Organization",
    problem: "New enquiries arrive from multiple forms and are easy to miss or duplicate.",
    task: "Map form validation, lead tagging, a central spreadsheet or CRM record and an owner notification.",
    tools: ["Google Forms / Sheets concept", "Make.com", "Zapier"],
    result:
      "A proposed intake flow that assigns each sample lead a source, status and next action.",
    demo: "lead-capture",
    icon: Users,
  },
  {
    id: "automated-task-creation",
    category: "automation",
    title: "Automated Task Creation",
    problem: "Requests in email often need to be copied into a task board by hand.",
    task: "Map how a labeled request becomes a task with a summary, assigned owner, deadline and acknowledgement.",
    tools: ["Gmail (example)", "Zapier / Make.com concept", "Asana / Trello"],
    result: "A proposed path from request to accountable task while keeping assignment reviewable.",
    demo: "task-creation",
    icon: ListTodo,
  },
  {
    id: "meeting-reminders",
    category: "automation",
    title: "Meeting Reminder Workflow",
    problem: "Attendees need timely reminders and the right preparation material before a meeting.",
    task: "Map a calendar trigger that checks invite status, attaches the agenda link and sends a reminder at the planned interval.",
    tools: ["Google Calendar / Gmail concept", "Make.com", "Zapier"],
    result: "A proposed reminder flow with attendee checks and a human-owned escalation path.",
    demo: "meeting-reminders",
    icon: Bell,
  },
  {
    id: "ai-document-preparation",
    category: "automation",
    title: "AI-Assisted Document Preparation",
    problem:
      "Recurring briefs take time to assemble from agendas, notes and approved source material.",
    task: "Map a workflow that drafts a structured document from approved inputs, then routes it for human fact-checking.",
    tools: ["Google Docs concept", "AI productivity tool", "Human review"],
    result: "A review-first draft process that keeps sensitive material out of unapproved tools.",
    demo: "document-preparation",
    icon: FileText,
  },
  {
    id: "spreadsheet-updates",
    category: "automation",
    title: "Automated Spreadsheet Updates",
    problem: "Repeated spreadsheet imports can create inconsistent categories and duplicate rows.",
    task: "Map a reviewed CSV intake that validates fields, flags duplicates and updates a sample Google Sheets register.",
    tools: ["Google Sheets concept", "Make.com / Zapier", "Validation checklist"],
    result:
      "A proposed spreadsheet refresh with checks, exception handling and a traceable update summary.",
    demo: "spreadsheet-updates",
    icon: FileSpreadsheet,
  },
];

export function getCategorySamples(category: PortfolioCategory) {
  return WORK_SAMPLES.filter((sample) => sample.category === category);
}

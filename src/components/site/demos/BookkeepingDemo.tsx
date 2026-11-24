import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Check, CircleDollarSign, FileSpreadsheet, Landmark, ReceiptText } from "lucide-react";
import { cn } from "@/lib/utils";

const money = (value: number) => `${value < 0 ? "−" : ""}$${Math.abs(value).toLocaleString("en-US")}`;

const TRANSACTIONS = [
  { id: 1, date: "03 Nov", description: "Client retainer — Northstar Advisory", kind: "Income", category: "Client revenue", amount: 2400 },
  { id: 2, date: "06 Nov", description: "Strategy workshop — Orbit Works", kind: "Income", category: "Client revenue", amount: 850 },
  { id: 3, date: "08 Nov", description: "Brand design project — Luma House", kind: "Income", category: "Client revenue", amount: 1700 },
  { id: 4, date: "10 Nov", description: "Software subscriptions", kind: "Expense", category: "Operations", amount: -185 },
  { id: 5, date: "14 Nov", description: "Contractor support", kind: "Expense", category: "Professional services", amount: -620 },
  { id: 6, date: "18 Nov", description: "Co-working space", kind: "Expense", category: "Workspace", amount: -240 },
  { id: 7, date: "21 Nov", description: "Internet and phone", kind: "Expense", category: "Utilities", amount: -95 },
  { id: 8, date: "25 Nov", description: "Bank service charges", kind: "Expense", category: "Bank fees", amount: -25 },
] as const;

const CATEGORIES = ["Client revenue", "Operations", "Professional services", "Workspace", "Utilities", "Bank fees", "Review category"] as const;
const INVOICES = [
  { id: "INV-104", client: "Northstar Advisory", due: "05 Nov", amount: 1200, initial: "Paid" },
  { id: "INV-105", client: "Orbit Works", due: "28 Nov", amount: 850, initial: "Sent" },
  { id: "INV-106", client: "Luma House", due: "18 Nov", amount: 600, initial: "Overdue" },
] as const;
type InvoiceStatus = "Sent" | "Overdue" | "Paid";
type Tab = "tracker" | "transactions" | "invoices" | "summary" | "workflow";

const TABS: { id: Tab; label: string }[] = [
  { id: "tracker", label: "Income & expenses" },
  { id: "transactions", label: "Transactions" },
  { id: "invoices", label: "Invoices" },
  { id: "summary", label: "Summary" },
  { id: "workflow", label: "Workflow" },
];

export function BookkeepingDemo() {
  const [tab, setTab] = useState<Tab>("tracker");
  const [categories, setCategories] = useState<Record<number, string>>(() => Object.fromEntries(TRANSACTIONS.map((item) => [item.id, item.category])));
  const [invoiceStatus, setInvoiceStatus] = useState<Record<string, InvoiceStatus>>(() => Object.fromEntries(INVOICES.map((invoice) => [invoice.id, invoice.initial])));
  const [checks, setChecks] = useState([false, false, false, false, false]);
  const income = TRANSACTIONS.filter((item) => item.amount > 0).reduce((sum, item) => sum + item.amount, 0);
  const expenses = Math.abs(TRANSACTIONS.filter((item) => item.amount < 0).reduce((sum, item) => sum + item.amount, 0));
  const workflowSteps = ["Create a dedicated monthly records folder", "Record each fictional transaction and category", "Match entries to the sample bank statement", "Review invoice status and follow-up dates", "Prepare the basic income and expense summary"];

  return (
    <div className="space-y-5">
      <p className="rounded-xl border border-gold/30 bg-gold/15 p-3 text-xs leading-relaxed text-gold-deep"><strong>Demonstration only:</strong> Aster & Co. Studio is fictional. All names, invoices and US-dollar figures are sample data — no private client financial information is used.</p>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Bookkeeping sample views">
        {TABS.map((item) => <button key={item.id} role="tab" aria-selected={tab === item.id} onClick={() => setTab(item.id)} className={cn("rounded-full border px-3 py-1.5 text-xs transition", tab === item.id ? "border-transparent bg-gradient-royal text-primary-foreground" : "border-border bg-card hover:border-gold")}>{item.label}</button>)}
      </div>

      {tab === "tracker" && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <Metric icon={ArrowUpRight} label="Sample income" value={income} />
            <Metric icon={ArrowDownLeft} label="Sample expenses" value={expenses} />
            <Metric icon={CircleDollarSign} label="Net cash movement" value={income - expenses} />
          </div>
          <TransactionTable categories={categories} onCategory={(id, category) => setCategories((current) => ({ ...current, [id]: category }))} limit={5} />
          <button onClick={() => setTab("transactions")} className="text-sm font-medium text-primary underline decoration-gold underline-offset-4">Review and categorize all 8 transactions</button>
        </div>
      )}

      {tab === "transactions" && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Use the category menus to practise consistent transaction organization. Changes update this demonstration only.</p>
          <TransactionTable categories={categories} onCategory={(id, category) => setCategories((current) => ({ ...current, [id]: category }))} />
          <p className="flex items-center gap-2 text-xs text-muted-foreground"><Landmark className="size-4 text-gold-deep" />Reconciliation support: compare these entries with the fictional November statement before marking the workflow complete.</p>
        </div>
      )}

      {tab === "invoices" && (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[620px] text-sm">
            <thead className="bg-secondary/60 text-left text-xs"><tr>{["Invoice", "Fictional client", "Due", "Amount", "Status"].map((heading) => <th key={heading} className="p-3 font-medium">{heading}</th>)}</tr></thead>
            <tbody>{INVOICES.map((invoice) => {
              const status = invoiceStatus[invoice.id] ?? invoice.initial;
              return <tr key={invoice.id} className="border-t border-border"><td className="p-3 font-medium">{invoice.id}</td><td className="p-3">{invoice.client}</td><td className="p-3">{invoice.due}</td><td className="p-3">{money(invoice.amount)}</td><td className="p-3"><button aria-label={`Update ${invoice.id} status`} onClick={() => setInvoiceStatus((current) => ({ ...current, [invoice.id]: status === "Paid" ? "Sent" : "Paid" }))} className={cn("rounded-full px-3 py-1 text-xs", status === "Paid" ? "bg-primary/10 text-primary" : status === "Overdue" ? "bg-destructive/10 text-destructive" : "bg-gold/25 text-gold-deep")}>{status}</button></td></tr>;
            })}</tbody>
          </table>
          <p className="border-t border-border p-3 text-xs text-muted-foreground">Tip: select a status to mark an invoice paid or return it to sent. Accounts receivable remains visible at a glance.</p>
        </div>
      )}

      {tab === "summary" && (
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="eyebrow text-primary">Basic financial summary · November</p>
            <div className="mt-6 space-y-5">
              <SummaryBar label="Income" value={income} total={income} />
              <SummaryBar label="Expenses" value={expenses} total={income} />
              <SummaryBar label="Net cash movement" value={income - expenses} total={income} />
            </div>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">This basic demonstration summary describes sample cash movement only. It is not an accountant-reviewed financial statement or tax advice.</p>
          </div>
          <div className="rounded-2xl bg-gradient-plum p-6 text-plum-foreground">
            <FileSpreadsheet className="size-6 text-gold" />
            <h4 className="mt-5 font-display text-3xl">Records ready for review</h4>
            <ul className="mt-5 space-y-3 text-sm text-plum-muted">{["8 transactions recorded", "8 categories assigned", "3 invoices tracked", "1 monthly summary prepared"].map((item) => <li key={item} className="flex gap-2"><Check className="size-4 shrink-0 text-gold" />{item}</li>)}</ul>
          </div>
        </div>
      )}

      {tab === "workflow" && (
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-center gap-3"><ReceiptText className="size-5 text-gold-deep" /><div><h4 className="font-display text-2xl">Monthly bookkeeping workflow</h4><p className="text-xs text-muted-foreground">{checks.filter(Boolean).length} of 5 sample checks complete</p></div></div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-gradient-royal transition-all duration-500" style={{ width: `${checks.filter(Boolean).length * 20}%` }} /></div>
          <ul className="mt-5 space-y-3">{workflowSteps.map((step, index) => <li key={step}><label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-3 text-sm transition hover:bg-secondary/50"><input type="checkbox" checked={checks[index]} onChange={() => setChecks((current) => current.map((checked, itemIndex) => itemIndex === index ? !checked : checked))} className="mt-0.5 accent-primary" /><span className={cn(checks[index] && "text-muted-foreground line-through")}>{step}</span></label></li>)}</ul>
        </div>
      )}
    </div>
  );
}

function Metric({ icon: Icon, label, value }: { icon: typeof ArrowUpRight; label: string; value: number }) {
  return <div className="rounded-2xl border border-border bg-card p-4"><Icon className="size-4 text-gold-deep" /><p className="mt-3 text-xs text-muted-foreground">{label}</p><p className="mt-1 font-display text-3xl text-primary">{money(value)}</p></div>;
}

function TransactionTable({ categories, onCategory, limit }: { categories: Record<number, string>; onCategory: (id: number, category: string) => void; limit?: number }) {
  const list = limit ? TRANSACTIONS.slice(0, limit) : TRANSACTIONS;
  return <div className="overflow-x-auto rounded-2xl border border-border bg-card"><table className="w-full min-w-[680px] text-sm"><thead className="bg-secondary/60 text-left text-xs"><tr>{["Date", "Description", "Type", "Category", "Amount"].map((heading) => <th key={heading} className="p-3 font-medium">{heading}</th>)}</tr></thead><tbody>{list.map((item) => <tr key={item.id} className="border-t border-border"><td className="p-3 text-muted-foreground">{item.date}</td><td className="p-3">{item.description}</td><td className="p-3">{item.kind}</td><td className="p-3"><select aria-label={`Category for ${item.description}`} value={categories[item.id]} onChange={(event) => onCategory(item.id, event.target.value)} className="max-w-44 rounded-lg border border-input bg-background px-2 py-1.5 text-xs text-foreground">{CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></td><td className={cn("p-3 text-right font-medium", item.amount > 0 ? "text-primary" : "text-foreground")}>{money(item.amount)}</td></tr>)}</tbody></table></div>;
}

function SummaryBar({ label, value, total }: { label: string; value: number; total: number }) {
  return <div><div className="flex items-center justify-between gap-4 text-sm"><span>{label}</span><strong>{money(value)}</strong></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-gradient-royal" style={{ width: `${Math.max(3, (value / total) * 100)}%` }} /></div></div>;
}

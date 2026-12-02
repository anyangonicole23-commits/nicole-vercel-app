import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowDownToLine,
  Check,
  FileSpreadsheet,
  Landmark,
  ReceiptText,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CASH_ACTIVITY,
  CASH_FLOW,
  FINANCIALS,
  JOURNAL,
  OPENING_CASH,
  OPERATING_EXPENSE_ACCOUNTS,
  PAYABLES,
  PROFIT_AND_LOSS_ACTIVITY,
  RECEIVABLES,
  REPORTING_PERIOD,
  REPORT_ROWS,
  type JournalLine,
} from "@/lib/bookkeeping-practical";
import { cn } from "@/lib/utils";

const CURRENCY = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = (value: number) => CURRENCY.format(value);
const dateLabel = (value: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(
    new Date(`${value}T12:00:00Z`),
  );

const VIEWS = [
  ["journal", "Journal"],
  ["tracker", "Income & expenses"],
  ["profit-loss", "Profit & loss"],
  ["receivables", "Receivables"],
  ["payables", "Payables"],
  ["reconciliation", "Bank reconciliation"],
  ["reports", "Financial reports"],
] as const;

type ViewId = (typeof VIEWS)[number][0];

export function BookkeepingWorkbench({ initialTab }: { initialTab: ViewId }) {
  return (
    <div className="rounded-2xl border border-border bg-secondary/30 p-3 sm:p-5">
      <div className="mb-4 flex flex-col gap-3 rounded-xl border border-gold/20 bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-royal text-primary-foreground">
            <FileSpreadsheet aria-hidden />
          </span>
          <div>
            <p className="text-sm font-medium">Cedar &amp; Cove Studio</p>
            <p className="text-xs text-muted-foreground">
              Fictional business · {REPORTING_PERIOD} · USD
            </p>
          </div>
        </div>
        <DownloadReportButton />
      </div>

      <Tabs key={initialTab} defaultValue={initialTab}>
        <div className="overflow-x-auto pb-2">
          <TabsList
            aria-label="Bookkeeping demonstration views"
            className="h-auto min-w-max flex-nowrap justify-start bg-secondary/70"
          >
            {VIEWS.map(([value, label]) => (
              <TabsTrigger
                key={value}
                value={value}
                className="h-9 rounded-full px-3 text-xs data-[state=active]:bg-gradient-royal data-[state=active]:text-primary-foreground"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="journal" className="mt-4">
          <JournalView />
        </TabsContent>
        <TabsContent value="tracker" className="mt-4">
          <IncomeExpenseView />
        </TabsContent>
        <TabsContent value="profit-loss" className="mt-4">
          <ProfitLossView />
        </TabsContent>
        <TabsContent value="receivables" className="mt-4">
          <ReceivablesView />
        </TabsContent>
        <TabsContent value="payables" className="mt-4">
          <PayablesView />
        </TabsContent>
        <TabsContent value="reconciliation" className="mt-4">
          <ReconciliationView />
        </TabsContent>
        <TabsContent value="reports" className="mt-4">
          <FinancialReportsView />
        </TabsContent>
      </Tabs>
      <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
        Sample bookkeeping practice only. Fictional records for a portfolio demonstration; not tax,
        audit or accounting advice.
      </p>
    </div>
  );
}

function JournalView() {
  const [account, setAccount] = useState("All accounts");
  const accounts = useMemo(
    () => ["All accounts", ...new Set(JOURNAL.map((line) => line.account))],
    [],
  );
  const lines =
    account === "All accounts" ? JOURNAL : JOURNAL.filter((line) => line.account === account);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl">General journal</p>
          <p className="text-sm text-muted-foreground">
            Opening balances and posted November entries; each reference balances.
          </p>
        </div>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Filter by account
          <select
            value={account}
            onChange={(event) => setAccount(event.target.value)}
            className="h-9 min-w-52 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
          >
            {accounts.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table
          className="w-full min-w-[790px] text-left text-xs"
          aria-label="Double-entry general journal"
        >
          <thead className="bg-secondary/70 text-muted-foreground">
            <tr>
              {["Date", "Reference", "Description", "Account", "Debit", "Credit"].map((label) => (
                <th key={label} scope="col" className="px-3 py-2.5 font-medium">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => (
              <tr key={`${line.entryId}-${line.account}`} className="border-t border-border">
                <td className="whitespace-nowrap px-3 py-2.5">{dateLabel(line.date)}</td>
                <td className="whitespace-nowrap px-3 py-2.5 font-medium text-primary">
                  {line.reference}
                </td>
                <td className="min-w-48 px-3 py-2.5 text-muted-foreground">{line.description}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{line.account}</td>
                <td className="whitespace-nowrap px-3 py-2.5 text-right tabular-nums">
                  {line.debit ? money(line.debit) : "—"}
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 text-right tabular-nums">
                  {line.credit ? money(line.credit) : "—"}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-primary/20 bg-secondary/50 font-semibold">
            <tr>
              <td colSpan={4} className="px-3 py-3">
                Journal totals · all accounts
              </td>
              <td className="px-3 py-3 text-right tabular-nums">{money(FINANCIALS.totalDebits)}</td>
              <td className="px-3 py-3 text-right tabular-nums">
                {money(FINANCIALS.totalCredits)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="flex items-center gap-2 text-xs text-primary">
        <Check aria-hidden /> Total debits equal total credits at {money(FINANCIALS.totalDebits)}.
      </p>
    </div>
  );
}

function IncomeExpenseView() {
  const [filter, setFilter] = useState("All activity");
  const activities =
    filter === "All activity"
      ? PROFIT_AND_LOSS_ACTIVITY
      : PROFIT_AND_LOSS_ACTIVITY.filter((item) => item.type === filter);
  const totals = {
    income: FINANCIALS.revenue,
    expenses: FINANCIALS.costOfSales + FINANCIALS.operatingExpenses,
    result: FINANCIALS.netProfit,
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric label="Income" value={totals.income} tone="primary" />
        <Metric label="Cost of sales + expenses" value={totals.expenses} />
        <Metric label="Net profit" value={totals.result} tone="gold" />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl">Categorized monthly activity</p>
          <p className="text-sm text-muted-foreground">
            Running balance shows cumulative accrual-basis profit, not cash on hand.
          </p>
        </div>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Show activity
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
          >
            {["All activity", "Income", "Expense"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table
          className="w-full min-w-[720px] text-left text-xs"
          aria-label="Monthly income and expense tracker"
        >
          <thead className="bg-secondary/70 text-muted-foreground">
            <tr>
              {["Date", "Description", "Category", "Type", "Amount", "Running balance"].map(
                (heading) => (
                  <th key={heading} scope="col" className="px-3 py-2.5 font-medium">
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {activities.map((item) => (
              <tr key={item.reference} className="border-t border-border">
                <td className="whitespace-nowrap px-3 py-2.5">{dateLabel(item.date)}</td>
                <td className="min-w-48 px-3 py-2.5">{item.description}</td>
                <td className="whitespace-nowrap px-3 py-2.5 text-muted-foreground">
                  {item.category}
                </td>
                <td className="px-3 py-2.5">{item.type}</td>
                <td
                  className={cn(
                    "whitespace-nowrap px-3 py-2.5 text-right tabular-nums",
                    item.amount > 0 ? "text-primary" : "text-foreground",
                  )}
                >
                  {item.amount > 0 ? "+" : "−"}
                  {money(Math.abs(item.amount))}
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 text-right font-medium tabular-nums">
                  {money(item.runningBalance)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-primary/20 bg-secondary/50 font-semibold">
            <tr>
              <td colSpan={4} className="px-3 py-3">
                November net profit
              </td>
              <td className="px-3 py-3 text-right">{money(FINANCIALS.netProfit)}</td>
              <td className="px-3 py-3 text-right">{money(FINANCIALS.netProfit)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

function ProfitLossView() {
  const expenseLines = OPERATING_EXPENSE_ACCOUNTS.map((account) => ({
    label: account,
    value: PROFIT_AND_LOSS_ACTIVITY.filter((item) => item.category === account).reduce(
      (sum, item) => sum + Math.abs(item.amount),
      0,
    ),
  }));
  const rows = [
    { label: "Revenue", value: FINANCIALS.revenue, strong: true },
    { label: "Cost of sales", value: -FINANCIALS.costOfSales, indent: true },
    { label: "Gross profit", value: FINANCIALS.grossProfit, strong: true, divider: true },
    ...expenseLines.map(({ label, value }) => ({ label, value: -value, indent: true })),
    {
      label: "Total operating expenses",
      value: -FINANCIALS.operatingExpenses,
      strong: true,
      divider: true,
    },
    { label: "Net profit", value: FINANCIALS.netProfit, strong: true, final: true },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <div className="border-b border-border px-4 py-3">
          <p className="eyebrow text-primary">Profit and loss · {REPORTING_PERIOD}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Accrual basis · Fictional sample business
          </p>
        </div>
        <table className="w-full text-left text-sm" aria-label="November profit and loss statement">
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.label}
                className={cn(
                  row.divider && "border-t border-border",
                  row.final && "bg-secondary/60 text-primary",
                )}
              >
                <th
                  scope="row"
                  className={cn(
                    "px-4 py-2.5 font-normal",
                    row.indent && "pl-8 text-muted-foreground",
                    row.strong && "font-semibold",
                  )}
                >
                  {row.label}
                </th>
                <td
                  className={cn(
                    "px-4 py-2.5 text-right tabular-nums",
                    row.strong && "font-semibold",
                  )}
                >
                  {money(row.value)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rounded-xl bg-gradient-plum p-5 text-plum-foreground">
        <p className="eyebrow text-gold">November result</p>
        <p className="mt-4 font-display text-4xl">{money(FINANCIALS.netProfit)}</p>
        <p className="mt-2 text-sm text-plum-muted">
          Net profit after cost of sales and operating expenses.
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-plum-foreground/15 pt-4 text-sm">
          <span>Gross profit</span>
          <strong>{money(FINANCIALS.grossProfit)}</strong>
        </div>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span>Operating expenses</span>
          <strong>{money(FINANCIALS.operatingExpenses)}</strong>
        </div>
      </div>
    </div>
  );
}

function ReceivablesView() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-display text-2xl">Customer invoice register</p>
          <p className="text-sm text-muted-foreground">
            Payments are shown against each fictional invoice.
          </p>
        </div>
        <Metric
          label="Open receivables"
          value={FINANCIALS.accountsReceivable}
          tone="primary"
          compact
        />
      </div>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table
          className="w-full min-w-[790px] text-left text-xs"
          aria-label="Accounts receivable invoice register"
        >
          <thead className="bg-secondary/70 text-muted-foreground">
            <tr>
              {[
                "Invoice / customer",
                "Due date",
                "Invoice",
                "Payments received",
                "Balance",
                "Status",
              ].map((heading) => (
                <th key={heading} scope="col" className="px-3 py-2.5 font-medium">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RECEIVABLES.map((invoice) => (
              <tr key={invoice.invoice} className="border-t border-border">
                <td className="px-3 py-3">
                  <p className="font-medium text-primary">{invoice.invoice}</p>
                  <p className="mt-1 text-muted-foreground">{invoice.customer}</p>
                </td>
                <td className="whitespace-nowrap px-3 py-3">{dateLabel(invoice.dueDate)}</td>
                <td className="whitespace-nowrap px-3 py-3 text-right tabular-nums">
                  {money(invoice.amount)}
                </td>
                <td className="px-3 py-3">
                  {invoice.payments.length
                    ? invoice.payments.map((payment) => (
                        <p key={payment.date}>
                          {money(payment.amount)} · {dateLabel(payment.date)}
                        </p>
                      ))
                    : "None"}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-right font-medium tabular-nums">
                  {money(invoice.outstanding)}
                </td>
                <td className="px-3 py-3">
                  <StatusBadge status={invoice.status} overdue={invoice.overdue} />
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-primary/20 bg-secondary/50 font-semibold">
            <tr>
              <td colSpan={4} className="px-3 py-3">
                Outstanding receivables
              </td>
              <td className="px-3 py-3 text-right">
                {money(RECEIVABLES.reduce((sum, invoice) => sum + invoice.outstanding, 0))}
              </td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="flex items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-xs text-muted-foreground">
        <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
        One fictional invoice remains overdue at the November 30 reporting cutoff; the other
        outstanding invoices are not yet due.
      </p>
    </div>
  );
}

function PayablesView() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-display text-2xl">Supplier bill schedule</p>
          <p className="text-sm text-muted-foreground">
            Paid and open bills stay visible for a clear audit trail.
          </p>
        </div>
        <Metric
          label="Open supplier balances"
          value={FINANCIALS.accountsPayable}
          tone="primary"
          compact
        />
      </div>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table
          className="w-full min-w-[730px] text-left text-xs"
          aria-label="Accounts payable supplier bill schedule"
        >
          <thead className="bg-secondary/70 text-muted-foreground">
            <tr>
              {[
                "Bill / supplier",
                "Bill date",
                "Due date",
                "Amount",
                "Paid",
                "Outstanding",
                "Status",
              ].map((heading) => (
                <th key={heading} scope="col" className="px-3 py-2.5 font-medium">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PAYABLES.map((bill) => (
              <tr key={bill.bill} className="border-t border-border">
                <td className="px-3 py-3">
                  <p className="font-medium text-primary">{bill.bill}</p>
                  <p className="mt-1 text-muted-foreground">{bill.supplier}</p>
                </td>
                <td className="whitespace-nowrap px-3 py-3">{dateLabel(bill.billDate)}</td>
                <td className="whitespace-nowrap px-3 py-3">{dateLabel(bill.dueDate)}</td>
                <td className="whitespace-nowrap px-3 py-3 text-right tabular-nums">
                  {money(bill.amount)}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-right tabular-nums">
                  {money(bill.paid)}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-right font-medium tabular-nums">
                  {money(bill.outstanding)}
                </td>
                <td className="px-3 py-3">
                  <StatusBadge status={bill.status} overdue={bill.overdue} />
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-primary/20 bg-secondary/50 font-semibold">
            <tr>
              <td colSpan={5} className="px-3 py-3">
                Outstanding accounts payable
              </td>
              <td className="px-3 py-3 text-right">
                {money(PAYABLES.reduce((sum, bill) => sum + bill.outstanding, 0))}
              </td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="text-xs text-muted-foreground">
        Open bills are scheduled for December 10 and December 15; the November contractor and
        opening-period bills are marked paid.
      </p>
    </div>
  );
}

function ReconciliationView() {
  const statementItems = CASH_ACTIVITY.filter((item) => !item.inTransit);
  const inTransitItems = CASH_ACTIVITY.filter((item) => item.inTransit);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric label="Statement ending balance" value={CASH_FLOW.bankStatementBalance} />
        <Metric label="Deposit in transit" value={CASH_FLOW.depositsInTransit} tone="gold" />
        <Metric label="Adjusted book balance" value={CASH_FLOW.ledgerCash} tone="primary" />
      </div>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table
          className="w-full min-w-[690px] text-left text-xs"
          aria-label="Bank statement records matched with the cash ledger"
        >
          <thead className="bg-secondary/70 text-muted-foreground">
            <tr>
              {["Date", "Reference", "Bank statement record", "Book amount", "Match"].map(
                (heading) => (
                  <th key={heading} scope="col" className="px-3 py-2.5 font-medium">
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {statementItems.map((item) => (
              <tr key={item.reference} className="border-t border-border">
                <td className="whitespace-nowrap px-3 py-2.5">{dateLabel(item.date)}</td>
                <td className="px-3 py-2.5 font-medium">{item.reference}</td>
                <td className="px-3 py-2.5">{item.description}</td>
                <td className="whitespace-nowrap px-3 py-2.5 text-right tabular-nums">
                  {item.amount < 0 ? "−" : "+"}
                  {money(Math.abs(item.amount))}
                </td>
                <td className="px-3 py-2.5">
                  <Badge variant="secondary" className="gap-1">
                    <Check aria-hidden data-icon="inline-start" />
                    Matched
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
        <div className="rounded-xl border border-gold/30 bg-gold/10 p-4">
          <div className="flex items-center gap-2">
            <Landmark aria-hidden className="size-4 text-gold-deep" />
            <p className="text-sm font-medium">Unmatched book item</p>
          </div>
          {inTransitItems.map((item) => (
            <p key={item.reference} className="mt-3 text-sm">
              {item.reference} · {item.description}: <strong>{money(item.amount)}</strong>
            </p>
          ))}
          <p className="mt-2 text-xs text-muted-foreground">
            Deposit is recorded in the ledger but appears after the statement cutoff.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-sm font-medium">Reconciliation check</p>
          <div className="mt-3 flex justify-between gap-3 text-sm">
            <span>Statement + deposit in transit</span>
            <strong>{money(CASH_FLOW.adjustedBankBalance)}</strong>
          </div>
          <div className="mt-2 flex justify-between gap-3 text-sm">
            <span>Book cash balance</span>
            <strong>{money(CASH_FLOW.ledgerCash)}</strong>
          </div>
          <div className="mt-3 flex justify-between border-t border-border pt-3 text-sm font-semibold text-primary">
            <span>Difference</span>
            <strong>{money(CASH_FLOW.reconciliationDifference)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinancialReportsView() {
  const balanceSheetRows = [
    ["Cash", FINANCIALS.cash],
    ["Accounts receivable", FINANCIALS.accountsReceivable],
    ["Equipment", FINANCIALS.equipment],
    ["Total assets", FINANCIALS.totalAssets],
    ["Accounts payable", FINANCIALS.accountsPayable],
    ["Owner capital", FINANCIALS.ownerCapital],
    ["Current-period profit", FINANCIALS.netProfit],
    ["Total liabilities and equity", FINANCIALS.totalLiabilitiesAndEquity],
  ] as const;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-2xl">November report pack</p>
          <p className="text-sm text-muted-foreground">
            Each report uses the same posted journal and November cutoff.
          </p>
        </div>
        <DownloadReportButton />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <StatementCard title="Balance sheet" subtitle="As at November 30, 2026">
          {balanceSheetRows.map(([label, amount]) => (
            <StatementRow key={label} label={label} amount={amount} />
          ))}
          <p className="mt-3 flex items-center gap-2 border-t border-border pt-3 text-xs text-primary">
            <Check aria-hidden />
            Assets equal liabilities plus equity.
          </p>
        </StatementCard>
        <StatementCard title="Profit and loss" subtitle="For November 2026">
          <StatementRow label="Revenue" amount={FINANCIALS.revenue} />
          <StatementRow label="Cost of sales" amount={-FINANCIALS.costOfSales} />
          <StatementRow label="Gross profit" amount={FINANCIALS.grossProfit} bold />
          <StatementRow label="Operating expenses" amount={-FINANCIALS.operatingExpenses} />
          <StatementRow label="Net profit" amount={FINANCIALS.netProfit} bold />
        </StatementCard>
        <StatementCard
          title="Cash flow summary"
          subtitle="Indirect demonstration of sample cash movement"
        >
          <StatementRow label="Opening cash" amount={CASH_FLOW.openingCash} />
          <StatementRow label="Operating activities" amount={CASH_FLOW.operatingNet} />
          <StatementRow label="Investing activities" amount={CASH_FLOW.investingNet} />
          <StatementRow label="Net cash change" amount={CASH_FLOW.netChange} bold />
          <StatementRow label="Closing cash" amount={CASH_FLOW.closingCash} bold />
        </StatementCard>
        <div className="rounded-xl border border-gold/30 bg-gold/10 p-4">
          <div className="flex items-center gap-2">
            <ReceiptText aria-hidden className="size-4 text-gold-deep" />
            <p className="text-sm font-medium">Report integrity</p>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Trial balance debits and credits: {money(FINANCIALS.totalDebits)} each. The balance
            sheet difference is {money(FINANCIALS.balanceSheetDifference)}.
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Download a CSV report pack for offline review. It contains only fictional sample
            figures.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatementCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-card p-4" aria-label={title}>
      <header className="mb-3 border-b border-border pb-3">
        <p className="font-display text-2xl">{title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </header>
      {children}
    </section>
  );
}

function StatementRow({
  label,
  amount,
  bold = false,
}: {
  label: string;
  amount: number;
  bold?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex justify-between gap-4 py-1.5 text-sm",
        bold && "font-semibold text-primary",
      )}
    >
      <span>{label}</span>
      <span className="tabular-nums">{money(amount)}</span>
    </div>
  );
}

function Metric({
  label,
  value,
  tone = "default",
  compact = false,
}: {
  label: string;
  value: number;
  tone?: "default" | "primary" | "gold";
  compact?: boolean;
}) {
  return (
    <div className={cn("rounded-xl border border-border bg-card p-3", compact && "min-w-48")}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p
        className={cn(
          "mt-1 font-display text-2xl tabular-nums",
          tone === "primary" && "text-primary",
          tone === "gold" && "text-gold-deep",
        )}
      >
        {money(value)}
      </p>
    </div>
  );
}

function StatusBadge({ status, overdue }: { status: string; overdue: boolean }) {
  return (
    <Badge variant={overdue ? "destructive" : status === "Paid" ? "secondary" : "outline"}>
      {status}
    </Badge>
  );
}

function DownloadReportButton() {
  const download = () => {
    const rows = [
      ["Report", "Line item", "Amount (USD)"],
      ...REPORT_ROWS.map(([report, label, amount]) => [report, label, amount.toFixed(2)]),
    ];
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "cedar-cove-november-2026-sample-reports.csv";
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <Button type="button" size="sm" variant="elegant" onClick={download}>
      <ArrowDownToLine data-icon="inline-start" />
      Download report CSV
    </Button>
  );
}

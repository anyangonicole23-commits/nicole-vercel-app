export type JournalLine = {
  entryId: string;
  date: string;
  reference: string;
  description: string;
  account: string;
  debit: number;
  credit: number;
};

type EntryLine = Omit<JournalLine, "entryId" | "date" | "reference" | "description">;
type JournalEntry = {
  id: string;
  date: string;
  reference: string;
  description: string;
  lines: EntryLine[];
};

export const REPORTING_PERIOD = "November 2026";
export const REPORT_CUTOFF = "2026-11-30";
export const OPENING_CASH = 6_500;

const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "opening",
    date: "2026-11-01",
    reference: "OPEN-01",
    description: "Opening balances from prior period",
    lines: [
      { account: "Cash", debit: 6_500, credit: 0 },
      { account: "Accounts receivable", debit: 1_800, credit: 0 },
      { account: "Accounts payable", debit: 0, credit: 800 },
      { account: "Owner capital", debit: 0, credit: 7_500 },
    ],
  },
  {
    id: "invoice-northstar",
    date: "2026-11-03",
    reference: "INV-241",
    description: "November advisory services invoiced to Northstar Advisory",
    lines: [
      { account: "Accounts receivable", debit: 4_800, credit: 0 },
      { account: "Service revenue", debit: 0, credit: 4_800 },
    ],
  },
  {
    id: "pay-opening-ap",
    date: "2026-11-05",
    reference: "PAY-108",
    description: "Paid prior-period Acacia Legal bill",
    lines: [
      { account: "Accounts payable", debit: 800, credit: 0 },
      { account: "Cash", debit: 0, credit: 800 },
    ],
  },
  {
    id: "receipt-kipepeo",
    date: "2026-11-06",
    reference: "RCPT-114",
    description: "Part payment received from Kipepeo Strategy",
    lines: [
      { account: "Cash", debit: 1_200, credit: 0 },
      { account: "Accounts receivable", debit: 0, credit: 1_200 },
    ],
  },
  {
    id: "hosting",
    date: "2026-11-08",
    reference: "EXP-220",
    description: "Cloud hosting, paid by bank",
    lines: [
      { account: "Software and hosting", debit: 180, credit: 0 },
      { account: "Cash", debit: 0, credit: 180 },
    ],
  },
  {
    id: "supplies-bill",
    date: "2026-11-10",
    reference: "BILL-073",
    description: "Office supplies bill from Inkline Office Supply",
    lines: [
      { account: "Office supplies", debit: 320, credit: 0 },
      { account: "Accounts payable", debit: 0, credit: 320 },
    ],
  },
  {
    id: "receipt-northstar",
    date: "2026-11-12",
    reference: "RCPT-119",
    description: "Part payment received from Northstar Advisory",
    lines: [
      { account: "Cash", debit: 2_500, credit: 0 },
      { account: "Accounts receivable", debit: 0, credit: 2_500 },
    ],
  },
  {
    id: "contractor-bill",
    date: "2026-11-15",
    reference: "BILL-078",
    description: "Contractor delivery cost from Juniper Design Partners",
    lines: [
      { account: "Cost of sales", debit: 800, credit: 0 },
      { account: "Accounts payable", debit: 0, credit: 800 },
    ],
  },
  {
    id: "pay-contractor",
    date: "2026-11-18",
    reference: "PAY-113",
    description: "Paid Juniper Design Partners contractor bill",
    lines: [
      { account: "Accounts payable", debit: 800, credit: 0 },
      { account: "Cash", debit: 0, credit: 800 },
    ],
  },
  {
    id: "invoice-juniper",
    date: "2026-11-20",
    reference: "INV-244",
    description: "Operations support invoiced to Juniper and Field Co.",
    lines: [
      { account: "Accounts receivable", debit: 1_750, credit: 0 },
      { account: "Service revenue", debit: 0, credit: 1_750 },
    ],
  },
  {
    id: "utilities",
    date: "2026-11-22",
    reference: "EXP-231",
    description: "Utilities paid by bank",
    lines: [
      { account: "Utilities", debit: 140, credit: 0 },
      { account: "Cash", debit: 0, credit: 140 },
    ],
  },
  {
    id: "rent",
    date: "2026-11-25",
    reference: "EXP-236",
    description: "Studio rent paid by bank",
    lines: [
      { account: "Rent", debit: 700, credit: 0 },
      { account: "Cash", debit: 0, credit: 700 },
    ],
  },
  {
    id: "subscription-bill",
    date: "2026-11-28",
    reference: "BILL-082",
    description: "Monthly collaboration software bill from Mosaic Cloud",
    lines: [
      { account: "Software and hosting", debit: 60, credit: 0 },
      { account: "Accounts payable", debit: 0, credit: 60 },
    ],
  },
  {
    id: "bank-fee",
    date: "2026-11-30",
    reference: "BANK-11",
    description: "Monthly bank service fee",
    lines: [
      { account: "Bank charges", debit: 12, credit: 0 },
      { account: "Cash", debit: 0, credit: 12 },
    ],
  },
  {
    id: "receipt-in-transit",
    date: "2026-11-30",
    reference: "RCPT-127",
    description: "Client payment deposited; clearing after statement date",
    lines: [
      { account: "Cash", debit: 450, credit: 0 },
      { account: "Accounts receivable", debit: 0, credit: 450 },
    ],
  },
  {
    id: "equipment",
    date: "2026-11-30",
    reference: "CAPEX-04",
    description: "Laptop equipment purchased by bank",
    lines: [
      { account: "Equipment", debit: 1_200, credit: 0 },
      { account: "Cash", debit: 0, credit: 1_200 },
    ],
  },
];

export const JOURNAL: JournalLine[] = JOURNAL_ENTRIES.flatMap((entry) =>
  entry.lines.map((line) => ({
    ...line,
    entryId: entry.id,
    date: entry.date,
    reference: entry.reference,
    description: entry.description,
  })),
);

const ACCOUNT_NETS = JOURNAL.reduce<Record<string, number>>((totals, line) => {
  totals[line.account] = (totals[line.account] ?? 0) + line.debit - line.credit;
  return totals;
}, {});

const debitBalance = (account: string) => ACCOUNT_NETS[account] ?? 0;
const creditBalance = (account: string) => -debitBalance(account);

export const OPERATING_EXPENSE_ACCOUNTS = [
  "Software and hosting",
  "Office supplies",
  "Utilities",
  "Rent",
  "Bank charges",
] as const;

const sumAccounts = (accounts: readonly string[]) =>
  accounts.reduce((total, account) => total + debitBalance(account), 0);

export const FINANCIALS = (() => {
  const revenue = creditBalance("Service revenue");
  const costOfSales = debitBalance("Cost of sales");
  const operatingExpenses = sumAccounts(OPERATING_EXPENSE_ACCOUNTS);
  const grossProfit = revenue - costOfSales;
  const netProfit = grossProfit - operatingExpenses;
  const cash = debitBalance("Cash");
  const accountsReceivable = debitBalance("Accounts receivable");
  const equipment = debitBalance("Equipment");
  const accountsPayable = creditBalance("Accounts payable");
  const ownerCapital = creditBalance("Owner capital");
  const totalAssets = cash + accountsReceivable + equipment;
  const closingEquity = ownerCapital + netProfit;
  const totalLiabilitiesAndEquity = accountsPayable + closingEquity;

  return {
    revenue,
    costOfSales,
    grossProfit,
    operatingExpenses,
    netProfit,
    cash,
    accountsReceivable,
    equipment,
    accountsPayable,
    ownerCapital,
    closingEquity,
    totalAssets,
    totalLiabilitiesAndEquity,
    balanceSheetDifference: totalAssets - totalLiabilitiesAndEquity,
    totalDebits: JOURNAL.reduce((sum, line) => sum + line.debit, 0),
    totalCredits: JOURNAL.reduce((sum, line) => sum + line.credit, 0),
  };
})();

export const PROFIT_AND_LOSS_ACTIVITY = JOURNAL_ENTRIES.flatMap((entry) =>
  entry.lines.flatMap((line) => {
    const isRevenue = line.account === "Service revenue";
    const isExpense =
      line.account === "Cost of sales" ||
      OPERATING_EXPENSE_ACCOUNTS.includes(
        line.account as (typeof OPERATING_EXPENSE_ACCOUNTS)[number],
      );
    if (!isRevenue && !isExpense) return [];
    return [
      {
        date: entry.date,
        reference: entry.reference,
        description: entry.description,
        category: line.account,
        type: isRevenue ? ("Income" as const) : ("Expense" as const),
        amount: line.credit - line.debit,
      },
    ];
  }),
).reduce<
  Array<{
    date: string;
    reference: string;
    description: string;
    category: string;
    type: "Income" | "Expense";
    amount: number;
    runningBalance: number;
  }>
>((rows, item) => {
  const previous = rows.at(-1)?.runningBalance ?? 0;
  rows.push({ ...item, runningBalance: previous + item.amount });
  return rows;
}, []);

export const CASH_ACTIVITY = JOURNAL_ENTRIES.flatMap((entry) => {
  if (entry.reference === "OPEN-01") return [];
  const cashLine = entry.lines.find((line) => line.account === "Cash");
  if (!cashLine) return [];
  return [
    {
      date: entry.date,
      reference: entry.reference,
      description: entry.description,
      amount: cashLine.debit - cashLine.credit,
      classification:
        entry.reference === "CAPEX-04" ? ("investing" as const) : ("operating" as const),
      inTransit: entry.reference === "RCPT-127",
    },
  ];
});

export const RECEIVABLES = [
  {
    invoice: "INV-226",
    customer: "Kipepeo Strategy (fictional)",
    issueDate: "2026-10-01",
    dueDate: "2026-10-31",
    amount: 1_800,
    payments: [{ date: "2026-11-06", amount: 1_200 }],
  },
  {
    invoice: "INV-241",
    customer: "Northstar Advisory (fictional)",
    issueDate: "2026-11-03",
    dueDate: "2026-12-03",
    amount: 4_800,
    payments: [{ date: "2026-11-12", amount: 2_500 }],
  },
  {
    invoice: "INV-244",
    customer: "Juniper and Field Co. (fictional)",
    issueDate: "2026-11-20",
    dueDate: "2026-12-20",
    amount: 1_750,
    payments: [{ date: "2026-11-30", amount: 450 }],
  },
].map((invoice) => {
  const paid = invoice.payments.reduce((total, payment) => total + payment.amount, 0);
  const outstanding = invoice.amount - paid;
  const overdue = outstanding > 0 && invoice.dueDate < REPORT_CUTOFF;
  return {
    ...invoice,
    paid,
    outstanding,
    overdue,
    status:
      outstanding === 0 ? "Paid" : overdue ? "Overdue" : paid > 0 ? "Part paid" : "Outstanding",
  };
});

export const PAYABLES = [
  {
    bill: "BILL-061",
    supplier: "Acacia Legal (fictional)",
    billDate: "2026-10-20",
    dueDate: "2026-11-05",
    amount: 800,
    payments: [{ date: "2026-11-05", amount: 800 }],
  },
  {
    bill: "BILL-078",
    supplier: "Juniper Design Partners (fictional)",
    billDate: "2026-11-15",
    dueDate: "2026-11-18",
    amount: 800,
    payments: [{ date: "2026-11-18", amount: 800 }],
  },
  {
    bill: "BILL-073",
    supplier: "Inkline Office Supply (fictional)",
    billDate: "2026-11-10",
    dueDate: "2026-12-10",
    amount: 320,
    payments: [],
  },
  {
    bill: "BILL-082",
    supplier: "Mosaic Cloud (fictional)",
    billDate: "2026-11-28",
    dueDate: "2026-12-15",
    amount: 60,
    payments: [],
  },
].map((bill) => {
  const paid = bill.payments.reduce((total, payment) => total + payment.amount, 0);
  const outstanding = bill.amount - paid;
  const overdue = outstanding > 0 && bill.dueDate < REPORT_CUTOFF;
  return {
    ...bill,
    paid,
    outstanding,
    overdue,
    status: outstanding === 0 ? "Paid" : overdue ? "Overdue" : "Scheduled",
  };
});

export const CASH_FLOW = (() => {
  const operatingInflows = CASH_ACTIVITY.filter(
    (item) => item.classification === "operating" && item.amount > 0,
  ).reduce((sum, item) => sum + item.amount, 0);
  const operatingOutflows = CASH_ACTIVITY.filter(
    (item) => item.classification === "operating" && item.amount < 0,
  ).reduce((sum, item) => sum + Math.abs(item.amount), 0);
  const operatingNet = operatingInflows - operatingOutflows;
  const investingNet = CASH_ACTIVITY.filter((item) => item.classification === "investing").reduce(
    (sum, item) => sum + item.amount,
    0,
  );
  const netChange = operatingNet + investingNet;
  const closingCash = OPENING_CASH + netChange;
  const bankStatementBalance =
    OPENING_CASH +
    CASH_ACTIVITY.filter((item) => !item.inTransit).reduce((sum, item) => sum + item.amount, 0);
  const depositsInTransit = CASH_ACTIVITY.filter((item) => item.inTransit).reduce(
    (sum, item) => sum + item.amount,
    0,
  );

  return {
    operatingInflows,
    operatingOutflows,
    operatingNet,
    investingNet,
    netChange,
    openingCash: OPENING_CASH,
    closingCash,
    bankStatementBalance,
    depositsInTransit,
    adjustedBankBalance: bankStatementBalance + depositsInTransit,
    ledgerCash: FINANCIALS.cash,
    reconciliationDifference: bankStatementBalance + depositsInTransit - FINANCIALS.cash,
  };
})();

export const REPORT_ROWS: Array<[string, string, number]> = [
  ["Profit and loss", "Service revenue", FINANCIALS.revenue],
  ["Profit and loss", "Cost of sales", -FINANCIALS.costOfSales],
  ["Profit and loss", "Gross profit", FINANCIALS.grossProfit],
  ...OPERATING_EXPENSE_ACCOUNTS.map(
    (account) => ["Profit and loss", account, -debitBalance(account)] as [string, string, number],
  ),
  ["Profit and loss", "Net profit", FINANCIALS.netProfit],
  ["Balance sheet", "Cash", FINANCIALS.cash],
  ["Balance sheet", "Accounts receivable", FINANCIALS.accountsReceivable],
  ["Balance sheet", "Equipment", FINANCIALS.equipment],
  ["Balance sheet", "Total assets", FINANCIALS.totalAssets],
  ["Balance sheet", "Accounts payable", FINANCIALS.accountsPayable],
  ["Balance sheet", "Owner capital and current profit", FINANCIALS.closingEquity],
  ["Balance sheet", "Total liabilities and equity", FINANCIALS.totalLiabilitiesAndEquity],
  ["Cash flow", "Operating activities", CASH_FLOW.operatingNet],
  ["Cash flow", "Investing activities", CASH_FLOW.investingNet],
  ["Cash flow", "Net cash change", CASH_FLOW.netChange],
  ["Cash flow", "Opening cash", CASH_FLOW.openingCash],
  ["Cash flow", "Closing cash", CASH_FLOW.closingCash],
];

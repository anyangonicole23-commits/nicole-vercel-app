import { describe, expect, it } from "vitest";
import {
  CASH_ACTIVITY,
  CASH_FLOW,
  FINANCIALS,
  JOURNAL,
  OPENING_CASH,
  PROFIT_AND_LOSS_ACTIVITY,
  PAYABLES,
  RECEIVABLES,
} from "@/lib/bookkeeping-practical";

describe("fictional November bookkeeping workbook", () => {
  it("balances every journal reference and the full trial balance", () => {
    const entries = new Map<string, { debit: number; credit: number }>();
    for (const line of JOURNAL) {
      const totals = entries.get(line.entryId) ?? { debit: 0, credit: 0 };
      totals.debit += line.debit;
      totals.credit += line.credit;
      entries.set(line.entryId, totals);
    }

    for (const totals of entries.values()) expect(totals.debit).toBe(totals.credit);
    expect(FINANCIALS.totalDebits).toBe(FINANCIALS.totalCredits);
  });

  it("calculates the income statement from the journal activity", () => {
    expect(FINANCIALS.revenue).toBe(6_550);
    expect(FINANCIALS.costOfSales).toBe(800);
    expect(FINANCIALS.grossProfit).toBe(5_750);
    expect(FINANCIALS.operatingExpenses).toBe(1_412);
    expect(FINANCIALS.netProfit).toBe(4_338);
    expect(PROFIT_AND_LOSS_ACTIVITY.at(-1)?.runningBalance).toBe(FINANCIALS.netProfit);
  });

  it("keeps customer and supplier schedules aligned with the ledgers", () => {
    expect(RECEIVABLES.reduce((sum, invoice) => sum + invoice.outstanding, 0)).toBe(
      FINANCIALS.accountsReceivable,
    );
    expect(PAYABLES.reduce((sum, bill) => sum + bill.outstanding, 0)).toBe(
      FINANCIALS.accountsPayable,
    );
    expect(
      RECEIVABLES.filter((invoice) => invoice.overdue).map((invoice) => invoice.invoice),
    ).toEqual(["INV-226"]);
  });

  it("balances the statement of financial position", () => {
    expect(FINANCIALS.totalAssets).toBe(12_218);
    expect(FINANCIALS.totalLiabilitiesAndEquity).toBe(12_218);
    expect(FINANCIALS.balanceSheetDifference).toBe(0);
  });

  it("reconciles the statement, deposit in transit, cash flow and ledger", () => {
    const cashFromJournal =
      OPENING_CASH + CASH_ACTIVITY.reduce((sum, activity) => sum + activity.amount, 0);
    expect(cashFromJournal).toBe(FINANCIALS.cash);
    expect(CASH_FLOW.operatingNet).toBe(1_518);
    expect(CASH_FLOW.investingNet).toBe(-1_200);
    expect(CASH_FLOW.closingCash).toBe(FINANCIALS.cash);
    expect(CASH_FLOW.bankStatementBalance).toBe(6_368);
    expect(CASH_FLOW.depositsInTransit).toBe(450);
    expect(CASH_FLOW.adjustedBankBalance).toBe(FINANCIALS.cash);
    expect(CASH_FLOW.reconciliationDifference).toBe(0);
  });
});

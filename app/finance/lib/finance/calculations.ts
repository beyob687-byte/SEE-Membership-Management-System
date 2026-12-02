
import type {
  FinanceTransaction,
  FinanceSummary,
  MonthlyRevenue,
  CategoryRevenue,
  FinanceCategorySummary,
  FinanceMembershipCategoryGroup,
  FinancePaymentMethodSummary,
  CollectionTrendPoint,
} from "../../types/finance/finance";

export function calculateMembershipExpiryDate(
  paymentDate: string
): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(paymentDate);

  if (!match) {
    throw new Error(`Invalid payment date: ${paymentDate}`);
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  if (
    parsedDate.getUTCFullYear() !== year ||
    parsedDate.getUTCMonth() !== month - 1 ||
    parsedDate.getUTCDate() !== day
  ) {
    throw new Error(`Invalid payment date: ${paymentDate}`);
  }

  const expiryYear = year + 1;
  const lastDayOfExpiryMonth = new Date(
    Date.UTC(expiryYear, month, 0)
  ).getUTCDate();
  const expiryDay = Math.min(day, lastDayOfExpiryMonth);

  return [
    String(expiryYear).padStart(4, "0"),
    String(month).padStart(2, "0"),
    String(expiryDay).padStart(2, "0"),
  ].join("-");
}

// 1. Calculate total revenue
export function calculateTotalRevenue(
  transactions: FinanceTransaction[]
): number {
  return transactions.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );
}

export function calculateAverageTransaction(
  transactions: FinanceTransaction[]
): number {
  if (transactions.length === 0) {
    return 0;
  }

  return calculateTotalRevenue(transactions) / transactions.length;
}

// 2. Calculate transaction count
export function calculateTransactionCount(
  transactions: FinanceTransaction[]
): number {
  return transactions.length;
}

// 3. Calculate Finance summary
export function calculateFinanceSummary(
  transactions: FinanceTransaction[]
): FinanceSummary {
  return {
    totalRevenueReceived: calculateTotalRevenue(transactions),
    totalTransactions: calculateTransactionCount(transactions),
  };
}

// 4. Calculate monthly revenue
export function calculateMonthlyRevenue(
  transactions: FinanceTransaction[]
): MonthlyRevenue[] {
  const monthlyMap = new Map<string, number>();

  transactions.forEach((transaction) => {
    const month = transaction.paymentDate.slice(0, 7);

    monthlyMap.set(
      month,
      (monthlyMap.get(month) ?? 0) + transaction.amount
    );
  });

  return Array.from(monthlyMap.entries())
    .map(([month, revenue]) => ({ month, revenue }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

export function calculateCollectionTrend(
  monthlyRevenue: MonthlyRevenue[]
): CollectionTrendPoint[] {
  let cumulativeCollected = 0;

  return [...monthlyRevenue]
    .sort((a, b) => a.month.localeCompare(b.month))
    .map(({ month, revenue }) => {
      cumulativeCollected += revenue;

      return {
        month,
        monthlyCollected: revenue,
        cumulativeCollected,
      };
    });
}

export function calculateFinanceCategorySummary(
  transactions: FinanceTransaction[],
  categoryGroups: FinanceMembershipCategoryGroup[],
  selectedCategory: string = "All"
): FinanceCategorySummary[] {
  const groups =
    selectedCategory === "All"
      ? categoryGroups
      : categoryGroups.filter((group) => group.name === selectedCategory);

  return groups.map((group) => {
    const categoryTransactions = transactions.filter(
      (transaction) => transaction.mainCategory === group.name
    );
    const totalCollected = calculateTotalRevenue(categoryTransactions);
    const transactionCount = categoryTransactions.length;

    return {
      categoryId: group.id,
      categoryName: group.name,
      transactionCount,
      totalCollected,
      averageTransaction:
        transactionCount === 0 ? 0 : totalCollected / transactionCount,
    };
  });
}

export function calculatePaymentMethodSummary(
  transactions: FinanceTransaction[]
): FinancePaymentMethodSummary[] {
  const totals = new Map<string, { transactionCount: number; totalCollected: number }>();

  transactions.forEach((transaction) => {
    const current = totals.get(transaction.paymentMethod) ?? {
      transactionCount: 0,
      totalCollected: 0,
    };

    totals.set(transaction.paymentMethod, {
      transactionCount: current.transactionCount + 1,
      totalCollected: current.totalCollected + transaction.amount,
    });
  });

  const totalCollected = calculateTotalRevenue(transactions);

  return Array.from(totals.entries())
    .map(([paymentMethod, summary]) => ({
      paymentMethod,
      transactionCount: summary.transactionCount,
      totalCollected: summary.totalCollected,
      percentage:
        totalCollected === 0
          ? 0
          : (summary.totalCollected / totalCollected) * 100,
    }))
    .sort((a, b) => b.totalCollected - a.totalCollected);
}

// 5. Calculate revenue by category
export function calculateCategoryRevenue(
  transactions: FinanceTransaction[]
): CategoryRevenue[] {
  const categoryMap = new Map<string, CategoryRevenue>();

  transactions.forEach((transaction) => {
    const key = transaction.category || "Unknown";

    const current = categoryMap.get(key);

    categoryMap.set(key, {
      categoryId: key,
      categoryName: key,
      revenue: (current?.revenue ?? 0) + transaction.amount,
      transactionCount: (current?.transactionCount ?? 0) + 1,
    });
  });

  return Array.from(categoryMap.values());
}

// 6. Calculate revenue for a date range
export function calculateRevenueByDateRange(
  transactions: FinanceTransaction[],
  startDate: string,
  endDate: string
): number {
  const filtered = transactions.filter((transaction) => {
    if (startDate && transaction.paymentDate < startDate) {
      return false;
    }

    if (endDate && transaction.paymentDate > endDate) {
      return false;
    }

    return true;
  });

  return calculateTotalRevenue(filtered);
}

// 7. Calculate revenue for a category
export function calculateRevenueByCategory(
  transactions: FinanceTransaction[],
  categoryName: string
): number {
  const filtered = transactions.filter(
    (transaction) => transaction.category === categoryName
  );

  return calculateTotalRevenue(filtered);
}

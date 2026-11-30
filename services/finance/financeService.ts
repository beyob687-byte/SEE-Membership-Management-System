
import demoData from "../../app/data/finance-demo.json";
import { membershipOptions } from "../../SEE Registration form/main folders/membershipOptions";
import { calculateMembershipExpiryDate } from "@/lib/finance/calculations";

import type {
  FinanceDemoData,
  FinanceTransaction,
  FinanceSummary,
  FinanceOverviewSummary,
  FinancePayment,
  MonthlyRevenue,
  CategoryRevenue,
  FinanceReport,
  MembershipCategory,
  FinanceMembershipCategoryGroup,
  FinanceExpense,
} from "../../types/finance/finance";

const financeData = demoData as unknown as FinanceDemoData;

function isReceivedPayment(
  payment: FinancePayment
): payment is FinancePayment & { receivedAt: string } {
  return (
    payment.paymentStatus === "RECEIVED" &&
    payment.receivedAt !== null
  );
}

// 1. Get all finance data
export function getFinanceData(): FinanceDemoData {
  return financeData;
}

// 2. Get membership categories
export function getMembershipCategories(): MembershipCategory[] {
  return financeData.membershipCategories;
}

export function getMembershipCategoryGroups(): FinanceMembershipCategoryGroup[] {
  return membershipOptions.map((group) => ({
    id: group.id,
    name: group.title,
    subcategories: financeData.membershipCategories.filter((category) =>
      group.subcategories.some(
        (subcategory) => subcategory.title === category.name
      )
    ),
  }));
}

function getMainCategoryName(subcategoryName: string): string {
  const group = membershipOptions.find((categoryGroup) =>
    categoryGroup.subcategories.some(
      (subcategory) => subcategory.title === subcategoryName
    )
  );

  if (!group) {
    throw new Error(
      `Membership subcategory is not assigned to a main category: ${subcategoryName}`
    );
  }

  return group.title;
}

// 3. Get received transactions
export function getTransactions(): FinanceTransaction[] {
  const {
    payments,
    applications,
    users,
    members,
    membershipCategories,
  } = financeData;

  const receivedPayments = payments.filter(isReceivedPayment);

  const transactions: FinanceTransaction[] = receivedPayments.map(
    (payment) => {
      const application = applications.find(
        (item) => item.id === payment.applicationId
      );

      const user = users.find(
        (item) => item.id === payment.userId
      );

      const member = members.find(
        (item) => item.id === payment.memberId
      );

      const category = membershipCategories.find(
        (item) => item.id === application?.categoryId
      );
      const categoryName = category?.name ?? "Unknown category";
      const paymentDate = payment.receivedAt.slice(0, 10);

      return {
        id: payment.id,
        reference: payment.transactionReference,
        memberName:
          member?.memberName ??
          application?.applicantName ??
          user?.fullName ??
          "Unknown member",
        memberId: payment.memberId,
        organizationName: application?.organizationName ?? null,
        mainCategory: getMainCategoryName(categoryName),
        category: categoryName,
        amount: payment.amount,
        currency: payment.currency,
        paymentMethod: payment.paymentMethod,
        paymentDate,
        membershipStartDate: paymentDate,
        membershipExpiryDate: calculateMembershipExpiryDate(paymentDate),
      };
    }
  );

  return transactions.sort(
    (a, b) =>
      new Date(b.paymentDate).getTime() -
      new Date(a.paymentDate).getTime()
  );
}

// 4. Finance summary
export function getFinanceSummary(): FinanceSummary {
  const transactions = getTransactions();

  return {
    totalRevenueReceived: transactions.reduce(
      (total, transaction) => total + transaction.amount,
      0
    ),
    totalTransactions: transactions.length,
  };
}

export function getFinanceOverviewSummary(
  currentDate: Date = new Date()
): FinanceOverviewSummary {
  const receivedPayments = financeData.payments.filter(isReceivedPayment);

  const totalCollected = receivedPayments.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  const expectedRevenue = financeData.applications.reduce(
    (total, application) => {
      const category = financeData.membershipCategories.find(
        (item) => item.id === application.categoryId
      );

      if (!category) {
        throw new Error(
          `Membership category not found for application ${application.id}`
        );
      }

      return total + category.fee;
    },
    0
  );

  const currentMonth = `${currentDate.getFullYear()}-${String(
    currentDate.getMonth() + 1
  ).padStart(2, "0")}`;

  const collectedThisMonth = receivedPayments
    .filter((payment) => payment.receivedAt.slice(0, 7) === currentMonth)
    .reduce((total, payment) => total + payment.amount, 0);

  return {
    totalCollected,
    expectedRevenue,
    outstandingBalance: expectedRevenue - totalCollected,
    collectedThisMonth,
  };
}

// 5. Monthly revenue
export function getMonthlyRevenue(): MonthlyRevenue[] {
  const monthlyTotals = new Map<string, number>();

  getTransactions().forEach((transaction) => {
    const month = transaction.paymentDate.slice(0, 7);

    monthlyTotals.set(
      month,
      (monthlyTotals.get(month) ?? 0) + transaction.amount
    );
  });

  return Array.from(monthlyTotals.entries())
    .map(([month, revenue]) => ({
      month,
      revenue,
    }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

// 6. Revenue by membership category
export function getCategoryRevenue(): CategoryRevenue[] {
  const categoryTotals = new Map<string, CategoryRevenue>();

  getTransactions().forEach((transaction) => {
    const membership = financeData.membershipCategories.find(
      (item) => item.name === transaction.category
    );

    const categoryId = membership?.id ?? "UNKNOWN";
    const existing = categoryTotals.get(categoryId);

    categoryTotals.set(categoryId, {
      categoryId,
      categoryName: transaction.category,
      revenue: (existing?.revenue ?? 0) + transaction.amount,
      transactionCount: (existing?.transactionCount ?? 0) + 1,
    });
  });

  return Array.from(categoryTotals.values());
}

// 7. Complete Finance report
export function getFinanceReport(): FinanceReport {
  const summary = getFinanceSummary();

  return {
    totalRevenue: summary.totalRevenueReceived,
    totalTransactions: summary.totalTransactions,
    monthlyRevenue: getMonthlyRevenue(),
    categoryRevenue: getCategoryRevenue(),
  };
}

// 8. Expenses
export function getExpenses(): FinanceExpense[] {
  return financeData.expenses;
}

// 9. Search transactions
export function searchTransactions(
  searchTerm: string
): FinanceTransaction[] {
  const term = searchTerm.trim().toLowerCase();

  if (!term) {
    return getTransactions();
  }

  return getTransactions().filter((transaction) =>
    [
      transaction.reference,
      transaction.memberName,
      transaction.memberId,
      transaction.organizationName ?? "",
      transaction.category,
      transaction.paymentMethod,
    ].some((value) => value.toLowerCase().includes(term))
  );
}

// 10. Filter transactions by category
export function filterTransactionsByCategory(
  categoryName: string
): FinanceTransaction[] {
  if (!categoryName || categoryName === "All") {
    return getTransactions();
  }

  return getTransactions().filter(
    (transaction) => transaction.category === categoryName
  );
}

// 11. Filter transactions by date
export function filterTransactionsByDate(
  startDate: string,
  endDate: string
): FinanceTransaction[] {
  return getTransactions().filter((transaction) => {
    const date = transaction.paymentDate;

    if (startDate && date < startDate) return false;
    if (endDate && date > endDate) return false;

    return true;
  });
}

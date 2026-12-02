
export type Currency = "ETB" | "USD";

export interface FinanceMeta {
  demoOnly: boolean;
  currency: Currency;
  description?: string;
}

export interface MembershipCategory {
  id: string;
  name: string;
  fee: number;
  currency?: Currency;
  description?: string;
}

export interface FinanceMembershipCategoryGroup {
  id: string;
  name: string;
  subcategories: MembershipCategory[];
}

export interface FinanceUser {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
}

export interface FinanceApplication {
  id: string;
  userId?: string;
  applicantName: string;
  organizationName?: string | null;
  categoryId: string;
}

export interface FinanceMember {
  id: string;
  userId?: string;
  applicationId?: string;
  memberName: string;
}

export type PaymentSourceStatus = "RECEIVED" | "UNPAID";

export type PaymentMethod =
  | "Bank Transfer"
  | "Mobile Money"
  | "Cash"
  | string;

export interface FinancePayment {
  id: string;
  applicationId: string;
  userId: string;
  memberId: string;
  transactionReference: string;
  paymentStatus: PaymentSourceStatus;
  receivedAt: string | null;
  paymentDate: string | null;
  amount: number;
  currency: Currency;
  paymentMethod: PaymentMethod;
}

export interface FinanceExpense {
  id: string;
  description: string;
  category: string;
  amount: number;
  expenseDate: string;
  currency?: Currency;
}

export interface FinanceSettings {
  [key: string]: unknown;
}

export interface FinanceDemoData {
  meta: FinanceMeta;
  membershipCategories: MembershipCategory[];
  users: FinanceUser[];
  applications: FinanceApplication[];
  members: FinanceMember[];
  payments: FinancePayment[];
  expenses: FinanceExpense[];
  financeSettings?: FinanceSettings;
}

export interface FinanceTransaction {
  id: string;
  reference: string;
  memberName: string;
  memberId: string;
  organizationName: string | null;
  mainCategory: string;
  category: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  paymentDate: string;
  membershipStartDate: string;
  membershipExpiryDate: string;
}

export interface FinanceSummary {
  totalRevenueReceived: number;
  totalTransactions: number;
}

export interface FinanceOverviewSummary {
  totalCollected: number;
  expectedRevenue: number;
  outstandingBalance: number;
  collectedThisMonth: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
}

export interface CategoryRevenue {
  categoryId: string;
  categoryName: string;
  revenue: number;
  transactionCount: number;
}

export interface FinanceCategorySummary {
  categoryId: string;
  categoryName: string;
  transactionCount: number;
  totalCollected: number;
  averageTransaction: number;
}

export interface FinancePaymentMethodSummary {
  paymentMethod: string;
  transactionCount: number;
  totalCollected: number;
  percentage: number;
}

export interface CollectionTrendPoint {
  month: string;
  monthlyCollected: number;
  cumulativeCollected: number;
}

export interface FinanceReport {
  totalRevenue: number;
  totalTransactions: number;
  monthlyRevenue: MonthlyRevenue[];
  categoryRevenue: CategoryRevenue[];
}

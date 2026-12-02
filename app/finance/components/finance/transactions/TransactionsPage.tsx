"use client";

import { useMemo, useState } from "react";

import TransactionFilters from "./TransactionFilters";
import TransactionTable from "./TransactionTable";
import TransactionDetails from "./TransactionDetails";
import { formatCurrency } from "../../../lib/finance/formatters";

import type {
  FinanceMembershipCategoryGroup,
  FinanceTransaction,
} from "../../../types/finance/finance";

interface TransactionsPageProps {
  transactions: FinanceTransaction[];
  categoryGroups: FinanceMembershipCategoryGroup[];
}

const pageSizeOptions = [10, 25, 50];

export default function TransactionsPage({
  transactions,
  categoryGroups,
}: TransactionsPageProps) {
  const [search, setSearch] = useState("");
  const [mainCategory, setMainCategory] = useState("All");
  const [subcategory, setSubcategory] = useState("All");
  const [paymentMethod, setPaymentMethod] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTransaction, setSelectedTransaction] =
    useState<FinanceTransaction | null>(null);

  const paymentMethods = useMemo(
    () =>
      Array.from(
        new Set(transactions.map((transaction) => transaction.paymentMethod))
      ).sort(),
    [transactions]
  );

  const filteredTransactions = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const matchesSearch =
        !searchValue ||
        [
          transaction.reference,
          transaction.memberName,
          transaction.memberId,
          transaction.organizationName ?? "",
          transaction.mainCategory,
          transaction.category,
          transaction.paymentMethod,
        ].some((value) => value.toLowerCase().includes(searchValue));

      const matchesMainCategory =
        mainCategory === "All" ||
        transaction.mainCategory === mainCategory;

      const matchesSubcategory =
        subcategory === "All" || transaction.category === subcategory;

      const matchesPaymentMethod =
        paymentMethod === "All" ||
        transaction.paymentMethod === paymentMethod;

      const matchesStartDate =
        !startDate || transaction.paymentDate >= startDate;

      const matchesEndDate =
        !endDate || transaction.paymentDate <= endDate;

      return (
        matchesSearch &&
        matchesMainCategory &&
        matchesSubcategory &&
        matchesPaymentMethod &&
        matchesStartDate &&
        matchesEndDate
      );
    });
  }, [
    transactions,
    search,
    mainCategory,
    subcategory,
    paymentMethod,
    startDate,
    endDate,
  ]);

  function handleSearchChange(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleMainCategoryChange(value: string) {
    setMainCategory(value);
    setSubcategory("All");
    setCurrentPage(1);
  }

  function handleSubcategoryChange(value: string) {
    setSubcategory(value);
    setCurrentPage(1);
  }

  function handlePaymentMethodChange(value: string) {
    setPaymentMethod(value);
    setCurrentPage(1);
  }

  function handleStartDateChange(value: string) {
    setStartDate(value);
    if (endDate && value && endDate < value) {
      setEndDate("");
    }
    setCurrentPage(1);
  }

  function handleEndDateChange(value: string) {
    setEndDate(value);
    setCurrentPage(1);
  }

  function handlePageSizeChange(value: number) {
    setPageSize(value);
    setCurrentPage(1);
  }

  const totalAmountReceived = useMemo(
    () =>
      transactions.reduce(
        (total, transaction) => total + transaction.amount,
        0
      ),
    [transactions]
  );
  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / pageSize)
  );
  const visiblePage = Math.min(currentPage, totalPages);
  const pageStart = (visiblePage - 1) * pageSize;
  const pageTransactions = filteredTransactions.slice(
    pageStart,
    pageStart + pageSize
  );
  const firstVisibleTransaction =
    filteredTransactions.length === 0 ? 0 : pageStart + 1;
  const lastVisibleTransaction = Math.min(
    pageStart + pageSize,
    filteredTransactions.length
  );

  function exportCSV() {
    const headers = [
      "Transaction Reference",
      "Member Name",
      "Member ID",
      "Organization",
      "Main Membership Category",
      "Membership Subcategory",
      "Amount",
      "Payment Method",
      "Payment Date",
      "Membership Start Date",
      "Membership Expiry Date",
      "Currency",
    ];

    const rows = filteredTransactions.map((transaction) => [
      transaction.reference,
      transaction.memberName,
      transaction.memberId,
      transaction.organizationName ?? "",
      transaction.mainCategory,
      transaction.category,
      transaction.amount,
      transaction.paymentMethod,
      transaction.paymentDate,
      transaction.membershipStartDate,
      transaction.membershipExpiryDate,
      transaction.currency,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "finance-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="finance-page-stack">
      <div className="finance-page-actions">
        <div className="finance-page-heading">
          <h1 className="finance-page-title">Transactions</h1>
          <p className="finance-page-description">
            View and search received financial transactions.
          </p>
        </div>

        <button
          type="button"
          onClick={exportCSV}
          className="finance-button finance-button-primary"
        >
          Export CSV
        </button>
      </div>

      <div className="finance-transaction-summary">
        <div className="finance-transaction-summary-card">
          <p>Total Transactions</p>
          <strong>{transactions.length}</strong>
          <span>
            {filteredTransactions.length} matching current filters
          </span>
        </div>
        <div className="finance-transaction-summary-card">
          <p>Total Amount Received</p>
          <strong>{formatCurrency(totalAmountReceived)}</strong>
          <span>Across all received transactions</span>
        </div>
      </div>

      <TransactionFilters
        search={search}
        mainCategory={mainCategory}
        subcategory={subcategory}
        paymentMethod={paymentMethod}
        startDate={startDate}
        endDate={endDate}
        categoryGroups={categoryGroups}
        paymentMethods={paymentMethods}
        onSearchChange={handleSearchChange}
        onMainCategoryChange={handleMainCategoryChange}
        onSubcategoryChange={handleSubcategoryChange}
        onPaymentMethodChange={handlePaymentMethodChange}
        onStartDateChange={handleStartDateChange}
        onEndDateChange={handleEndDateChange}
      />

      <div className="finance-results-count">
        Showing {filteredTransactions.length} of {transactions.length}{" "}
        transactions
      </div>

      <TransactionTable
        transactions={pageTransactions}
        onSelectTransaction={setSelectedTransaction}
      />

      <div className="finance-pagination">
        <label className="finance-pagination-page-size">
          Rows per page
          <select
            value={pageSize}
            onChange={(event) =>
              handlePageSizeChange(Number(event.target.value))
            }
            aria-label="Transactions per page"
            className="finance-filter-select"
          >
            {pageSizeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <span className="finance-pagination-status">
          Showing {firstVisibleTransaction}-{lastVisibleTransaction} of{" "}
          {filteredTransactions.length} · Page {visiblePage} of {totalPages}
        </span>

        <div className="finance-pagination-controls">
          <button
            type="button"
            className="finance-button"
            disabled={visiblePage <= 1}
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
          >
            Previous
          </button>
          <button
            type="button"
            className="finance-button"
            disabled={visiblePage >= totalPages}
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
          >
            Next
          </button>
        </div>
      </div>

      <TransactionDetails
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
      />
    </div>
  );
}

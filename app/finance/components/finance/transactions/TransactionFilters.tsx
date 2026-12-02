"use client";

import { Search, Filter, CalendarDays } from "lucide-react";

import type { FinanceMembershipCategoryGroup } from "../../../types/finance/finance";

interface TransactionFiltersProps {
  search: string;
  mainCategory: string;
  subcategory: string;
  paymentMethod: string;
  startDate: string;
  endDate: string;
  categoryGroups: FinanceMembershipCategoryGroup[];
  paymentMethods: string[];
  onSearchChange: (value: string) => void;
  onMainCategoryChange: (value: string) => void;
  onSubcategoryChange: (value: string) => void;
  onPaymentMethodChange: (value: string) => void;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
}

export default function TransactionFilters({
  search,
  mainCategory,
  subcategory,
  paymentMethod,
  startDate,
  endDate,
  categoryGroups,
  paymentMethods,
  onSearchChange,
  onMainCategoryChange,
  onSubcategoryChange,
  onPaymentMethodChange,
  onStartDateChange,
  onEndDateChange,
}: TransactionFiltersProps) {
  const availableSubcategories = categoryGroups
    .filter((group) => mainCategory === "All" || group.name === mainCategory)
    .flatMap((group) => group.subcategories);

  return (
    <div className="finance-filters">
      <div className="finance-filter-row">
        <div className="finance-filter-search">
          <Search
            size={18}
            aria-hidden="true"
            className="finance-search-icon"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search member, ID, organization or reference..."
            aria-label="Search member, ID, organization or reference"
            className="finance-filter-input finance-search-input"
          />
        </div>

        <div className="finance-filter-search">
          <Filter
            size={16}
            aria-hidden="true"
            className="finance-search-icon"
          />

          <select
            value={mainCategory}
            onChange={(event) => onMainCategoryChange(event.target.value)}
            aria-label="Filter by main membership category"
            className="finance-filter-select finance-search-input"
          >
            <option value="All">All Main Categories</option>
            {categoryGroups.map((group) => (
              <option key={group.id} value={group.name}>
                {group.name}
              </option>
            ))}
          </select>
        </div>

        <div className="finance-filter-search">
          <Filter
            size={16}
            aria-hidden="true"
            className="finance-search-icon"
          />

          <select
            value={subcategory}
            onChange={(event) => onSubcategoryChange(event.target.value)}
            aria-label="Filter by membership subcategory"
            className="finance-filter-select finance-search-input"
          >
            <option value="All">All Subcategories</option>
            {availableSubcategories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <select
          value={paymentMethod}
          onChange={(event) => onPaymentMethodChange(event.target.value)}
          aria-label="Filter by payment method"
          className="finance-filter-select"
        >
          <option value="All">All Payment Methods</option>
          {paymentMethods.map((method) => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>
      </div>

      <div className="finance-date-filters">
        <div className="finance-filter-field">
          <label htmlFor="finance-start-date">
            <CalendarDays size={15} aria-hidden="true" />
            Payment Date From
          </label>

          <input
            id="finance-start-date"
            type="date"
            value={startDate}
            onChange={(event) => onStartDateChange(event.target.value)}
            className="finance-filter-input"
          />
        </div>

        <div className="finance-filter-field">
          <label htmlFor="finance-end-date">
            <CalendarDays size={15} aria-hidden="true" />
            Payment Date To
          </label>

          <input
            id="finance-end-date"
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(event) => onEndDateChange(event.target.value)}
            className="finance-filter-input"
          />
        </div>
      </div>
    </div>
  );
}


import {
  Wallet,
  Receipt,
  TrendingUp,
  Clock3,
} from "lucide-react";
import { formatCurrency } from "../../../lib/finance/formatters";

interface FinancialSummaryCardsProps {
  totalCollected: number;
  expectedRevenue: number;
  outstandingBalance: number;
  collectedThisMonth: number;
}

export default function FinancialSummaryCards({
  totalCollected,
  expectedRevenue,
  outstandingBalance,
  collectedThisMonth,
}: FinancialSummaryCardsProps) {
  const cards = [
    {
      title: "Total Collected",
      value: formatCurrency(totalCollected),
      description: "Payments actually received",
      icon: Wallet,
    },
    {
      title: "Expected Revenue",
      value: formatCurrency(expectedRevenue),
      description: "Membership fees across applications",
      icon: Receipt,
    },
    {
      title: "Outstanding Balance",
      value: formatCurrency(outstandingBalance),
      description: "Expected revenue less collected",
      icon: Clock3,
    },
    {
      title: "Collected This Month",
      value: formatCurrency(collectedThisMonth),
      description: "Received during this calendar month",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="finance-summary-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="finance-summary-card"
          >
            <div className="finance-summary-card-header">
              <p className="finance-summary-label">
                {card.title}
              </p>

              <div className="finance-summary-icon">
                <Icon size={20} aria-hidden="true" />
              </div>
            </div>

            <h3 className="finance-summary-value">
              {card.value}
            </h3>

            <p className="finance-summary-description">
              {card.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

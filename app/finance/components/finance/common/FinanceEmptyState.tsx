
import { FileSearch } from "lucide-react";

interface FinanceEmptyStateProps {
  title?: string;
  description?: string;
}

export default function FinanceEmptyState({
  title = "No records found",
  description = "There is no financial data to display yet.",
}: FinanceEmptyStateProps) {
  return (
    <div className="finance-empty-state">
      <div className="finance-empty-state-icon">
        <FileSearch size={26} aria-hidden="true" />
      </div>

      <h3>
        {title}
      </h3>

      <p>
        {description}
      </p>
    </div>
  );
}

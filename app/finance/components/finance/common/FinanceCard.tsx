
import type { ReactNode } from "react";

interface FinanceCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function FinanceCard({
  title,
  children,
  className = "",
}: FinanceCardProps) {
  return (
    <section className={`finance-card ${className}`}>
      {title && (
        <div className="finance-card-header">
          <h2 className="finance-card-title">{title}</h2>
        </div>
      )}

      <div className="finance-card-content">
        {children}
      </div>
    </section>
  );
}

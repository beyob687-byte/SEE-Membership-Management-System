
interface FinanceHeaderProps {
  title?: string;
  description?: string;
}

export default function FinanceHeader({
  title = "Finance Management",
  description = "Financial overview and reporting"
}: FinanceHeaderProps) {
  return (
    <header className="finance-header">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className="finance-header-right">
        <span className="finance-currency">ETB</span>
      </div>
    </header>
  );
}

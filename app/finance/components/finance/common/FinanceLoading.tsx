
interface FinanceLoadingProps {
  message?: string;
}

export default function FinanceLoading({
  message = "Loading financial data...",
}: FinanceLoadingProps) {
  return (
    <div className="finance-loading">
      <div className="finance-loading-spinner" aria-hidden="true" />

      <p>{message}</p>
    </div>
  );
}

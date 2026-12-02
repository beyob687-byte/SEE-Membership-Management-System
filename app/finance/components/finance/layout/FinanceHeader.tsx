
import { LogOut } from "lucide-react";
import { signOut } from "@/app/profile/actions";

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
        <form action={signOut}>
          <button type="submit" className="finance-button finance-signout">
            <LogOut size={16} aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </form>
      </div>
    </header>
  );
}

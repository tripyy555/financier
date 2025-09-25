import { budgets, transactions } from '@/lib/data';
import BudgetList from '@/components/budgets/budget-list';

export default function BudgetsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Budgets</h1>
        <p className="text-muted-foreground">Set spending limits and stay on track.</p>
      </div>
      <BudgetList initialBudgets={budgets} transactions={transactions} />
    </div>
  );
}

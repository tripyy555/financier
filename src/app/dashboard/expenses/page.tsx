import { transactions, expenseCategories } from '@/lib/data';
import ExpenseTracker from '@/components/expenses/expense-tracker';

export default function ExpensesPage() {
  const expenseData = transactions.filter(t => t.type === 'expense');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Expenses</h1>
        <p className="text-muted-foreground">Track and manage your spending with AI-powered categorization.</p>
      </div>
      <ExpenseTracker initialExpenses={expenseData} categories={expenseCategories} />
    </div>
  );
}

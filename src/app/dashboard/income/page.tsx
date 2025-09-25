import { transactions, incomeCategories } from '@/lib/data';
import IncomeTracker from '@/components/income/income-tracker';

export default function IncomePage() {
  const incomeData = transactions.filter(t => t.type === 'income');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Income</h1>
        <p className="text-muted-foreground">Log and manage your income sources.</p>
      </div>
      <IncomeTracker initialIncome={incomeData} categories={incomeCategories} />
    </div>
  );
}

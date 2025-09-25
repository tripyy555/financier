import { transactions, goals } from '@/lib/data';
import OverviewCards from '@/components/dashboard/overview-cards';
import SpendingChart from '@/components/dashboard/spending-chart';
import RecentTransactions from '@/components/dashboard/recent-transactions';
import AIAdvisorCard from '@/components/dashboard/ai-advisor-card';
import GoalProgress from '@/components/dashboard/goal-progress';

export default function DashboardPage() {
  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);
  
  const allGoals = goals;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
        <p className="text-muted-foreground">Here's a snapshot of your financial health.</p>
      </div>
      
      <OverviewCards income={income} expenses={expenses} />
      
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <SpendingChart transactions={transactions} />
        </div>
        <div className="lg:col-span-2">
           <RecentTransactions transactions={recentTransactions} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <AIAdvisorCard />
        <GoalProgress goals={allGoals} />
      </div>

    </div>
  );
}

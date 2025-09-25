'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Budget, Transaction } from '@/lib/data';

type BudgetListProps = {
  initialBudgets: Budget[];
  transactions: Transaction[];
};

export default function BudgetList({ initialBudgets, transactions }: BudgetListProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getSpentAmount = (category: string) => {
    return transactions
      .filter((t) => t.type === 'expense' && t.category === category)
      .reduce((acc, t) => acc + t.amount, 0);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Category Budgets</CardTitle>
        <CardDescription>Your monthly spending limits.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        {initialBudgets.map((budget) => {
          const spent = getSpentAmount(budget.category);
          const progress = (spent / budget.amount) * 100;
          const remaining = budget.amount - spent;
          const isOverBudget = remaining < 0;

          return (
            <div key={budget.category} className="p-4 border rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">{budget.category}</span>
                <span className="text-sm text-muted-foreground">{formatCurrency(spent)} / {formatCurrency(budget.amount)}</span>
              </div>
              <Progress value={Math.min(progress, 100)} className={isOverBudget ? '[&>div]:bg-destructive' : ''} />
              <p className={`text-xs mt-2 ${isOverBudget ? 'text-destructive' : 'text-muted-foreground'}`}>
                {isOverBudget 
                  ? `${formatCurrency(Math.abs(remaining))} over budget` 
                  : `${formatCurrency(remaining)} remaining`}
              </p>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

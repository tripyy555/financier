'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getFinancialAdvice } from '@/app/actions';
import { Bot, RefreshCw } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { transactions, goals as allGoals } from '@/lib/data';

type Advice = {
  monthlyReview: string;
  financialAdvice: string;
} | null;

export default function AIAdvisorCard() {
  const [advice, setAdvice] = useState<Advice>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAdvice = async () => {
    setIsLoading(true);
    const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const savings = allGoals.reduce((acc, g) => acc + g.currentAmount, 0);
    const goals = allGoals.map(g => `${g.name} ($${g.targetAmount})`).join(', ');

    const result = await getFinancialAdvice(income, expenses, savings, 0, goals);
    setAdvice(result);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchAdvice();
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            AI Financial Advisor
          </CardTitle>
          <CardDescription>Your personalized monthly review.</CardDescription>
        </div>
        <Button variant="ghost" size="icon" onClick={fetchAdvice} disabled={isLoading}>
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ) : advice ? (
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold mb-1">Monthly Review</h4>
              <p className="text-muted-foreground">{advice.monthlyReview}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Recommendations</h4>
              <p className="text-muted-foreground">{advice.financialAdvice}</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Could not fetch advice at this time.</p>
        )}
      </CardContent>
    </Card>
  );
}

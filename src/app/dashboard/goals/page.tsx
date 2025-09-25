import { goals } from '@/lib/data';
import GoalTracker from '@/components/goals/goal-tracker';

export default function GoalsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Financial Goals</h1>
        <p className="text-muted-foreground">Track your progress towards your dreams.</p>
      </div>
      <GoalTracker initialGoals={goals} />
    </div>
  );
}

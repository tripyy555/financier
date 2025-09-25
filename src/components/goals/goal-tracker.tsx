'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Goal } from '@/lib/data';
import { PlusCircle, Target } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const goalSchema = z.object({
  name: z.string().min(1, 'Goal name is required.'),
  targetAmount: z.coerce.number().min(1, 'Target amount must be positive.'),
  deadline: z.string().min(1, 'Deadline is required.'),
});

type GoalFormData = z.infer<typeof goalSchema>;

type GoalTrackerProps = {
  initialGoals: Goal[];
};

export default function GoalTracker({ initialGoals }: GoalTrackerProps) {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const { control, handleSubmit, reset } = useForm<GoalFormData>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      name: '',
      targetAmount: 1000,
      deadline: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
    },
  });
  
  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

  const onSubmit = (data: GoalFormData) => {
    const newGoal: Goal = {
      id: `g${goals.length + 1}`,
      currentAmount: 0,
      ...data,
    };
    setGoals([newGoal, ...goals]);
    setIsDialogOpen(false);
    reset();
    toast({
      title: "Goal Added!",
      description: `You're on your way to achieving "${data.name}".`,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1">
              <PlusCircle className="h-4 w-4" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create a New Goal</DialogTitle>
              <DialogDescription>What new financial milestone do you want to achieve?</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Goal Name</Label>
                    <Controller name="name" control={control} render={({ field }) => <Input id="name" placeholder="e.g., Save for a new car" {...field} />} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="targetAmount">Target Amount</Label>
                        <Controller name="targetAmount" control={control} render={({ field }) => <Input id="targetAmount" type="number" step="100" {...field} />} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="deadline">Deadline</Label>
                        <Controller name="deadline" control={control} render={({ field }) => <Input id="deadline" type="date" {...field} />} />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit">Set Goal</Button>
                </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <Card key={goal.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="text-primary" /> {goal.name}
                </CardTitle>
                <CardDescription>
                  Target: {formatCurrency(goal.targetAmount)} by {new Date(goal.deadline).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Progress value={progress} />
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(goal.currentAmount)} saved ({progress.toFixed(0)}%)
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

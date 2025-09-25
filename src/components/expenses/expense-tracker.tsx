'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Transaction } from '@/lib/data';
import { PlusCircle, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getCategorySuggestion } from '@/app/actions';

const expenseSchema = z.object({
  description: z.string().min(1, 'Description is required.'),
  amount: z.coerce.number().min(0.01, 'Amount must be positive.'),
  date: z.string().min(1, 'Date is required.'),
  category: z.string().min(1, 'Category is required.'),
});

type ExpenseFormData = z.infer<typeof expenseSchema>;

type ExpenseTrackerProps = {
  initialExpenses: Transaction[];
  categories: string[];
};

export default function ExpenseTracker({ initialExpenses, categories }: ExpenseTrackerProps) {
  const [expenses, setExpenses] = useState<Transaction[]>(initialExpenses);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  const { control, handleSubmit, reset, watch, setValue } = useForm<ExpenseFormData>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      description: '',
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      category: '',
    },
  });

  const descriptionValue = watch('description');

  const handleSuggestion = useCallback(async () => {
    if (!descriptionValue) return;
    setIsSuggesting(true);
    const result = await getCategorySuggestion(descriptionValue);
    if (result && categories.includes(result.category)) {
      setValue('category', result.category);
      toast({
        title: "Category Suggested",
        description: `We've suggested "${result.category}" for your expense.`,
      });
    } else {
        toast({
            title: "Suggestion Failed",
            description: "Could not suggest a category at this time.",
            variant: "destructive"
        })
    }
    setIsSuggesting(false);
  }, [descriptionValue, setValue, toast, categories]);

  const onSubmit = (data: ExpenseFormData) => {
    const newExpense: Transaction = {
      id: (expenses.length + 1).toString(),
      type: 'expense',
      ...data,
    };
    setExpenses([newExpense, ...expenses]);
    setIsDialogOpen(false);
    reset();
    toast({
      title: "Expense Added",
      description: `${data.description} has been successfully logged.`,
      variant: 'default',
    });
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Expense Log</CardTitle>
          <CardDescription>A complete history of your spending.</CardDescription>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1">
              <PlusCircle className="h-4 w-4" />
              Add Expense
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Expense</DialogTitle>
              <DialogDescription>Log a new expense. Use our AI to suggest a category!</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <div className="flex items-center gap-2">
                  <Controller name="description" control={control} render={({ field }) => <Input id="description" {...field} />} />
                   <Button type="button" size="icon" variant="outline" onClick={handleSuggestion} disabled={isSuggesting || !descriptionValue}>
                      <Sparkles className={`h-4 w-4 ${isSuggesting ? 'animate-pulse' : ''}`} />
                   </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <Controller name="amount" control={control} render={({ field }) => <Input id="amount" type="number" step="0.01" {...field} />} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Controller name="date" control={control} render={({ field }) => <Input id="date" type="date" {...field} />} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (<SelectItem key={cat} value={cat}>{cat}</SelectItem>))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
              <DialogFooter>
                <Button type="submit">Add Expense</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expenses.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.description}</TableCell>
                <TableCell>{item.date}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell className="text-right font-medium">-${item.amount.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

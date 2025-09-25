export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
};

export type Budget = {
  category: string;
  amount: number;
};

export type Goal = {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
};

export const transactions: Transaction[] = [
  { id: '1', date: '2024-07-15', description: 'Monthly Salary', amount: 5000, category: 'Salary', type: 'income' },
  { id: '2', date: '2024-07-14', description: 'Groceries at SuperMart', amount: 150.75, category: 'Food', type: 'expense' },
  { id: '3', date: '2024-07-13', description: 'Gasoline for car', amount: 45.50, category: 'Transportation', type: 'expense' },
  { id: '4', date: '2024-07-12', description: 'Dinner with friends', amount: 80.00, category: 'Entertainment', type: 'expense' },
  { id: '5', date: '2024-07-11', description: 'Freelance Project', amount: 750, category: 'Freelance', type: 'income' },
  { id: '6', date: '2024-07-10', description: 'Rent for July', amount: 1200, category: 'Housing', type: 'expense' },
  { id: '7', date: '2024-07-09', description: 'Electricity Bill', amount: 75.20, category: 'Utilities', type: 'expense' },
  { id: '8', date: '2024-07-08', description: 'New shoes from Zappos', amount: 120.00, category: 'Shopping', type: 'expense' },
  { id: '9', date: '2024-07-05', description: 'Movie tickets', amount: 30.00, category: 'Entertainment', type: 'expense' },
  { id: '10', date: '2024-07-01', description: 'Gym Membership', amount: 50.00, category: 'Healthcare', type: 'expense' },
];

export const budgets: Budget[] = [
  { category: 'Food', amount: 500 },
  { category: 'Transportation', amount: 200 },
  { category: 'Entertainment', amount: 250 },
  { category: 'Housing', amount: 1200 },
  { category: 'Utilities', amount: 150 },
  { category: 'Shopping', amount: 300 },
  { category: 'Healthcare', amount: 100 },
];

export const goals: Goal[] = [
  { id: 'g1', name: 'Vacation to Hawaii', targetAmount: 3000, currentAmount: 1250, deadline: '2025-06-01' },
  { id: 'g2', name: 'New Laptop', targetAmount: 1500, currentAmount: 400, deadline: '2024-12-01' },
  { id: 'g3', name: 'Emergency Fund', targetAmount: 10000, currentAmount: 6500, deadline: '2026-01-01' },
];

export const expenseCategories = [
  'Food', 'Transportation', 'Housing', 'Utilities', 'Entertainment', 'Shopping', 'Travel', 'Healthcare', 'Education', 'Personal Care', 'Gifts', 'Charity', 'Investments', 'Savings', 'Other'
];

export const incomeCategories = [
  'Salary', 'Freelance', 'Investment', 'Rental', 'Other'
];

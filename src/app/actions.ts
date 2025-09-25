'use server';

import { categorizeExpenseTransaction } from '@/ai/flows/categorize-expense-transactions';
import { answerFinanceQuestions } from '@/ai/flows/answer-finance-questions';
import { provideFinancialAdvice } from '@/ai/flows/provide-financial-advice';
import type { Transaction } from '@/lib/data';

export async function getCategorySuggestion(description: string) {
  if (!description) return null;
  try {
    const result = await categorizeExpenseTransaction({ transactionDescription: description });
    return result;
  } catch (error) {
    console.error('Error getting category suggestion:', error);
    return null;
  }
}

export async function getFinancialAdvice(income: number, expenses: number, savings: number, debt: number, goals: string) {
  try {
    const result = await provideFinancialAdvice({
      income,
      expenses,
      savings,
      debt,
      financialGoals: goals,
      riskTolerance: 'medium', // Defaulting for now
    });
    return result;
  } catch (error) {
    console.error('Error getting financial advice:', error);
    return null;
  }
}

export async function askFinancialQuestion(question: string, transactionHistory: Transaction[]) {
  if (!question) return null;

  const historySummary = transactionHistory
    .map(t => `${t.date}: ${t.type} of $${t.amount} for "${t.description}" in ${t.category}.`)
    .join('\n');

  try {
    const result = await answerFinanceQuestions({ question, transactionHistory: historySummary });
    return result.answer;
  } catch (error) {
    console.error('Error answering financial question:', error);
    return 'Sorry, I encountered an error while processing your question.';
  }
}

// src/ai/flows/categorize-expense-transactions.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for categorizing expense transactions using AI.
 *
 * The flow takes a transaction description as input and returns the predicted category of the expense.
 *
 * @exports categorizeExpenseTransaction - The main function to categorize an expense transaction.
 * @exports CategorizeExpenseTransactionInput - The input type for the categorizeExpenseTransaction function.
 * @exports CategorizeExpenseTransactionOutput - The output type for the categorizeExpenseTransaction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeExpenseTransactionInputSchema = z.object({
  transactionDescription: z
    .string()
    .describe('The description of the expense transaction.'),
});
export type CategorizeExpenseTransactionInput = z.infer<
  typeof CategorizeExpenseTransactionInputSchema
>;

const CategorizeExpenseTransactionOutputSchema = z.object({
  category: z
    .string()
    .describe(
      'The predicted category of the expense transaction (e.g., Groceries, Entertainment, Utilities).' + 
      'Possible values: Food, Transportation, Housing, Utilities, Entertainment, Shopping, Travel, Healthcare, Education, Personal Care, Gifts, Charity, Investments, Savings, Other'
    ),
  confidence: z
    .number()
    .describe('A value between 0 and 1 indicating the confidence level of the category prediction.'),
});
export type CategorizeExpenseTransactionOutput = z.infer<
  typeof CategorizeExpenseTransactionOutputSchema
>;

export async function categorizeExpenseTransaction(
  input: CategorizeExpenseTransactionInput
): Promise<CategorizeExpenseTransactionOutput> {
  return categorizeExpenseTransactionFlow(input);
}

const categorizeExpenseTransactionPrompt = ai.definePrompt({
  name: 'categorizeExpenseTransactionPrompt',
  input: {schema: CategorizeExpenseTransactionInputSchema},
  output: {schema: CategorizeExpenseTransactionOutputSchema},
  prompt: `You are a personal finance expert tasked with categorizing expense transactions.

  Given the following transaction description, predict the most appropriate expense category and a confidence level for your prediction.
  The confidence level should be a number between 0 and 1.

  Transaction Description: {{{transactionDescription}}}

  Ensure that the category is one of the following: Food, Transportation, Housing, Utilities, Entertainment, Shopping, Travel, Healthcare, Education, Personal Care, Gifts, Charity, Investments, Savings, Other.
`,
});

const categorizeExpenseTransactionFlow = ai.defineFlow(
  {
    name: 'categorizeExpenseTransactionFlow',
    inputSchema: CategorizeExpenseTransactionInputSchema,
    outputSchema: CategorizeExpenseTransactionOutputSchema,
  },
  async input => {
    const {output} = await categorizeExpenseTransactionPrompt(input);
    return output!;
  }
);

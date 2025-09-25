'use server';

/**
 * @fileOverview Provides monthly financial reviews and advice to users.
 *
 * - provideFinancialAdvice - A function that provides personalized financial advice.
 * - ProvideFinancialAdviceInput - The input type for the provideFinancialAdvice function.
 * - ProvideFinancialAdviceOutput - The return type for the provideFinancialAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideFinancialAdviceInputSchema = z.object({
  income: z.number().describe('The user\'s monthly income.'),
  expenses: z.number().describe('The user\'s monthly expenses.'),
  savings: z.number().describe('The user\'s total savings.'),
  debt: z.number().describe('The user\'s total debt.'),
  financialGoals: z
    .string()
    .describe('The user\'s short and long term financial goals.'),
  riskTolerance: z
    .string()
    .describe(
      'The user\'s risk tolerance (e.g., low, medium, high). Provide as text.'
    ),
});
export type ProvideFinancialAdviceInput = z.infer<
  typeof ProvideFinancialAdviceInputSchema
>;

const ProvideFinancialAdviceOutputSchema = z.object({
  monthlyReview: z.string().describe('A summary of the user\'s financial situation for the month.'),
  financialAdvice: z.string().describe('Personalized financial advice for the user.'),
});
export type ProvideFinancialAdviceOutput = z.infer<
  typeof ProvideFinancialAdviceOutputSchema
>;

export async function provideFinancialAdvice(
  input: ProvideFinancialAdviceInput
): Promise<ProvideFinancialAdviceOutput> {
  return provideFinancialAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideFinancialAdvicePrompt',
  input: {schema: ProvideFinancialAdviceInputSchema},
  output: {schema: ProvideFinancialAdviceOutputSchema},
  prompt: `You are a personal financial advisor. Analyze the user's financial situation and provide a monthly review and personalized financial advice.

  Income: {{{income}}}
  Expenses: {{{expenses}}}
  Savings: {{{savings}}}
  Debt: {{{debt}}}
  Financial Goals: {{{financialGoals}}}
  Risk Tolerance: {{{riskTolerance}}}

  Provide a concise monthly review (2-3 sentences) and actionable financial advice (3-5 sentences).
`,
});

const provideFinancialAdviceFlow = ai.defineFlow(
  {
    name: 'provideFinancialAdviceFlow',
    inputSchema: ProvideFinancialAdviceInputSchema,
    outputSchema: ProvideFinancialAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

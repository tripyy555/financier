'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating spending insights.
 *
 * - generateSpendingInsights - A function that takes user's financial data and returns AI-powered insights.
 * - GenerateSpendingInsightsInput - The input type for the generateSpendingInsights function.
 * - GenerateSpendingInsightsOutput - The return type for the generateSpendingInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSpendingInsightsInputSchema = z.object({
  income: z.array(
    z.object({
      source: z.string().describe('Source of income'),
      amount: z.number().describe('Amount of income'),
      category: z.string().describe('Category of income'),
    })
  ).describe('User income data'),
  expenses: z.array(
    z.object({
      item: z.string().describe('Item expensed'),
      amount: z.number().describe('Amount of expense'),
      category: z.string().describe('Category of expense'),
    })
  ).describe('User expense data'),
  pastSpending: z.string().describe('Description of past spending habits.'),
});
export type GenerateSpendingInsightsInput = z.infer<typeof GenerateSpendingInsightsInputSchema>;

const GenerateSpendingInsightsOutputSchema = z.object({
  insights: z.string().describe('AI-generated insights on spending patterns.'),
  recommendations: z.string().describe('AI-driven recommendations for improvement.'),
});
export type GenerateSpendingInsightsOutput = z.infer<typeof GenerateSpendingInsightsOutputSchema>;

export async function generateSpendingInsights(input: GenerateSpendingInsightsInput): Promise<GenerateSpendingInsightsOutput> {
  return generateSpendingInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSpendingInsightsPrompt',
  input: {schema: GenerateSpendingInsightsInputSchema},
  output: {schema: GenerateSpendingInsightsOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's income and spending data and provide insights and recommendations.

  Income:
  {{#each income}}
  - Source: {{this.source}}, Amount: {{this.amount}}, Category: {{this.category}}
  {{/each}}

  Expenses:
  {{#each expenses}}
  - Item: {{this.item}}, Amount: {{this.amount}}, Category: {{this.category}}
  {{/each}}

  Past Spending Habits: {{{pastSpending}}}

  Provide clear and actionable insights on their spending patterns and specific recommendations for improvement.
  Give financial advice tailored to the data provided.`,
});

const generateSpendingInsightsFlow = ai.defineFlow(
  {
    name: 'generateSpendingInsightsFlow',
    inputSchema: GenerateSpendingInsightsInputSchema,
    outputSchema: GenerateSpendingInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview AI powered chat that answers spending/income questions.
 *
 * - answerFinanceQuestions - A function that handles answering user's financial questions.
 * - AnswerFinanceQuestionsInput - The input type for the answerFinanceQuestions function.
 * - AnswerFinanceQuestionsOutput - The return type for the answerFinanceQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerFinanceQuestionsInputSchema = z.object({
  question: z.string().describe('The user question about their finances.'),
  transactionHistory: z.string().describe('A summary of the user transaction history.'),
});
export type AnswerFinanceQuestionsInput = z.infer<typeof AnswerFinanceQuestionsInputSchema>;

const AnswerFinanceQuestionsOutputSchema = z.object({
  answer: z.string().describe('The answer to the user question.'),
});
export type AnswerFinanceQuestionsOutput = z.infer<typeof AnswerFinanceQuestionsOutputSchema>;

export async function answerFinanceQuestions(input: AnswerFinanceQuestionsInput): Promise<AnswerFinanceQuestionsOutput> {
  return answerFinanceQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerFinanceQuestionsPrompt',
  input: {schema: AnswerFinanceQuestionsInputSchema},
  output: {schema: AnswerFinanceQuestionsOutputSchema},
  prompt: `You are a personal finance assistant. Answer the user's questions about their finances using the provided transaction history.

Transaction History: {{{transactionHistory}}}

Question: {{{question}}}

Answer: `,
});

const answerFinanceQuestionsFlow = ai.defineFlow(
  {
    name: 'answerFinanceQuestionsFlow',
    inputSchema: AnswerFinanceQuestionsInputSchema,
    outputSchema: AnswerFinanceQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

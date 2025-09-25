import { config } from 'dotenv';
config();

import '@/ai/flows/answer-finance-questions.ts';
import '@/ai/flows/categorize-expense-transactions.ts';
import '@/ai/flows/provide-financial-advice.ts';
import '@/ai/flows/generate-spending-insights.ts';
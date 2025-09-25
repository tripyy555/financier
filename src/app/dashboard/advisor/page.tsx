import AiChat from '@/components/advisor/ai-chat';
import { transactions } from '@/lib/data';

export default function AdvisorPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-10rem)]">
       <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight font-headline">AI Financial Advisor</h1>
        <p className="text-muted-foreground">Ask me anything about your finances. I'm here to help!</p>
      </div>
      <AiChat transactionHistory={transactions} />
    </div>
  );
}

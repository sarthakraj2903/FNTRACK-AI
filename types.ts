
export enum BillingCycle {
  MONTHLY = 'Monthly',
  YEARLY = 'Yearly',
  QUARTERLY = 'Quarterly',
}

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  category: string;
  billingCycle: BillingCycle;
  nextDueDate: string;
}

export interface Expense {
  id: string;
  name:string;
  amount: number;
  category: string;
  date: string;
}

export interface AISuggestion {
  title: string;
  description: string;
}

export interface AISpendingHighlight {
  category: string;
  observation: string;
}

export interface AIAnalysis {
  summary: string;
  savingsSuggestions: AISuggestion[];
  spendingHighlights: AISpendingHighlight[];
}

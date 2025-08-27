import React from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Subscription, Expense, BillingCycle } from './types';
import Header from './components/Header';
import Summary from './components/Summary';
import AddItemForm from './components/AddItemForm';
import TransactionList from './components/TransactionList';
import SpendingChart from './components/SpendingChart';
import AISuggestions from './components/AISuggestions';

const App: React.FC = () => {
  const [subscriptions, setSubscriptions] = useLocalStorage<Subscription[]>('subscriptions', []);
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('expenses', []);

  const CATEGORIES = [
    'Entertainment', 'Utilities', 'Food', 'Transport', 'Shopping', 'Health', 'Housing', 'Other'
  ];

  const handleAddSubscription = (item: { name: string, amount: number, category: string, billingCycle: BillingCycle, nextDueDate: string }) => {
    const newSubscription: Subscription = {
      id: crypto.randomUUID(),
      ...item,
    };
    setSubscriptions(prev => [...prev, newSubscription]);
  };

  const handleAddExpense = (item: { name: string, amount: number, category: string, date: string }) => {
    const newExpense: Expense = {
      id: crypto.randomUUID(),
      ...item,
    };
    setExpenses(prev => [...prev, newExpense]);
  };

  const handleDeleteSubscription = (id: string) => {
    setSubscriptions(prev => prev.filter(sub => sub.id !== id));
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };
  
  return (
    <div className="min-h-screen bg-background text-text-main font-sans">
      <Header />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
        <div className="space-y-6">
          <Summary subscriptions={subscriptions} expenses={expenses} />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <AddItemForm onAdd={handleAddSubscription as any} itemType="Subscription" categories={CATEGORIES} />
                    <AddItemForm onAdd={handleAddExpense as any} itemType="Expense" categories={CATEGORIES} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TransactionList items={subscriptions} title="Subscriptions" onDelete={handleDeleteSubscription} />
                    <TransactionList items={expenses} title="Recent Expenses" onDelete={handleDeleteExpense} />
                </div>
            </div>
            <div className="lg:col-span-1 space-y-6">
                <AISuggestions subscriptions={subscriptions} expenses={expenses} />
                <SpendingChart expenses={expenses} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Transaction, Role, TransactionType } from '../types';

interface FinanceContextType {
  transactions: Transaction[];
  role: Role;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterType: TransactionType | 'all';
  setFilterType: (type: TransactionType | 'all') => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  setRole: (role: Role) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2024-03-01', amount: 3500.00, category: 'Salary', type: 'income', description: 'Monthly Revenue' },
  { id: '2', date: '2024-03-05', amount: 120.50, category: 'Food', type: 'expense', description: 'Le Petit Bistro' },
  { id: '3', date: '2024-03-10', amount: 85.00, category: 'Transport', type: 'expense', description: 'City Train Pass' },
  { id: '4', date: '2024-03-12', amount: 450.00, category: 'Housing', type: 'expense', description: 'Electricity & Gas' },
  { id: '5', date: '2024-03-15', amount: 1200.00, category: 'Investment', type: 'income', description: 'Stock Dividend' },
  { id: '6', date: '2024-03-18', amount: 65.20, category: 'Entertaiment', type: 'expense', description: 'Cinema & Snacks' },
  { id: '7', date: '2024-03-22', amount: 15.00, category: 'Charity', type: 'expense', description: 'UNICEF Donation' },
  { id: '8', date: '2024-03-25', amount: 220.00, category: 'Shopping', type: 'expense', description: 'Modern Clothiers' },
];

export const FinanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [role, setRole] = useState<Role>(() => {
    return (localStorage.getItem('user-role') as Role) || 'admin';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('app-theme') as 'light' | 'dark') || 'dark';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<TransactionType | 'all'>('all');

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('user-role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('app-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    if (role !== 'admin') return;
    const newTransaction: Transaction = {
      ...t,
      id: Math.random().toString(36).substr(2, 9),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    if (role !== 'admin') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    if (role !== 'admin') return;
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      role,
      searchQuery,
      setSearchQuery,
      filterType,
      setFilterType,
      theme,
      setTheme,
      setRole,
      addTransaction,
      deleteTransaction,
      updateTransaction,
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within a FinanceProvider');
  return context;
};

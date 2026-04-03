export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export type Role = 'viewer' | 'admin';

export interface FinanceState {
  transactions: Transaction[];
  role: Role;
  searchQuery: string;
  filterCategory: string;
  filterType: TransactionType | 'all';
  isDarkMode: boolean;
}

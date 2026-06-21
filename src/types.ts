export interface Transaction {
  id: number;
  date: string;
  description: string;
  subtext: string;
  category: string;
  method: string;
  amount: number;
  type: 'income' | 'expense';
  hasProof: boolean;
}

import { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import StatsCards from './components/StatsCards';
import Filters from './components/Filters';
import TransactionTable from './components/TransactionTable';
import TransactionModal from './components/TransactionModal';
import MobileNav from './components/MobileNav';
import { transactions as initialTransactions } from './data';
import type { Transaction } from './types';
import type { TransactionFormData } from './components/TransactionModal';

const ITEMS_PER_PAGE = 5;

export default function App() {
  const [activeNav, setActiveNav] = useState('transactions');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Filters
  const [dateFilter, setDateFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [methodFilter, setMethodFilter] = useState('');

  // Transactions state
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  // Filter & search logic
  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchSearch =
        searchQuery === '' ||
        tx.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tx.subtext.toLowerCase().includes(searchQuery.toLowerCase());

      const matchCategory = categoryFilter === '' || tx.category === categoryFilter;
      const matchMethod = methodFilter === '' || tx.method === methodFilter;

      return matchSearch && matchCategory && matchMethod;
    });
  }, [transactions, searchQuery, categoryFilter, methodFilter]);

  // Paginated transactions
  const paginatedTransactions = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTransactions.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredTransactions, currentPage]);

  const handleNewTransaction = () => {
    setModalOpen(true);
  };

  const handleSaveTransaction = (data: TransactionFormData) => {
    const newTransaction: Transaction = {
      id: Date.now(),
      date: new Date(data.date).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      description: data.description,
      subtext: `Kategori: ${data.category}`,
      category: data.category,
      method: data.method,
      amount: parseInt(data.amount) || 0,
      type: data.category === 'Penjualan' ? 'income' : 'expense',
      hasProof: data.file !== null,
    };
    setTransactions((prev) => [newTransaction, ...prev]);
    setCurrentPage(1);
  };

  const handleEditTransaction = (tx: Transaction) => {
    // For demo purposes, just log
    console.log('Edit transaction:', tx);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Reset page when filters change
  const handleCategoryChange = (val: string) => {
    setCategoryFilter(val);
    setCurrentPage(1);
  };

  const handleMethodChange = (val: string) => {
    setMethodFilter(val);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen">
      {/* Desktop Sidebar */}
      <Sidebar
        activeNav={activeNav}
        onNavChange={setActiveNav}
        onNewTransaction={handleNewTransaction}
      />

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={mobileNavOpen}
        activeNav={activeNav}
        onNavChange={setActiveNav}
        onClose={() => setMobileNavOpen(false)}
        onNewTransaction={handleNewTransaction}
      />

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen">
        {/* Top Bar */}
        <header className="flex justify-between items-center w-full px-lg h-16 sticky top-0 z-50 bg-surface border-b border-outline-variant">
          <div className="flex items-center gap-md">
            {/* Mobile menu button */}
            <button
              className="md:hidden material-symbols-outlined text-primary p-xs"
              onClick={() => setMobileNavOpen(true)}
            >
              menu
            </button>
            <span className="text-headline-md font-semibold text-primary">
              Manajemen Transaksi
            </span>
          </div>

          <div className="flex items-center gap-lg">
            <div className="hidden md:flex items-center bg-surface-container-low px-md py-xs rounded-full border border-outline-variant">
              <span className="material-symbols-outlined text-on-surface-variant mr-xs">
                search
              </span>
              <input
                className="bg-transparent border-none focus:ring-0 focus:outline-none text-body-sm w-48"
                placeholder="Cari transaksi..."
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-md">
              <button className="material-symbols-outlined text-primary hover:bg-surface-container-low p-sm rounded-full transition-colors">
                notifications
              </button>
              <button className="material-symbols-outlined text-primary hover:bg-surface-container-low p-sm rounded-full transition-colors">
                account_balance_wallet
              </button>
              <div className="w-8 h-8 rounded-full bg-primary-fixed-dim flex items-center justify-center text-primary font-bold overflow-hidden border border-outline-variant">
                <img
                  className="w-full h-full object-cover"
                  alt="Admin profile"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvZe-b0TYSh_B3_SP4DUddhZ0Phvp67NVwRZFiQwXpYeXEENNOz-9Bwi84j9FXmt2nAhuvlMCmbBrfl5SJthTiV3qQfxed4RiN8SWA37LT0QcNeJqDtsSAo3jqDR3UaIutmT8nw4k2YX3yu3C8JDP2UByPSzs1lwedcfGhgKPrOALq6uYBn6ZlaZUJBX0YvfMCGD3OY58q3r--vSDzfiCpTZc8Y3sjOZ7qxbUlpTv28dbOFrfWwgHgDhAs4MT4BzFgrIh5tZiFRLeB"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Content Page */}
        <div className="p-lg max-w-[1280px] mx-auto space-y-lg">
          {/* Stats Cards */}
          <StatsCards onNewTransaction={handleNewTransaction} />

          {/* Filters */}
          <Filters
            dateFilter={dateFilter}
            categoryFilter={categoryFilter}
            methodFilter={methodFilter}
            onDateChange={setDateFilter}
            onCategoryChange={handleCategoryChange}
            onMethodChange={handleMethodChange}
          />

          {/* Transaction Table */}
          <TransactionTable
            transactions={paginatedTransactions}
            currentPage={currentPage}
            totalTransactions={filteredTransactions.length}
            onPageChange={handlePageChange}
            onEdit={handleEditTransaction}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        </div>
      </main>

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTransaction}
      />
    </div>
  );
}

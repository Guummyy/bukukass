import type { Transaction } from '../types';
import { formatCurrency } from '../data';

interface TransactionTableProps {
  transactions: Transaction[];
  currentPage: number;
  totalTransactions: number;
  onPageChange: (page: number) => void;
  onEdit: (transaction: Transaction) => void;
  itemsPerPage: number;
}

export default function TransactionTable({
  transactions,
  currentPage,
  totalTransactions,
  onPageChange,
  onEdit,
  itemsPerPage,
}: TransactionTableProps) {
  const totalPages = Math.ceil(totalTransactions / itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalTransactions);

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-container-low text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
            <tr>
              <th className="px-lg py-md border-b border-outline-variant">Tanggal</th>
              <th className="px-lg py-md border-b border-outline-variant">Deskripsi</th>
              <th className="px-lg py-md border-b border-outline-variant">Kategori</th>
              <th className="px-lg py-md border-b border-outline-variant">Metode</th>
              <th className="px-lg py-md border-b border-outline-variant text-right">Nominal</th>
              <th className="px-lg py-md border-b border-outline-variant text-center">Bukti</th>
              <th className="px-lg py-md border-b border-outline-variant"></th>
            </tr>
          </thead>
          <tbody className="text-body-sm divide-y divide-outline-variant">
            {transactions.map((tx, index) => (
              <tr
                key={tx.id}
                className={`hover:bg-surface-container-low transition-colors group ${
                  index % 2 !== 0 ? 'bg-surface-container-lowest/50' : ''
                }`}
              >
                <td className="px-lg py-md whitespace-nowrap">{tx.date}</td>
                <td className="px-lg py-md">
                  <div className="font-bold">{tx.description}</div>
                  <div className="text-[12px] opacity-60">{tx.subtext}</div>
                </td>
                <td className="px-lg py-md">
                  <span
                    className={`px-sm py-xs rounded-full text-[12px] ${
                      tx.category === 'Penjualan'
                        ? 'bg-secondary-container text-on-secondary-container border border-secondary'
                        : 'bg-surface-container-high border border-outline-variant'
                    }`}
                  >
                    {tx.category}
                  </span>
                </td>
                <td className="px-lg py-md">{tx.method}</td>
                <td
                  className={`px-lg py-md text-right font-mono font-bold ${
                    tx.type === 'income' ? 'text-secondary' : 'text-tertiary'
                  }`}
                >
                  {formatCurrency(tx.amount)}
                </td>
                <td className="px-lg py-md text-center">
                  {tx.hasProof ? (
                    <span className="material-symbols-outlined filled text-secondary">
                      check_circle
                    </span>
                  ) : (
                    <span className="material-symbols-outlined text-error">warning</span>
                  )}
                </td>
                <td className="px-lg py-md text-right opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onEdit(tx)}
                    className="material-symbols-outlined p-xs hover:bg-surface-container-highest rounded-lg"
                  >
                    edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-md bg-surface-container-low flex items-center justify-between">
        <span className="text-label-sm opacity-70">
          Menampilkan {startItem}-{endItem} dari {totalTransactions} transaksi
        </span>
        <div className="flex items-center gap-xs">
          <button
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="p-xs hover:bg-surface-container-high rounded-lg material-symbols-outlined disabled:opacity-30"
          >
            chevron_left
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-sm py-xs text-label-sm rounded-lg ${
                page === currentPage
                  ? 'font-bold bg-primary text-on-primary'
                  : 'hover:bg-surface-container-high'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="p-xs hover:bg-surface-container-high rounded-lg material-symbols-outlined disabled:opacity-30"
          >
            chevron_right
          </button>
        </div>
      </div>
    </div>
  );
}

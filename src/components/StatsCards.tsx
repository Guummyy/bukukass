interface StatsCardsProps {
  onNewTransaction: () => void;
}

export default function StatsCards({ onNewTransaction }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-md">
      <div className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl space-y-xs">
        <span className="text-label-sm font-semibold text-on-surface-variant uppercase tracking-wider">
          Total Kas Masuk
        </span>
        <div className="text-headline-md font-semibold text-secondary">Rp 45.200.000</div>
        <div className="text-label-sm text-on-secondary-container bg-secondary-container inline-block px-sm py-xs rounded">
          +12% vs bln lalu
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl space-y-xs">
        <span className="text-label-sm font-semibold text-on-surface-variant uppercase tracking-wider">
          Total Kas Keluar
        </span>
        <div className="text-headline-md font-semibold text-tertiary">Rp 28.150.000</div>
        <div className="text-label-sm text-on-tertiary-container bg-tertiary-fixed-dim inline-block px-sm py-xs rounded">
          -5% vs bln lalu
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl space-y-xs">
        <span className="text-label-sm font-semibold text-on-surface-variant uppercase tracking-wider">
          Saldo Terkini
        </span>
        <div className="text-headline-md font-semibold text-primary">Rp 17.050.000</div>
        <div className="text-label-sm text-on-primary-fixed-variant bg-primary-fixed inline-block px-sm py-xs rounded">
          Update: 5m ago
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl flex items-center justify-center">
        <button
          onClick={onNewTransaction}
          className="w-full h-full flex flex-col items-center justify-center gap-xs text-primary hover:bg-surface-container-low transition-colors rounded-xl border-2 border-dashed border-outline-variant py-md"
        >
          <span className="material-symbols-outlined text-[32px]">add_circle</span>
          <span className="font-bold">Transaksi Baru</span>
        </button>
      </div>
    </div>
  );
}

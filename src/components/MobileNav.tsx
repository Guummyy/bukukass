interface MobileNavProps {
  isOpen: boolean;
  activeNav: string;
  onNavChange: (nav: string) => void;
  onClose: () => void;
  onNewTransaction: () => void;
}

const navItems = [
  { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
  { id: 'transactions', icon: 'receipt_long', label: 'Transactions' },
  { id: 'wallets', icon: 'account_balance_wallet', label: 'Wallets' },
  { id: 'debts', icon: 'format_list_bulleted', label: 'Debts' },
  { id: 'reports', icon: 'analytics', label: 'Reports' },
];

export default function MobileNav({
  isOpen,
  activeNav,
  onNavChange,
  onClose,
  onNewTransaction,
}: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] md:hidden">
      <div className="absolute inset-0 bg-primary/30 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative flex flex-col h-full py-md px-sm bg-surface-container-low border-r border-outline-variant w-64">
        <div className="px-md mb-lg flex justify-between items-center">
          <div>
            <h1 className="text-headline-md font-semibold text-on-surface">Buku Kas</h1>
            <p className="text-label-md opacity-70">Admin Console</p>
          </div>
          <button
            onClick={onClose}
            className="material-symbols-outlined p-xs hover:bg-surface-container-high rounded-full"
          >
            close
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavChange(item.id);
                onClose();
              }}
              className={
                activeNav === item.id
                  ? 'flex items-center px-md py-sm bg-secondary-container text-on-secondary-container font-bold rounded-lg text-label-md scale-95 transition-transform duration-150'
                  : 'flex items-center px-md py-sm text-on-surface-variant hover:bg-surface-container-high transition-all rounded-lg text-label-md'
              }
            >
              <span className="material-symbols-outlined mr-md">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto px-md">
          <button
            onClick={() => {
              onNewTransaction();
              onClose();
            }}
            className="w-full py-md bg-primary text-on-primary font-bold rounded-lg flex items-center justify-center gap-sm hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined">add</span>
            New Transaction
          </button>
        </div>
      </aside>
    </div>
  );
}

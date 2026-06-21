// Sidebar component

interface SidebarProps {
  activeNav: string;
  onNavChange: (nav: string) => void;
  onNewTransaction: () => void;
}

const navItems = [
  { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
  { id: 'transactions', icon: 'receipt_long', label: 'Transactions' },
  { id: 'wallets', icon: 'account_balance_wallet', label: 'Wallets' },
  { id: 'debts', icon: 'format_list_bulleted', label: 'Debts' },
  { id: 'reports', icon: 'analytics', label: 'Reports' },
];

export default function Sidebar({ activeNav, onNavChange, onNewTransaction }: SidebarProps) {
  return (
    <aside className="hidden md:flex flex-col h-full py-md px-sm fixed left-0 top-0 z-40 bg-surface-container-low border-r border-outline-variant w-64">
      <div className="px-md mb-lg">
        <h1 className="text-headline-md font-semibold text-on-surface">Buku Kas</h1>
        <p className="text-label-md opacity-70">Admin Console</p>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <a
            key={item.id}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavChange(item.id);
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
          onClick={onNewTransaction}
          className="w-full py-md bg-primary text-on-primary font-bold rounded-lg flex items-center justify-center gap-sm hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined">add</span>
          New Transaction
        </button>
      </div>
    </aside>
  );
}

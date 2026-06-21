interface FiltersProps {
  dateFilter: string;
  categoryFilter: string;
  methodFilter: string;
  onDateChange: (val: string) => void;
  onCategoryChange: (val: string) => void;
  onMethodChange: (val: string) => void;
}

export default function Filters({
  dateFilter,
  categoryFilter,
  methodFilter,
  onDateChange,
  onCategoryChange,
  onMethodChange,
}: FiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-md bg-surface-container-low p-md rounded-xl">
      <div className="flex flex-wrap items-center gap-md">
        <div className="flex flex-col">
          <label className="text-label-sm font-semibold mb-xs">Rentang Tanggal</label>
          <input
            className="bg-surface border border-outline-variant rounded-lg px-sm py-xs text-body-sm focus:ring-primary focus:border-primary"
            type="date"
            value={dateFilter}
            onChange={(e) => onDateChange(e.target.value)}
          />
        </div>
        <div className="flex flex-col">
          <label className="text-label-sm font-semibold mb-xs">Kategori</label>
          <select
            className="bg-surface border border-outline-variant rounded-lg px-sm py-xs text-body-sm focus:ring-primary focus:border-primary"
            value={categoryFilter}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="">Semua Kategori</option>
            <option value="Bahan Baku">Bahan Baku</option>
            <option value="Gaji">Gaji</option>
            <option value="Penjualan">Penjualan</option>
            <option value="Operasional">Operasional</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-label-sm font-semibold mb-xs">Metode</label>
          <select
            className="bg-surface border border-outline-variant rounded-lg px-sm py-xs text-body-sm focus:ring-primary focus:border-primary"
            value={methodFilter}
            onChange={(e) => onMethodChange(e.target.value)}
          >
            <option value="">Semua Metode</option>
            <option value="Kas">Kas</option>
            <option value="Bank BCA">Bank BCA</option>
            <option value="Bank Mandiri">Bank Mandiri</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-sm mt-auto">
        <button className="flex items-center gap-xs px-md py-sm bg-surface border border-outline-variant rounded-lg hover:bg-surface-container-high transition-all text-label-md font-medium">
          <span className="material-symbols-outlined text-body-md">picture_as_pdf</span>
          PDF
        </button>
        <button className="flex items-center gap-xs px-md py-sm bg-surface border border-outline-variant rounded-lg hover:bg-surface-container-high transition-all text-label-md font-medium">
          <span className="material-symbols-outlined text-body-md">table_chart</span>
          Excel
        </button>
      </div>
    </div>
  );
}

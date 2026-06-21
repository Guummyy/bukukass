import { useState, useRef } from 'react';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: TransactionFormData) => void;
}

export interface TransactionFormData {
  description: string;
  amount: string;
  date: string;
  category: string;
  method: string;
  file: File | null;
}

export default function TransactionModal({ isOpen, onClose, onSave }: TransactionModalProps) {
  const [formData, setFormData] = useState<TransactionFormData>({
    description: '',
    amount: '',
    date: '',
    category: '',
    method: 'Kas',
    file: null,
  });
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setFormData({
      description: '',
      amount: '',
      date: '',
      category: '',
      method: 'Kas',
      file: null,
    });
    onClose();
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, file }));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, file }));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-md">
      <div
        className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg bg-surface rounded-2xl shadow-2xl overflow-hidden animate-in">
        <div className="p-lg border-b border-outline-variant flex justify-between items-center">
          <h3 className="text-headline-md font-semibold">Tambah Transaksi Baru</h3>
          <button
            className="material-symbols-outlined p-xs hover:bg-surface-container-low rounded-full"
            onClick={onClose}
          >
            close
          </button>
        </div>

        <form className="p-lg space-y-md" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-md">
            <div className="space-y-xs col-span-2">
              <label className="text-label-sm font-semibold">Deskripsi Transaksi</label>
              <input
                className="w-full bg-surface border border-outline-variant rounded-lg px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                placeholder="Contoh: Pembelian Bahan Baku Tepung"
                type="text"
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                required
              />
            </div>

            <div className="space-y-xs">
              <label className="text-label-sm font-semibold">Nominal (Rp)</label>
              <input
                className="w-full bg-surface border border-outline-variant rounded-lg px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-mono"
                placeholder="0"
                type="number"
                value={formData.amount}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, amount: e.target.value }))
                }
                required
              />
            </div>

            <div className="space-y-xs">
              <label className="text-label-sm font-semibold">Tanggal</label>
              <input
                className="w-full bg-surface border border-outline-variant rounded-lg px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, date: e.target.value }))
                }
                required
              />
            </div>

            <div className="space-y-xs">
              <label className="text-label-sm font-semibold">Kategori</label>
              <select
                className="w-full bg-surface border border-outline-variant rounded-lg px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                value={formData.category}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, category: e.target.value }))
                }
                required
              >
                <option value="">Pilih Kategori</option>
                <option value="Bahan Baku">Bahan Baku</option>
                <option value="Gaji">Gaji</option>
                <option value="Penjualan">Penjualan</option>
                <option value="Operasional">Operasional</option>
              </select>
            </div>

            <div className="space-y-xs">
              <label className="text-label-sm font-semibold">Metode Pembayaran</label>
              <select
                className="w-full bg-surface border border-outline-variant rounded-lg px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                value={formData.method}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, method: e.target.value }))
                }
              >
                <option value="Kas">Kas</option>
                <option value="Bank BCA">Bank BCA</option>
                <option value="Bank Mandiri">Bank Mandiri</option>
              </select>
            </div>
          </div>

          <div className="space-y-xs">
            <label className="text-label-sm font-semibold">Unggah Bukti (Nota/Invoice)</label>
            <div
              className={`border-2 border-dashed rounded-xl p-lg flex flex-col items-center justify-center text-center hover:bg-surface-container-low transition-colors cursor-pointer ${
                dragOver ? 'border-primary bg-surface-container-low' : 'border-outline-variant'
              }`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleFileDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".png,.jpg,.jpeg,.pdf"
                className="hidden"
                onChange={handleFileSelect}
              />
              <span className="material-symbols-outlined text-[32px] mb-xs opacity-40">
                cloud_upload
              </span>
              {formData.file ? (
                <div className="text-body-sm font-bold text-secondary">{formData.file.name}</div>
              ) : (
                <>
                  <div className="text-body-sm font-bold">Klik untuk unggah atau seret file</div>
                  <div className="text-[12px] opacity-60">PNG, JPG atau PDF (Maks. 5MB)</div>
                </>
              )}
            </div>
          </div>

          <div className="flex gap-md pt-md">
            <button
              className="flex-1 py-md border border-outline-variant font-bold rounded-lg hover:bg-surface-container-low transition-all"
              onClick={onClose}
              type="button"
            >
              Batal
            </button>
            <button
              className="flex-1 py-md bg-primary text-on-primary font-bold rounded-lg hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
              type="submit"
            >
              Simpan Transaksi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

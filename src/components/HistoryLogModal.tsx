import React, { useState } from 'react';
import {
  X,
  History,
  CheckCircle2,
  Trash2,
  Receipt,
  FileSpreadsheet,
  Check,
  Calendar,
} from 'lucide-react';
import { HistoryItem } from '../types';
import { formatDateIndonesian, formatRupiah } from '../utils/formatters';

interface HistoryLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  historyList: HistoryItem[];
  onToggleStatus: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
  onOpenReceipt: (item: HistoryItem) => void;
}

export const HistoryLogModal: React.FC<HistoryLogModalProps> = ({
  isOpen,
  onClose,
  historyList,
  onToggleStatus,
  onDeleteItem,
  onClearAll,
  onOpenReceipt,
}) => {
  const [filter, setFilter] = useState<'all' | 'wajib' | 'lunas'>('all');

  if (!isOpen) return null;

  const totalCalculated = historyList.reduce(
    (sum, item) => sum + (item.isWajib ? item.zakatAmount : 0),
    0
  );

  const totalPaid = historyList.reduce(
    (sum, item) => sum + (item.status === 'Lunas' && item.isWajib ? item.zakatAmount : 0),
    0
  );

  const filteredItems = historyList.filter((item) => {
    if (filter === 'wajib') return item.isWajib;
    if (filter === 'lunas') return item.status === 'Lunas';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex justify-between items-center shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif">Catatan Riwayat Zakat</h2>
              <p className="text-xs text-slate-400">
                Tersimpan di penyimpanan lokal perangkat Anda
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Bar */}
        <div className="p-4 sm:p-5 bg-emerald-950/40 border-b border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0">
          <div className="p-3 bg-white/80 dark:bg-slate-800/80 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">
              Total Kewajiban Terhitung
            </span>
            <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
              {formatRupiah(totalCalculated)}
            </span>
          </div>

          <div className="p-3 bg-white/80 dark:bg-slate-800/80 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">
              Total Zakat Ditunaikan (Lunas)
            </span>
            <span className="text-lg font-extrabold text-amber-500">
              {formatRupiah(totalPaid)}
            </span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center gap-2 overflow-x-auto shrink-0">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Semua ({historyList.length})
            </button>
            <button
              onClick={() => setFilter('wajib')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filter === 'wajib'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Wajib Zakat ({historyList.filter((i) => i.isWajib).length})
            </button>
            <button
              onClick={() => setFilter('lunas')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filter === 'lunas'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Sudah Lunas ({historyList.filter((i) => i.status === 'Lunas').length})
            </button>
          </div>

          {historyList.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-xs text-red-500 hover:text-red-600 font-bold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Hapus Semua
            </button>
          )}
        </div>

        {/* Items List */}
        <div className="p-5 overflow-y-auto flex-grow space-y-3">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <FileSpreadsheet className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p className="text-sm font-bold">Belum Ada Catatan Riwayat Zakat</p>
              <p className="text-xs text-slate-500 mt-1">
                Lakukan perhitungan di kalkulator dan klik &quot;Simpan Catatan&quot;
              </p>
            </div>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-emerald-500/50 transition-all"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      {item.categoryLabel}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        item.isWajib
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {item.isWajib ? 'Wajib Zakat' : 'Belum Wajib'}
                    </span>
                  </div>

                  <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 block">
                    {item.zakatAmountFormatted}
                  </span>

                  <span className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                    <Calendar className="w-3 h-3" />
                    {formatDateIndonesian(item.dateCalculated)}
                  </span>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => onToggleStatus(item.id)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      item.status === 'Lunas'
                        ? 'bg-emerald-500 text-white'
                        : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 hover:bg-amber-200'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{item.status === 'Lunas' ? 'Lunas' : 'Tandai Lunas'}</span>
                  </button>

                  <button
                    onClick={() => onOpenReceipt(item)}
                    className="p-2 text-slate-600 dark:text-slate-300 hover:text-emerald-500 bg-slate-200 dark:bg-slate-700 hover:bg-emerald-100 dark:hover:bg-slate-600 rounded-xl transition-all cursor-pointer"
                    title="Lihat Kuitansi"
                  >
                    <Receipt className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onDeleteItem(item.id)}
                    className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-950/60 rounded-xl transition-all cursor-pointer"
                    title="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

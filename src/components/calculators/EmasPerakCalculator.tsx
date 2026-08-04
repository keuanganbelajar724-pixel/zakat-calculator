import React, { useState } from 'react';
import { Calculator, Gem } from 'lucide-react';
import { CalculationResult, ReferencePrices } from '../../types';
import { formatRupiah } from '../../utils/formatters';

interface Props {
  prices: ReferencePrices;
  onCalculate: (result: CalculationResult) => void;
}

export const EmasPerakCalculator: React.FC<Props> = ({ prices, onCalculate }) => {
  const [emasGram, setEmasGram] = useState('');
  const [perakGram, setPerakGram] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const rawEmas = parseFloat(emasGram) || 0;
    const rawPerak = parseFloat(perakGram) || 0;

    const isWajibEmas = rawEmas >= 85;
    const isWajibPerak = rawPerak >= 595;

    const nilEmas = rawEmas * prices.emasPerGram;
    const nilPerak = rawPerak * prices.perakPerGram;

    const zakatEmas = isWajibEmas ? nilEmas * 0.025 : 0;
    const zakatPerak = isWajibPerak ? nilPerak * 0.025 : 0;
    const totalZakat = zakatEmas + zakatPerak;

    const isWajib = isWajibEmas || isWajibPerak;
    const totalHarta = nilEmas + nilPerak;

    const result: CalculationResult = {
      category: 'emas',
      categoryLabel: 'Zakat Emas & Perak',
      isWajib,
      totalHarta,
      nisabLimit: 85 * prices.emasPerGram,
      zakatAmount: totalZakat,
      zakatAmountFormatted: formatRupiah(totalZakat),
      mathBreakdown: [
        {
          label: `Emas (${rawEmas} gram) - Nisab 85g`,
          value: isWajibEmas ? `${formatRupiah(nilEmas)} (Wajib Zakat)` : 'Belum Mencapai Nisab',
        },
        {
          label: `Perak (${rawPerak} gram) - Nisab 595g`,
          value: isWajibPerak ? `${formatRupiah(nilPerak)} (Wajib Zakat)` : 'Belum Mencapai Nisab',
        },
        {
          label: 'Total Nilai Pasar Logam Mulia',
          value: formatRupiah(totalHarta),
          isHighlight: true,
        },
      ],
      summaryText: isWajib
        ? `Kepemilikan logam mulia Anda memenuhi batas nisab. Dikeluarkan zakat sebesar 2.5% (${formatRupiah(totalZakat)}).`
        : 'Jumlah kepemilikan emas (min 85g) atau perak (min 595g) Anda belum mencapai nisab. Belum wajib zakat.',
      dateCalculated: new Date().toISOString(),
    };

    onCalculate(result);
  };

  return (
    <form onSubmit={handleCalculate} className="space-y-4">
      <div className="bg-amber-50/80 dark:bg-amber-950/40 p-4 rounded-xl border border-amber-200/80 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-300 leading-relaxed flex gap-3">
        <Gem className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <strong className="block mb-0.5 font-bold">Ketentuan Logam Mulia</strong>
          Nisab emas adalah 85 gram, nisab perak adalah 595 gram. Perhiasan emas yang dipakai sehari-hari secara wajar tidak dikenakan zakat.
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Total Emas Simpanan / Batangan
          </label>
          <div className="relative">
            <input
              type="number"
              min="0"
              step="any"
              value={emasGram}
              onChange={(e) => setEmasGram(e.target.value)}
              placeholder="0"
              className="w-full pl-4 pr-16 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none font-medium text-slate-800 dark:text-white text-sm"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200/50 dark:bg-slate-800 px-2 py-0.5 rounded">
              Gram
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Total Perak Simpanan / Batangan
          </label>
          <div className="relative">
            <input
              type="number"
              min="0"
              step="any"
              value={perakGram}
              onChange={(e) => setPerakGram(e.target.value)}
              placeholder="0"
              className="w-full pl-4 pr-16 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none font-medium text-slate-800 dark:text-white text-sm"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200/50 dark:bg-slate-800 px-2 py-0.5 rounded">
              Gram
            </span>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer text-sm"
      >
        <Calculator className="w-4 h-4" /> Hitung Zakat Logam Mulia
      </button>
    </form>
  );
};

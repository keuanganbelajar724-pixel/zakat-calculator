import React, { useState } from 'react';
import { Calculator, Star } from 'lucide-react';
import { CalculationResult, ReferencePrices } from '../../types';
import {
  formatInputCurrency,
  formatRupiah,
  parseRawNumber,
} from '../../utils/formatters';

interface Props {
  prices: ReferencePrices;
  onCalculate: (result: CalculationResult) => void;
}

export const MalCalculator: React.FC<Props> = ({ prices, onCalculate }) => {
  const [tabungan, setTabungan] = useState('');
  const [emasGram, setEmasGram] = useState('');
  const [perakGram, setPerakGram] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const rawTabungan = parseRawNumber(tabungan);
    const rawEmas = parseFloat(emasGram) || 0;
    const rawPerak = parseFloat(perakGram) || 0;

    const nilaiEmas = rawEmas * prices.emasPerGram;
    const nilaiPerak = rawPerak * prices.perakPerGram;

    const totalHarta = rawTabungan + nilaiEmas + nilaiPerak;
    const nisabHarta = 85 * prices.emasPerGram;
    const isWajib = totalHarta >= nisabHarta;
    const zakatAmount = isWajib ? totalHarta * 0.025 : 0;

    const result: CalculationResult = {
      category: 'mal',
      categoryLabel: 'Zakat Mal (Harta Tabungan)',
      isWajib,
      totalHarta,
      nisabLimit: nisabHarta,
      zakatAmount,
      zakatAmountFormatted: formatRupiah(zakatAmount),
      mathBreakdown: [
        { label: 'Uang Tunai / Tabungan / Deposit', value: formatRupiah(rawTabungan) },
        ...(rawEmas > 0
          ? [{ label: `Nilai Emas (${rawEmas} gram)`, value: `+${formatRupiah(nilaiEmas)}` }]
          : []),
        ...(rawPerak > 0
          ? [{ label: `Nilai Perak (${rawPerak} gram)`, value: `+${formatRupiah(nilaiPerak)}` }]
          : []),
        { label: 'Total Harta Likuid Gabungan', value: formatRupiah(totalHarta), isHighlight: true },
        { label: 'Batas Nisab Mal (85 gram Emas)', value: formatRupiah(nisabHarta) },
      ],
      summaryText: isWajib
        ? `Total akumulasi harta likuid Anda (${formatRupiah(totalHarta)}) telah memenuhi/melebihi nisab (${formatRupiah(nisabHarta)}). Jika telah berlalu 1 tahun (haul), wajib zakat 2.5%.`
        : `Total harta simpanan Anda (${formatRupiah(totalHarta)}) belum mencapai batas nisab (${formatRupiah(nisabHarta)}). Belum wajib zakat.`,
      dateCalculated: new Date().toISOString(),
    };

    onCalculate(result);
  };

  return (
    <form onSubmit={handleCalculate} className="space-y-4">
      <div className="bg-amber-50/80 dark:bg-amber-950/40 p-4 rounded-xl border border-amber-200/80 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-300 leading-relaxed flex gap-3">
        <Star className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <strong className="block mb-0.5 font-bold">Modul Pokok Zakat Mal</strong>
          Menggabungkan seluruh kekayaan uang tunai, tabungan bank, deposit, dan simpanan emas/perak yang mengendap selama 1 tahun qamariyah.
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Total Uang Tunai, Tabungan & Rekening Bank
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={formatInputCurrency(tabungan)}
            onChange={(e) => setTabungan(e.target.value)}
            placeholder="Contoh: 125.000.000"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none font-medium text-slate-800 dark:text-white transition-all text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Emas Simpanan (Gram)
          </label>
          <div className="relative">
            <input
              type="number"
              min="0"
              step="any"
              value={emasGram}
              onChange={(e) => setEmasGram(e.target.value)}
              placeholder="0"
              className="w-full pl-4 pr-16 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none font-medium text-slate-800 dark:text-white transition-all text-sm"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200/50 dark:bg-slate-800 px-2 py-0.5 rounded">
              Gram
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Perak Simpanan (Gram)
          </label>
          <div className="relative">
            <input
              type="number"
              min="0"
              step="any"
              value={perakGram}
              onChange={(e) => setPerakGram(e.target.value)}
              placeholder="0"
              className="w-full pl-4 pr-16 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none font-medium text-slate-800 dark:text-white transition-all text-sm"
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
        <Calculator className="w-4 h-4" /> Hitung Zakat Mal (Harta)
      </button>
    </form>
  );
};

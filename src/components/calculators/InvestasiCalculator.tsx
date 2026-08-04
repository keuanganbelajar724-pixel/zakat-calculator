import React, { useState } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';
import { CalculationResult, ReferencePrices } from '../../types';
import { formatInputCurrency, formatRupiah, parseRawNumber } from '../../utils/formatters';

interface Props {
  prices: ReferencePrices;
  onCalculate: (result: CalculationResult) => void;
}

export const InvestasiCalculator: React.FC<Props> = ({ prices, onCalculate }) => {
  const [sahamVal, setSahamVal] = useState('');
  const [cryptoVal, setCryptoVal] = useState('');
  const [reksadanaVal, setReksadanaVal] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const rawSaham = parseRawNumber(sahamVal);
    const rawCrypto = parseRawNumber(cryptoVal);
    const rawReksadana = parseRawNumber(reksadanaVal);

    const totalInvestasi = rawSaham + rawCrypto + rawReksadana;
    const nisabInvestasi = 85 * prices.emasPerGram;
    const isWajib = totalInvestasi >= nisabInvestasi;
    const zakatAmount = isWajib ? totalInvestasi * 0.025 : 0;

    const result: CalculationResult = {
      category: 'investasi',
      categoryLabel: 'Zakat Saham, Kripto & Reksadana',
      isWajib,
      totalHarta: totalInvestasi,
      nisabLimit: nisabInvestasi,
      zakatAmount,
      zakatAmountFormatted: formatRupiah(zakatAmount),
      mathBreakdown: [
        { label: 'Portofolio Saham Syariah', value: formatRupiah(rawSaham) },
        { label: 'Portofolio Kripto / Aset Digital', value: formatRupiah(rawCrypto) },
        { label: 'Reksadana / Obligasi / Sukuk', value: formatRupiah(rawReksadana) },
        { label: 'Total Nilai Pasar Portofolio', value: formatRupiah(totalInvestasi), isHighlight: true },
        { label: 'Nisab Investasi (85g Emas)', value: formatRupiah(nisabInvestasi) },
      ],
      summaryText: isWajib
        ? `Nilai total portofolio investasi Anda (${formatRupiah(totalInvestasi)}) telah melebihi nisab (${formatRupiah(nisabInvestasi)}). Dikeluarkan zakat 2.5% per tahun.`
        : `Nilai portofolio investasi Anda (${formatRupiah(totalInvestasi)}) belum mencapai nisab (${formatRupiah(nisabInvestasi)}). Belum wajib zakat.`,
      dateCalculated: new Date().toISOString(),
    };

    onCalculate(result);
  };

  return (
    <form onSubmit={handleCalculate} className="space-y-4">
      <div className="bg-emerald-50/80 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-200/80 dark:border-emerald-900/50 text-xs text-emerald-900 dark:text-emerald-300 leading-relaxed flex gap-3">
        <TrendingUp className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
        <div>
          <strong className="block mb-0.5 font-bold">Ketentuan Zakat Investasi Modern</strong>
          Investasi pada instrumen saham, obligasi, sukuk, reksadana, dan aset kripto dianalogikan sebagai zakat perniagaan/mal dengan nisab 85 gram emas dan kadar 2.5% saat mengendap 1 tahun.
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Nilai Pasar Portofolio Saham
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={formatInputCurrency(sahamVal)}
            onChange={(e) => setSahamVal(e.target.value)}
            placeholder="0"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Aset Kripto / Aset Digital
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
              Rp
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={formatInputCurrency(cryptoVal)}
              onChange={(e) => setCryptoVal(e.target.value)}
              placeholder="0"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white text-sm"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Reksadana / Sukuk / Obligasi
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
              Rp
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={formatInputCurrency(reksadanaVal)}
              onChange={(e) => setReksadanaVal(e.target.value)}
              placeholder="0"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white text-sm"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer text-sm"
      >
        <Calculator className="w-4 h-4" /> Hitung Zakat Investasi
      </button>
    </form>
  );
};

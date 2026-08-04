import React, { useState } from 'react';
import { Calculator, HeartHandshake, Users } from 'lucide-react';
import { CalculationResult, ReferencePrices } from '../../types';
import {
  formatInputCurrency,
  formatNumber,
  formatRupiah,
  parseRawNumber,
} from '../../utils/formatters';

interface Props {
  prices: ReferencePrices;
  onCalculate: (result: CalculationResult) => void;
}

export const FitrahCalculator: React.FC<Props> = ({ prices, onCalculate }) => {
  const [jumlahJiwa, setJumlahJiwa] = useState('1');
  const [hargaBeras, setHargaBeras] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const jiwa = parseInt(jumlahJiwa, 10) || 1;
    const pricePerKg = parseRawNumber(hargaBeras) || prices.berasPerKg;

    const kgPerJiwa = 2.5; // 1 Sha' setara ~2.5 kg - 2.7 kg beras
    const totalKg = jiwa * kgPerJiwa;
    const totalRupiah = totalKg * pricePerKg;

    const result: CalculationResult = {
      category: 'fitrah',
      categoryLabel: 'Zakat Fitrah (Penyucian Jiwa)',
      isWajib: true, // Zakat fitrah wajib bagi setiap muslim yang hidup hingga penghujung Ramadhan
      totalHarta: totalRupiah,
      nisabLimit: 0,
      zakatAmount: totalRupiah,
      zakatAmountFormatted: `${formatRupiah(totalRupiah)} (${totalKg} Kg Beras)`,
      mathBreakdown: [
        { label: 'Jumlah Tanggungan Jiwa', value: `${formatNumber(jiwa)} Jiwa` },
        { label: 'Takaran Standar per Jiwa (1 Sha\')', value: '2.5 Kg Beras' },
        { label: 'Total Beras Dibutuhkan', value: `${totalKg} Kg Beras` },
        { label: 'Patokan Harga Beras per Kg', value: formatRupiah(pricePerKg) },
        { label: 'Total Pembayaran dengan Uang', value: formatRupiah(totalRupiah), isHighlight: true },
      ],
      summaryText: `Wajib ditunaikan sebelum shalat Idul Fitri bagi ${jiwa} jiwa. Total zakat fitrah adalah ${totalKg} Kg beras atau senilai ${formatRupiah(totalRupiah)}.`,
      dateCalculated: new Date().toISOString(),
    };

    onCalculate(result);
  };

  return (
    <form onSubmit={handleCalculate} className="space-y-4">
      <div className="bg-emerald-50/80 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-200/80 dark:border-emerald-900/50 text-xs text-emerald-900 dark:text-emerald-300 leading-relaxed flex gap-3">
        <HeartHandshake className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
        <div>
          <strong className="block mb-0.5 font-bold">Zakat Jiwa (Ramadhan)</strong>
          Besaran zakat fitrah adalah 1 Sha' (~2.5 kg - 2.7 kg makanan pokok beras per jiwa). Dikeluarkan untuk menyucikan diri dan memberikan makanan bagi fakir miskin.
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Jumlah Tanggungan Jiwa (Diri + Keluarga)
        </label>
        <div className="relative">
          <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="number"
            min="1"
            value={jumlahJiwa}
            onChange={(e) => setJumlahJiwa(e.target.value)}
            className="w-full pl-10 pr-16 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white text-sm"
          />
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200/50 dark:bg-slate-800 px-2 py-0.5 rounded">
            Jiwa
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Patokan Harga Beras per Kg (Kualitas Makanan Pokok Sehari-hari)
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={formatInputCurrency(hargaBeras || prices.berasPerKg.toString())}
            onChange={(e) => setHargaBeras(e.target.value)}
            placeholder={prices.berasPerKg.toString()}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer text-sm"
      >
        <Calculator className="w-4 h-4" /> Hitung Zakat Fitrah
      </button>
    </form>
  );
};

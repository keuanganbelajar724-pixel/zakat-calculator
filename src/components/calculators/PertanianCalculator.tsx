import React, { useState } from 'react';
import { Calculator, Wheat } from 'lucide-react';
import { CalculationResult, ReferencePrices } from '../../types';
import { formatNumber, formatRupiah } from '../../utils/formatters';

interface Props {
  prices: ReferencePrices;
  onCalculate: (result: CalculationResult) => void;
}

export const PertanianCalculator: React.FC<Props> = ({ prices, onCalculate }) => {
  const [panenKg, setPanenKg] = useState('');
  const [irigasiType, setIrigasiType] = useState<'alami' | 'buatan'>('alami');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const rawPanen = parseFloat(panenKg) || 0;
    const nisabKg = 653; // 5 Wasaq gabah/beras bersih (~653 kg)
    const isWajib = rawPanen >= nisabKg;

    const rate = irigasiType === 'alami' ? 0.1 : 0.05;
    const zakatKg = isWajib ? rawPanen * rate : 0;
    const zakatRupiah = zakatKg * prices.gabahPerKg;

    const result: CalculationResult = {
      category: 'pertanian',
      categoryLabel: 'Zakat Pertanian / Hasil Bumi',
      isWajib,
      totalHarta: rawPanen * prices.gabahPerKg,
      nisabLimit: nisabKg * prices.gabahPerKg,
      zakatAmount: zakatRupiah,
      zakatAmountFormatted: `${formatNumber(zakatKg)} Kg (${formatRupiah(zakatRupiah)})`,
      unit: 'Kg',
      mathBreakdown: [
        { label: 'Total Hasil Panen', value: `${formatNumber(rawPanen)} Kg` },
        { label: 'Nisab Minimal (5 Wasaq)', value: `${formatNumber(nisabKg)} Kg Gabah` },
        {
          label: 'Sistem Pengairan',
          value: irigasiType === 'alami' ? 'Tadah Hujan / Alami (Kadar 10%)' : 'Irigasi Berbayar (Kadar 5%)',
        },
        {
          label: 'Kewajiban Zakat Fisik',
          value: isWajib ? `${formatNumber(zakatKg)} Kg Hasil Panen` : 'Belum Mencapai Nisab',
          isHighlight: true,
        },
      ],
      summaryText: isWajib
        ? `Hasil panen Anda (${formatNumber(rawPanen)} Kg) telah mencapai nisab 653 Kg. Zakat ditunaikan saat panen sebesar ${rate * 100}% (${formatNumber(zakatKg)} Kg).`
        : `Hasil panen Anda (${formatNumber(rawPanen)} Kg) belum mencapai nisab minimal (653 Kg gabah/padi). Belum wajib zakat.`,
      dateCalculated: new Date().toISOString(),
    };

    onCalculate(result);
  };

  return (
    <form onSubmit={handleCalculate} className="space-y-4">
      <div className="bg-emerald-50/80 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-200/80 dark:border-emerald-900/50 text-xs text-emerald-900 dark:text-emerald-300 leading-relaxed flex gap-3">
        <Wheat className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
        <div>
          <strong className="block mb-0.5 font-bold">Nisab Zakat Pertanian</strong>
          Nisab hasil pertanian adalah 5 Wasaq (~653 kg gabah/beras). Zakat dikeluarkan setiap kali panen (tanpa menunggu haul). Kadar 10% untuk air alami/tadah hujan, 5% untuk irigasi berbayar.
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Total Hasil Panen (Gabah / Beras / Biji-bijian)
        </label>
        <div className="relative">
          <input
            type="number"
            min="0"
            step="any"
            value={panenKg}
            onChange={(e) => setPanenKg(e.target.value)}
            placeholder="Contoh: 1200"
            className="w-full pl-4 pr-16 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white text-sm"
          />
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200/50 dark:bg-slate-800 px-2 py-0.5 rounded">
            Kg
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Sistem Pengairan Lahan
        </label>
        <select
          value={irigasiType}
          onChange={(e) => setIrigasiType(e.target.value as 'alami' | 'buatan')}
          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white text-sm cursor-pointer"
        >
          <option value="alami">Tadah Hujan / Sungai Alami (Tanpa Biaya Air - Kadar 10%)</option>
          <option value="buatan">Irigasi Berbayar / Pompa Mesin / Beli Air (Kadar 5%)</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full mt-5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer text-sm"
      >
        <Calculator className="w-4 h-4" /> Hitung Zakat Pertanian
      </button>
    </form>
  );
};

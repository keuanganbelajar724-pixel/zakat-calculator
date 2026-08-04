import React, { useState } from 'react';
import { Calculator, Sparkles } from 'lucide-react';
import { CalculationResult, ReferencePrices } from '../../types';
import { formatInputCurrency, formatRupiah, parseRawNumber } from '../../utils/formatters';

interface Props {
  prices: ReferencePrices;
  onCalculate: (result: CalculationResult) => void;
}

export const RikazCalculator: React.FC<Props> = ({ prices, onCalculate }) => {
  const [nilaiTemuan, setNilaiTemuan] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const rawVal = parseRawNumber(nilaiTemuan);

    // Zakat Rikaz (harta karun terpendam) tidak ada syarat haul & nisab (sebagian ulama) atau 20% langsung saat ditemukan.
    const isWajib = rawVal > 0;
    const rate = 0.2; // 20% (Khumus)
    const zakatAmount = rawVal * rate;

    const result: CalculationResult = {
      category: 'rikaz',
      categoryLabel: 'Zakat Rikaz (Harta Karun / Temuan)',
      isWajib,
      totalHarta: rawVal,
      nisabLimit: 0,
      zakatAmount,
      zakatAmountFormatted: formatRupiah(zakatAmount),
      mathBreakdown: [
        { label: 'Nilai Estimasi Harta Temuan (Rikaz)', value: formatRupiah(rawVal) },
        { label: 'Kadar Zakat Rikaz (Khumus - 1/5)', value: '20%' },
        { label: 'Persyaratan Haul / Nisab', value: 'Seketika (Tanpa Tunggu 1 Tahun)' },
        { label: 'Total Zakat Yang Harus Dikeluarkan', value: formatRupiah(zakatAmount), isHighlight: true },
      ],
      summaryText: isWajib
        ? `Harta karun/temuan (Rikaz) wajib dikeluarkan zakatnya seketika sebesar 20% (Khumus) yaitu ${formatRupiah(zakatAmount)}.`
        : 'Masukkan estimasi nilai harta temuan.',
      dateCalculated: new Date().toISOString(),
    };

    onCalculate(result);
  };

  return (
    <form onSubmit={handleCalculate} className="space-y-4">
      <div className="bg-amber-50/80 dark:bg-amber-950/40 p-4 rounded-xl border border-amber-200/80 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-300 leading-relaxed flex gap-3">
        <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <strong className="block mb-0.5 font-bold">Zakat Rikaz (Harta Karun Peninggalan)</strong>
          Rikaz adalah harta terpendam jaman purba/dahulu yang ditemukan tanpa biaya eksplorasi besar. Kadarnya adalah 20% (Seperlima/Khumus) dan langsung ditunaikan begitu ditemukan tanpa menunggu 1 tahun (haul).
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Estimasi Nilai Pasar Harta Temuan (Rikaz)
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={formatInputCurrency(nilaiTemuan)}
            onChange={(e) => setNilaiTemuan(e.target.value)}
            placeholder="Contoh: 50.000.000"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none font-medium text-slate-800 dark:text-white text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer text-sm"
      >
        <Calculator className="w-4 h-4" /> Hitung Zakat Rikaz (20%)
      </button>
    </form>
  );
};

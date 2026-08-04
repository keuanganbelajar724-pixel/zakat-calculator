import React, { useState } from 'react';
import { Calculator, Info } from 'lucide-react';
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

export const PenghasilanCalculator: React.FC<Props> = ({ prices, onCalculate }) => {
  const [gaji, setGaji] = useState('');
  const [tambahan, setTambahan] = useState('');
  const [hutang, setHutang] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const rawGaji = parseRawNumber(gaji);
    const rawTambahan = parseRawNumber(tambahan);
    const rawHutang = parseRawNumber(hutang);

    const totalKotor = rawGaji + rawTambahan;
    const totalBersih = Math.max(0, totalKotor - rawHutang);

    // Nisab Emas 85 gram setahun -> per bulan = (85 * hargaEmas) / 12
    const nisabBulan = (85 * prices.emasPerGram) / 12;
    const isWajib = totalBersih >= nisabBulan;
    const zakatAmount = isWajib ? totalBersih * 0.025 : 0;

    const result: CalculationResult = {
      category: 'penghasilan',
      categoryLabel: 'Zakat Penghasilan / Profesi',
      isWajib,
      totalHarta: totalBersih,
      nisabLimit: nisabBulan,
      zakatAmount,
      zakatAmountFormatted: formatRupiah(zakatAmount),
      mathBreakdown: [
        { label: 'Gaji Pokok / Pendapatan', value: formatRupiah(rawGaji) },
        { label: 'Tunjangan & Bonus', value: formatRupiah(rawTambahan) },
        { label: 'Hutang / Beban Pokok Bulanan', value: `-${formatRupiah(rawHutang)}`, isSubtract: true },
        { label: 'Pendapatan Bersih Bulanan', value: formatRupiah(totalBersih), isHighlight: true },
        { label: 'Batas Nisab Bulanan (85g Emas / 12)', value: formatRupiah(nisabBulan) },
      ],
      summaryText: isWajib
        ? `Pendapatan bersih Anda (${formatRupiah(totalBersih)}) telah melebihi nisab bulanan (${formatRupiah(nisabBulan)}). Kewajiban zakat adalah 2.5%.`
        : `Pendapatan bersih Anda (${formatRupiah(totalBersih)}) belum mencapai batas nisab bulanan (${formatRupiah(nisabBulan)}). Tidak wajib zakat, disunnahkan berinfaq.`,
      dateCalculated: new Date().toISOString(),
    };

    onCalculate(result);
  };

  return (
    <form onSubmit={handleCalculate} className="space-y-4">
      <div className="bg-blue-50/80 dark:bg-blue-950/40 p-4 rounded-xl border border-blue-200/80 dark:border-blue-900/50 text-xs text-blue-900 dark:text-blue-300 leading-relaxed flex gap-3">
        <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
        <div>
          <strong className="block mb-0.5 font-bold">Catatan Fiqih Penghasilan</strong>
          Zakat profesi dihitung dari pendapatan bersih saat menerima atau per bulan. Kadar zakat adalah 2.5% jika mencapai nisab setara 85 gram emas pertahun (~7.08 gram/bulan).
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Pendapatan / Gaji Pokok (Bulan Ini)
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={formatInputCurrency(gaji)}
            onChange={(e) => setGaji(e.target.value)}
            placeholder="Contoh: 10.000.000"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white transition-all text-sm"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Tunjangan / Bonus / Pendapatan Sampingan (Opsional)
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={formatInputCurrency(tambahan)}
            onChange={(e) => setTambahan(e.target.value)}
            placeholder="0"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white transition-all text-sm"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Hutang Jatuh Tempo / Kebutuhan Pokok Bulan Ini (Opsional)
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={formatInputCurrency(hutang)}
            onChange={(e) => setHutang(e.target.value)}
            placeholder="0"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white transition-all text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer text-sm"
      >
        <Calculator className="w-4 h-4" /> Hitung Zakat Penghasilan
      </button>
    </form>
  );
};

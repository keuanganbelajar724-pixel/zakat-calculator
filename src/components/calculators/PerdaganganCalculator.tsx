import React, { useState } from 'react';
import { Calculator, Store } from 'lucide-react';
import { CalculationResult, ReferencePrices } from '../../types';
import { formatInputCurrency, formatRupiah, parseRawNumber } from '../../utils/formatters';

interface Props {
  prices: ReferencePrices;
  onCalculate: (result: CalculationResult) => void;
}

export const PerdaganganCalculator: React.FC<Props> = ({ prices, onCalculate }) => {
  const [modalStok, setModalStok] = useState('');
  const [kas, setKas] = useState('');
  const [piutang, setPiutang] = useState('');
  const [hutangUsaha, setHutangUsaha] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const rawStok = parseRawNumber(modalStok);
    const rawKas = parseRawNumber(kas);
    const rawPiutang = parseRawNumber(piutang);
    const rawHutang = parseRawNumber(hutangUsaha);

    const totalAsetLancar = rawStok + rawKas + rawPiutang;
    const asetBersihUsaha = Math.max(0, totalAsetLancar - rawHutang);

    const nisabUsaha = 85 * prices.emasPerGram;
    const isWajib = asetBersihUsaha >= nisabUsaha;
    const zakatAmount = isWajib ? asetBersihUsaha * 0.025 : 0;

    const result: CalculationResult = {
      category: 'perdagangan',
      categoryLabel: 'Zakat Perdagangan / Perniagaan',
      isWajib,
      totalHarta: asetBersihUsaha,
      nisabLimit: nisabUsaha,
      zakatAmount,
      zakatAmountFormatted: formatRupiah(zakatAmount),
      mathBreakdown: [
        { label: 'Stok Barang Dagangan (Harga Jual)', value: formatRupiah(rawStok) },
        { label: 'Uang Kas & Rekening Toko/Usaha', value: formatRupiah(rawKas) },
        { label: 'Piutang Lancar Usaha', value: formatRupiah(rawPiutang) },
        { label: 'Hutang Usaha Jatuh Tempo', value: `-${formatRupiah(rawHutang)}`, isSubtract: true },
        { label: 'Aset Bersih Perniagaan', value: formatRupiah(asetBersihUsaha), isHighlight: true },
        { label: 'Batas Nisab Dagang (85g Emas)', value: formatRupiah(nisabUsaha) },
      ],
      summaryText: isWajib
        ? `Aset bersih perniagaan Anda (${formatRupiah(asetBersihUsaha)}) telah mencapai nisab (${formatRupiah(nisabUsaha)}). Wajib zakat 2.5%.`
        : `Aset bersih perniagaan Anda (${formatRupiah(asetBersihUsaha)}) belum mencapai nisab (${formatRupiah(nisabUsaha)}). Belum wajib zakat.`,
      dateCalculated: new Date().toISOString(),
    };

    onCalculate(result);
  };

  return (
    <form onSubmit={handleCalculate} className="space-y-4">
      <div className="bg-emerald-50/80 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-200/80 dark:border-emerald-900/50 text-xs text-emerald-900 dark:text-emerald-300 leading-relaxed flex gap-3">
        <Store className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
        <div>
          <strong className="block mb-0.5 font-bold">Rumus Zakat Perdagangan</strong>
          (Nilai Stok Dagangan + Uang Kas/Bank Usaha + Piutang Lancar) dikurangi (Hutang Jatuh Tempo). Kadar zakat 2.5%.
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Nilai Stok Barang Dagangan (Estimasi Harga Jual Pasar)
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={formatInputCurrency(modalStok)}
            onChange={(e) => setModalStok(e.target.value)}
            placeholder="0"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white transition-all text-sm"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Uang Kas & Saldo Bank Perniagaan
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={formatInputCurrency(kas)}
            onChange={(e) => setKas(e.target.value)}
            placeholder="0"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white transition-all text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Piutang Lancar Usaha
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
              Rp
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={formatInputCurrency(piutang)}
              onChange={(e) => setPiutang(e.target.value)}
              placeholder="0"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white transition-all text-sm"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Hutang Usaha Jatuh Tempo
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
              Rp
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={formatInputCurrency(hutangUsaha)}
              onChange={(e) => setHutangUsaha(e.target.value)}
              placeholder="0"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white transition-all text-sm"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer text-sm"
      >
        <Calculator className="w-4 h-4" /> Hitung Zakat Dagang
      </button>
    </form>
  );
};

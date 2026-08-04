import React, { useState } from 'react';
import { Calculator, Beef } from 'lucide-react';
import { CalculationResult, ReferencePrices } from '../../types';
import { formatNumber, formatRupiah } from '../../utils/formatters';

interface Props {
  prices: ReferencePrices;
  onCalculate: (result: CalculationResult) => void;
}

export const PeternakanCalculator: React.FC<Props> = ({ prices, onCalculate }) => {
  const [jenisHewan, setJenisHewan] = useState<'kambing' | 'sapi'>('kambing');
  const [jumlahEkor, setJumlahEkor] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const count = parseInt(jumlahEkor, 10) || 0;

    let isWajib = false;
    let descZakat = '';
    let estRupiah = 0;

    if (jenisHewan === 'kambing') {
      // Nisab kambing/domba: 40 - 120 ekor = 1 ekor
      if (count >= 40 && count <= 120) {
        isWajib = true;
        descZakat = '1 Ekor Kambing/Domba (Umur 1-2 tahun)';
        estRupiah = 2500000;
      } else if (count >= 121 && count <= 200) {
        isWajib = true;
        descZakat = '2 Ekor Kambing/Domba';
        estRupiah = 5000000;
      } else if (count >= 201 && count <= 300) {
        isWajib = true;
        descZakat = '3 Ekor Kambing/Domba';
        estRupiah = 7500000;
      } else if (count > 300) {
        isWajib = true;
        const extra = Math.floor(count / 100);
        descZakat = `${extra} Ekor Kambing/Domba (1 ekor per 100 ekor)`;
        estRupiah = extra * 2500000;
      } else {
        isWajib = false;
        descZakat = 'Belum Mencapai Nisab Minimal (40 Ekor)';
      }
    } else {
      // Sapi / Kerbau: 30 - 39 ekor = 1 ekor Tabi' (umur 1 thn)
      if (count >= 30 && count <= 39) {
        isWajib = true;
        descZakat = "1 Ekor Sapi/Kerbau Tabi' (Umur 1 Tahun)";
        estRupiah = 12000000;
      } else if (count >= 40 && count <= 59) {
        isWajib = true;
        descZakat = "1 Ekor Sapi/Kerbau Musinnah (Umur 2 Tahun)";
        estRupiah = 18000000;
      } else if (count >= 60) {
        isWajib = true;
        const tabiCount = Math.floor(count / 30);
        descZakat = `${tabiCount} Ekor Sapi Tabi' (setiap 30 ekor = 1 ekor Tabi')`;
        estRupiah = tabiCount * 12000000;
      } else {
        isWajib = false;
        descZakat = 'Belum Mencapai Nisab Minimal (30 Ekor)';
      }
    }

    const result: CalculationResult = {
      category: 'peternakan',
      categoryLabel: `Zakat Peternakan (${jenisHewan === 'kambing' ? 'Kambing/Domba' : 'Sapi/Kerbau'})`,
      isWajib,
      totalHarta: count * (jenisHewan === 'kambing' ? 2500000 : 15000000),
      nisabLimit: jenisHewan === 'kambing' ? 40 : 30,
      zakatAmount: estRupiah,
      zakatAmountFormatted: isWajib ? `${descZakat} (~${formatRupiah(estRupiah)})` : 'Rp 0',
      unit: 'Ekor',
      mathBreakdown: [
        { label: 'Jenis Hewan Ternak', value: jenisHewan === 'kambing' ? 'Kambing / Domba' : 'Sapi / Kerbau' },
        { label: 'Jumlah Kepemilikan', value: `${formatNumber(count)} Ekor` },
        {
          label: 'Nisab Minimal',
          value: jenisHewan === 'kambing' ? '40 Ekor Kambing' : '30 Ekor Sapi',
        },
        { label: 'Kewajiban Zakat Fisik', value: descZakat, isHighlight: true },
      ],
      summaryText: isWajib
        ? `Kepemilikan ${jenisHewan} Anda (${count} ekor) telah mencapai nisab. Kewajiban zakat ditunaikan berupa ${descZakat}.`
        : `Kepemilikan ${jenisHewan} Anda (${count} ekor) belum mencapai nisab minimal (${jenisHewan === 'kambing' ? '40' : '30'} ekor). Belum wajib zakat.`,
      dateCalculated: new Date().toISOString(),
    };

    onCalculate(result);
  };

  return (
    <form onSubmit={handleCalculate} className="space-y-4">
      <div className="bg-emerald-50/80 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-200/80 dark:border-emerald-900/50 text-xs text-emerald-900 dark:text-emerald-300 leading-relaxed flex gap-3">
        <Beef className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
        <div>
          <strong className="block mb-0.5 font-bold">Nisab Peternakan (Saa'imah)</strong>
          Khusus hewan ternak yang digembalakan di padang rumput bebas dan dipelihara selama 1 tahun (haul). Nisab Kambing: min 40 ekor. Nisab Sapi: min 30 ekor.
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Jenis Hewan Ternak
        </label>
        <select
          value={jenisHewan}
          onChange={(e) => setJenisHewan(e.target.value as 'kambing' | 'sapi')}
          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white text-sm cursor-pointer"
        >
          <option value="kambing">Kambing / Domba / Biri-biri (Nisab Min: 40 Ekor)</option>
          <option value="sapi">Sapi / Kerbau (Nisab Min: 30 Ekor)</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          Jumlah Ekor Hewan
        </label>
        <div className="relative">
          <input
            type="number"
            min="0"
            value={jumlahEkor}
            onChange={(e) => setJumlahEkor(e.target.value)}
            placeholder="0"
            className="w-full pl-4 pr-16 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-800 dark:text-white text-sm"
          />
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200/50 dark:bg-slate-800 px-2 py-0.5 rounded">
            Ekor
          </span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer text-sm"
      >
        <Calculator className="w-4 h-4" /> Cek Zakat Peternakan
      </button>
    </form>
  );
};

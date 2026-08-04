import React, { useState } from 'react';
import { Tag, RefreshCw, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { ReferencePrices } from '../types';
import { DEFAULT_REFERENCE_PRICES } from '../data/zakatData';
import { formatInputCurrency, parseRawNumber, formatRupiah } from '../utils/formatters';

interface PriceReferenceBarProps {
  prices: ReferencePrices;
  onChangePrices: (prices: ReferencePrices) => void;
}

export const PriceReferenceBar: React.FC<PriceReferenceBarProps> = ({
  prices,
  onChangePrices,
}) => {
  const [isOpen, setIsOpen] = useState(true);

  const handlePriceChange = (field: keyof ReferencePrices, valueStr: string) => {
    const raw = parseRawNumber(valueStr);
    onChangePrices({
      ...prices,
      [field]: raw,
    });
  };

  const handleReset = () => {
    onChangePrices(DEFAULT_REFERENCE_PRICES);
  };

  return (
    <div className="mb-6 bg-gradient-to-br from-amber-50/90 to-amber-100/50 dark:from-amber-950/40 dark:to-amber-900/20 p-4 sm:p-5 rounded-2xl border border-amber-200/80 dark:border-amber-800/50 shadow-sm transition-all">
      <div className="flex justify-between items-center cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500 text-white shadow-sm">
            <Tag className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-amber-950 dark:text-amber-300 flex items-center gap-2">
              Referensi Harga Pasar Pasar & Nisab Standard
            </h3>
            <p className="text-xs text-amber-800/80 dark:text-amber-400/80">
              Ubah harga jika terdapat penyesuaian pasar lokal daerah Anda
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReset();
            }}
            className="flex items-center gap-1 text-[11px] font-bold text-amber-800 dark:text-amber-300 bg-amber-200/60 dark:bg-amber-800/60 hover:bg-amber-300 dark:hover:bg-amber-700 px-2.5 py-1 rounded-lg transition-colors"
            title="Reset ke harga standar"
          >
            <RefreshCw className="w-3 h-3" /> Reset
          </button>
          <button
            type="button"
            className="p-1 text-amber-700 dark:text-amber-400 hover:bg-amber-200/50 rounded-lg"
          >
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mt-4 pt-4 border-t border-amber-200/60 dark:border-amber-800/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Harga Emas */}
          <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-xl border border-amber-200 dark:border-amber-800/60 shadow-inner">
            <label className="block text-[11px] font-bold text-amber-800 dark:text-amber-400 mb-1">
              Emas (per Gram)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-amber-600 dark:text-amber-500">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={formatInputCurrency(prices.emasPerGram.toString())}
                onChange={(e) => handlePriceChange('emasPerGram', e.target.value)}
                className="w-full pl-8 pr-2 py-1.5 bg-transparent font-bold text-slate-800 dark:text-white text-sm outline-none focus:ring-1 focus:ring-amber-500 rounded"
              />
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block mt-1">
              Nisab 85g = {formatRupiah(85 * prices.emasPerGram)}
            </span>
          </div>

          {/* Harga Perak */}
          <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-xl border border-amber-200 dark:border-amber-800/60 shadow-inner">
            <label className="block text-[11px] font-bold text-amber-800 dark:text-amber-400 mb-1">
              Perak (per Gram)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-amber-600 dark:text-amber-500">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={formatInputCurrency(prices.perakPerGram.toString())}
                onChange={(e) => handlePriceChange('perakPerGram', e.target.value)}
                className="w-full pl-8 pr-2 py-1.5 bg-transparent font-bold text-slate-800 dark:text-white text-sm outline-none focus:ring-1 focus:ring-amber-500 rounded"
              />
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block mt-1">
              Nisab 595g = {formatRupiah(595 * prices.perakPerGram)}
            </span>
          </div>

          {/* Harga Beras */}
          <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-xl border border-amber-200 dark:border-amber-800/60 shadow-inner">
            <label className="block text-[11px] font-bold text-amber-800 dark:text-amber-400 mb-1">
              Beras (per Kg - Fitrah)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-amber-600 dark:text-amber-500">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={formatInputCurrency(prices.berasPerKg.toString())}
                onChange={(e) => handlePriceChange('berasPerKg', e.target.value)}
                className="w-full pl-8 pr-2 py-1.5 bg-transparent font-bold text-slate-800 dark:text-white text-sm outline-none focus:ring-1 focus:ring-amber-500 rounded"
              />
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block mt-1">
              2.5 Kg = {formatRupiah(2.5 * prices.berasPerKg)} / jiwa
            </span>
          </div>

          {/* Harga Gabah */}
          <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-xl border border-amber-200 dark:border-amber-800/60 shadow-inner">
            <label className="block text-[11px] font-bold text-amber-800 dark:text-amber-400 mb-1">
              Gabah / Padi (per Kg)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-amber-600 dark:text-amber-500">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={formatInputCurrency(prices.gabahPerKg.toString())}
                onChange={(e) => handlePriceChange('gabahPerKg', e.target.value)}
                className="w-full pl-8 pr-2 py-1.5 bg-transparent font-bold text-slate-800 dark:text-white text-sm outline-none focus:ring-1 focus:ring-amber-500 rounded"
              />
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block mt-1">
              Nisab 653 Kg = {formatRupiah(653 * prices.gabahPerKg)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

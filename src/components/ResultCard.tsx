import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  AlertCircle,
  BookmarkPlus,
  Receipt,
  Share2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { CalculationResult } from '../types';

interface ResultCardProps {
  result: CalculationResult | null;
  onSaveHistory: (result: CalculationResult) => void;
  onOpenReceipt: (result: CalculationResult) => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  result,
  onSaveHistory,
  onOpenReceipt,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result && result.isWajib) {
      // Fire confetti celebration
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#10b981', '#f59e0b', '#3b82f6'],
        });
      } catch {
        // Fallback if confetti fails
      }
    }

    if (result && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [result]);

  if (!result) return null;

  const handleShareWhatsApp = () => {
    const text = `*Ringkasan Perhitungan ZakatPro by Sahabat Kafa*\n\n` +
      `📌 Jenis: ${result.categoryLabel}\n` +
      `📊 Status: ${result.isWajib ? 'WAJIB ZAKAT' : 'Belum Wajib Zakat'}\n` +
      `💰 Nominal Zakat: *${result.zakatAmountFormatted}*\n\n` +
      `Detail: ${result.summaryText}\n\n` +
      `Hitung zakat akurat & konsultasi di ZakatPro by Sahabat Kafa!`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div
      ref={cardRef}
      className={`mt-6 rounded-3xl overflow-hidden border transition-all duration-500 shadow-xl relative ${
        result.isWajib
          ? 'bg-gradient-to-b from-emerald-500/10 via-white to-white dark:from-emerald-950/30 dark:via-slate-900 dark:to-slate-900 border-emerald-500/50 dark:border-emerald-500/40 shadow-emerald-500/10'
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
      }`}
    >
      {/* Top Accent Strip */}
      <div
        className={`h-2.5 w-full ${
          result.isWajib ? 'bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
        }`}
      />

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-md ${
                result.isWajib
                  ? 'bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-emerald-500/20'
                  : 'bg-slate-500'
              }`}
            >
              {result.isWajib ? <CheckCircle2 className="w-6 h-6 animate-pulse" /> : <AlertCircle className="w-6 h-6" />}
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                Hasil Perhitungan
              </span>
              <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
                {result.categoryLabel}
              </h3>
            </div>
          </div>

          <span
            className={`px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase border shadow-sm ${
              result.isWajib
                ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700 animate-pulse'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
            }`}
          >
            {result.isWajib ? 'WAJIB ZAKAT' : 'BELUM WAJIB ZAKAT'}
          </span>
        </div>

        {/* Amount Box */}
        <div className="mb-6 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 text-center relative overflow-hidden group">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">
            Nominal Kewajiban Zakat
          </span>
          <div
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-sans ${
              result.isWajib
                ? 'text-emerald-600 dark:text-emerald-400 drop-shadow-sm'
                : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            {result.zakatAmountFormatted}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-lg mx-auto">
            {result.summaryText}
          </p>
        </div>

        {/* Math Breakdown List */}
        <div className="bg-slate-100/70 dark:bg-slate-800/60 rounded-2xl p-4 sm:p-5 mb-6 border border-slate-200/60 dark:border-slate-700/60">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-3">
            Rincian Kalkulasi Fiqih
          </span>
          <div className="space-y-2.5 text-xs sm:text-sm font-mono">
            {result.mathBreakdown.map((item, idx) => (
              <div
                key={idx}
                className={`flex justify-between items-center py-1 border-b border-slate-200/40 dark:border-slate-700/40 last:border-0 ${
                  item.isHighlight
                    ? 'font-bold text-emerald-700 dark:text-emerald-400 text-sm'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={
                    item.isSubtract
                      ? 'text-red-500 dark:text-red-400 font-semibold'
                      : item.isHighlight
                      ? 'font-bold'
                      : 'font-medium'
                  }
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => onSaveHistory(result)}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer hover:scale-[1.02]"
          >
            <BookmarkPlus className="w-4 h-4 text-emerald-400" />
            <span>Simpan Catatan</span>
          </button>

          <button
            onClick={() => onOpenReceipt(result)}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-emerald-600/20 cursor-pointer hover:scale-[1.02]"
          >
            <Receipt className="w-4 h-4" />
            <span>Cetak Kuitansi</span>
          </button>

          <button
            onClick={handleShareWhatsApp}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition-all border border-slate-200 dark:border-slate-700 cursor-pointer hover:scale-[1.02]"
          >
            <Share2 className="w-4 h-4 text-emerald-500" />
            <span>Bagikan WA</span>
          </button>
        </div>
      </div>
    </div>
  );
};

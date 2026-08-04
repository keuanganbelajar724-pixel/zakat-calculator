import React, { useState } from 'react';
import { Calendar, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { calculateHaulDates } from '../utils/formatters';

export const HaulCalculator: React.FC = () => {
  const [startDate, setStartDate] = useState<string>('');

  const haulData = calculateHaulDates(startDate);

  return (
    <div className="mb-6 bg-gradient-to-br from-indigo-50/80 to-blue-50/50 dark:from-indigo-950/40 dark:to-blue-950/20 p-5 rounded-2xl border border-indigo-200/80 dark:border-indigo-800/50 shadow-sm transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-indigo-950 dark:text-indigo-200">
              Kalkulator & Tracker Tanggal Haul (1 Tahun Qamariyah)
            </h3>
            <p className="text-xs text-indigo-800/80 dark:text-indigo-300/80">
              Cek kapan tanggal haul jatuhnya zakat Anda (354 Hari Hijriah).
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-indigo-200/70 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 px-2.5 py-1 rounded-full uppercase tracking-wider self-start sm:self-center">
          Fitur Pengingat
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end mt-4">
        <div className="md:col-span-5">
          <label className="block text-xs font-bold text-indigo-900 dark:text-indigo-300 mb-1.5">
            Tanggal Pertama Kali Harta Mencapai Nisab:
          </label>
          <div className="relative">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-700/60 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white font-medium text-sm shadow-inner cursor-pointer"
            />
          </div>
        </div>

        {haulData ? (
          <div className="md:col-span-7 bg-white dark:bg-slate-900 p-4 rounded-xl border border-indigo-100 dark:border-indigo-800/50 shadow-md">
            <div className="flex justify-between items-center pb-2.5 border-b border-indigo-50 dark:border-slate-800 mb-3">
              <div>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Batas Awal Nisab
                </span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {haulData.startMasehi}
                </span>
                <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold block">
                  ({haulData.startHijri})
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Jatuh Tempo Haul Zakat
                </span>
                <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                  {haulData.expiryMasehi}
                </span>
                <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold block">
                  ({haulData.expiryHijri})
                </span>
              </div>
            </div>

            {/* Countdown and Progress */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                <span className="flex items-center gap-1 text-indigo-700 dark:text-indigo-300">
                  {haulData.isExpired ? (
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                  ) : (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  )}
                  {haulData.isExpired
                    ? 'Sudah Genap 1 Tahun (Wajib Zakat!)'
                    : `Sisa ${haulData.daysRemaining} hari lagi menuju haul`}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {haulData.progressPercent}% Berlalu
                </span>
              </div>

              <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200/50 dark:border-slate-700/50">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    haulData.isExpired
                      ? 'bg-amber-500'
                      : 'bg-gradient-to-r from-indigo-500 to-emerald-500'
                  }`}
                  style={{ width: `${haulData.progressPercent}%` }}
                ></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="md:col-span-7 bg-white/60 dark:bg-slate-900/60 p-3.5 rounded-xl border border-dashed border-indigo-200 dark:border-indigo-800/40 text-xs text-indigo-700 dark:text-indigo-400 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-500 shrink-0" />
            <span>Pilih tanggal awal di atas untuk menghitung proyeksi haul & tanggal Hijriahnya.</span>
          </div>
        )}
      </div>
    </div>
  );
};

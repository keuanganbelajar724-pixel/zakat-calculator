import React from 'react';
import {
  Wallet,
  Coins,
  Gem,
  Store,
  Wheat,
  Beef,
  HeartHandshake,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { ZakatCategory } from '../types';

interface TabItem {
  id: ZakatCategory;
  label: string;
  sublabel: string;
  isCore?: boolean;
  icon: React.ElementType;
}

const TABS: TabItem[] = [
  {
    id: 'penghasilan',
    label: 'Penghasilan',
    sublabel: 'Gaji / Profesi',
    icon: Wallet,
  },
  {
    id: 'mal',
    label: 'Mal (Harta)',
    sublabel: 'Uang & Simpanan',
    isCore: true,
    icon: Coins,
  },
  {
    id: 'emas',
    label: 'Emas & Perak',
    sublabel: 'Logam Mulia',
    isCore: true,
    icon: Gem,
  },
  {
    id: 'perdagangan',
    label: 'Perdagangan',
    sublabel: 'Aset Usaha',
    icon: Store,
  },
  {
    id: 'pertanian',
    label: 'Pertanian',
    sublabel: 'Hasil Bumi',
    icon: Wheat,
  },
  {
    id: 'peternakan',
    label: 'Peternakan',
    sublabel: 'Hewan Ternak',
    icon: Beef,
  },
  {
    id: 'fitrah',
    label: 'Fitrah',
    sublabel: 'Zakat Jiwa',
    icon: HeartHandshake,
  },
  {
    id: 'investasi',
    label: 'Investasi',
    sublabel: 'Saham & Kripto',
    icon: TrendingUp,
  },
  {
    id: 'rikaz',
    label: 'Rikaz',
    sublabel: 'Harta Karun',
    icon: Sparkles,
  },
];

interface TabSelectorProps {
  activeTab: ZakatCategory;
  onSelectTab: (tab: ZakatCategory) => void;
}

export const TabSelector: React.FC<TabSelectorProps> = ({ activeTab, onSelectTab }) => {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
          Pilih 9 Jenis Modul Zakat
        </span>
        <span className="text-[11px] text-slate-400 dark:text-slate-500 hidden sm:inline font-semibold">
          Klik modul untuk membuka kalkulator & rumus fiqih khusus
        </span>
      </div>

      <div className="flex overflow-x-auto pb-3 gap-2.5 sm:gap-3.5 snap-x scrollbar-hide sm:grid sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-9">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          let btnClasses =
            'group relative p-3.5 sm:p-4 rounded-2xl transition-all duration-300 flex flex-col items-start min-w-[135px] sm:min-w-0 sm:w-full shrink-0 sm:shrink snap-center border-2 cursor-pointer ';

          if (isActive) {
            if (tab.isCore) {
              btnClasses +=
                'bg-gradient-to-b from-white to-amber-50/90 dark:from-slate-800 dark:to-slate-800/90 border-amber-400 dark:border-amber-500 shadow-xl shadow-amber-500/10 -translate-y-1 ring-2 ring-amber-400/20';
            } else {
              btnClasses +=
                'bg-emerald-50/90 dark:bg-emerald-950/70 border-emerald-500 dark:border-emerald-500 shadow-xl shadow-emerald-500/10 -translate-y-1 ring-2 ring-emerald-500/20';
            }
          } else {
            btnClasses +=
              'bg-white/90 dark:bg-slate-800/80 backdrop-blur-sm border-slate-200/80 dark:border-slate-700/80 hover:border-emerald-400 dark:hover:border-emerald-500 shadow-sm hover:-translate-y-1 hover:shadow-md';
          }

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={btnClasses}
            >
              <div
                className={`p-2.5 rounded-xl mb-2.5 transition-all duration-300 shadow-sm ${
                  isActive
                    ? tab.isCore
                      ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white scale-110 shadow-amber-500/20'
                      : 'bg-gradient-to-br from-emerald-500 to-emerald-700 text-white scale-110 shadow-emerald-500/20'
                    : 'bg-slate-100 dark:bg-slate-700/80 text-slate-600 dark:text-slate-300 group-hover:scale-110 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/40 group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>

              <span
                className={`font-bold text-xs sm:text-sm text-left transition-colors leading-snug ${
                  isActive
                    ? tab.isCore
                      ? 'text-amber-800 dark:text-amber-300'
                      : 'text-emerald-800 dark:text-emerald-300'
                    : 'text-slate-800 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                }`}
              >
                {tab.label}
              </span>

              <div className="flex items-center gap-1.5 mt-1 w-full justify-between">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate">
                  {tab.sublabel}
                </span>
                {tab.isCore && (
                  <span className="text-[8px] font-extrabold bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 px-1 py-0.2 rounded uppercase tracking-wider border border-amber-200 dark:border-amber-700/50 shrink-0">
                    Pokok
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

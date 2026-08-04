import React from 'react';
import { BookOpen, History, Moon, Scale, Sun, MessageCircle } from 'lucide-react';

interface HeaderProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenHistory: () => void;
  onOpenEncyclopedia: () => void;
  historyCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  isDarkMode,
  onToggleDarkMode,
  onOpenHistory,
  onOpenEncyclopedia,
  historyCount,
}) => {
  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl sticky top-0 z-40 border-b border-slate-200/60 dark:border-slate-800/60 transition-colors duration-300 shadow-sm">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 py-4 flex justify-between items-center">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white p-2.5 rounded-2xl shadow-md shadow-emerald-500/20 group-hover:rotate-12 group-hover:scale-105 transition-all duration-300">
            <Scale className="w-6 h-6" />
          </div>
          <div className="leading-tight">
            <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors">
              Zakat<span className="text-emerald-600 dark:text-emerald-400">Pro</span>
            </h1>
            <p className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mt-0.5">
              by Sahabat Kafa
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* History Button */}
          <button
            onClick={onOpenHistory}
            className="relative flex items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-all duration-200 border border-slate-200/50 dark:border-slate-700/50 hover:scale-105"
            title="Riwayat Perhitungan"
          >
            <History className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="hidden sm:inline">Riwayat Zakat</span>
            {historyCount > 0 && (
              <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                {historyCount}
              </span>
            )}
          </button>

          {/* Fiqih Encyclopedia Button */}
          <button
            onClick={onOpenEncyclopedia}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-all duration-200 border border-slate-200/50 dark:border-slate-700/50 hover:scale-105"
            title="Panduan Fiqih & Asnaf"
          >
            <BookOpen className="w-4 h-4 text-amber-500" />
            <span className="hidden sm:inline">Panduan Fiqih</span>
          </button>

          {/* WhatsApp Direct */}
          <a
            href="https://wa.me/6285718780084?text=Halo%20Sahabat%20Kafa,%20saya%20ingin%20diskusi%20mengenai%20perhitungan%20zakat."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 rounded-xl transition-all border border-emerald-200 dark:border-emerald-800"
          >
            <MessageCircle className="w-4 h-4 text-emerald-500" />
            <span>Diskusi Sahabat Kafa</span>
          </a>

          {/* Dark / Light Mode Switcher Pill */}
          <button
            onClick={onToggleDarkMode}
            type="button"
            className="flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-xl transition-all duration-300 cursor-pointer border shadow-sm hover:scale-105 bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300/80 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-amber-300 dark:border-slate-700"
            title={isDarkMode ? 'Beralih ke Mode Terang (Light Mode)' : 'Beralih ke Mode Gelap (Dark Mode)'}
          >
            {isDarkMode ? (
              <>
                <Sun className="w-4 h-4 text-amber-400 animate-spin-slow shrink-0" />
                <span className="hidden xs:inline text-[11px]">Mode Terang</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span className="hidden xs:inline text-[11px]">Mode Gelap</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

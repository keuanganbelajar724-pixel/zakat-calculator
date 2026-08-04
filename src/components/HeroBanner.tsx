import React from 'react';
import { CheckCircle2, Sparkles, BookMarked, Calculator } from 'lucide-react';

export const HeroBanner: React.FC = () => {
  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 overflow-hidden mb-10 shadow-2xl border border-slate-800/80 group">
      {/* Glow Orbs */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 transition-transform duration-1000 group-hover:scale-110 pointer-events-none">
        <div className="w-96 h-96 bg-emerald-600/30 rounded-full blur-3xl"></div>
      </div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 transition-transform duration-1000 group-hover:scale-110 pointer-events-none">
        <div className="w-80 h-80 bg-amber-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4 animate-float-slow">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Sesuai Syariat & Fiqih Kontemporer Sahabat Kafa
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-serif font-black text-white mb-4 leading-tight tracking-tight">
            Hitung Kewajiban Zakat Anda dengan <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-300">Akurat, Mudah & Berkah</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mb-8">
            Platform kalkulator zakat terpadu dilengkapi <strong>Kalkulator Tanggal Haul Hijriah</strong>, simulasi 9 jenis zakat, harga pasar emas terintegrasi, dan kuitansi zakat siap cetak/simpan PDF persembahan <strong>Sahabat Kafa</strong>.
          </p>

          <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
            <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/90 border border-slate-700/80 text-emerald-300 shadow-sm">
              <Calculator className="w-4 h-4 text-emerald-400 shrink-0" /> 9 Modul Kalkulator Zakat
            </span>
            <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/90 border border-slate-700/80 text-amber-300 shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" /> Haul Qamariyah Tracker
            </span>
            <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/90 border border-slate-700/80 text-blue-300 shadow-sm">
              <BookMarked className="w-4 h-4 text-blue-400 shrink-0" /> Panduan 8 Asnaf Penerima
            </span>
          </div>
        </div>

        {/* Visual Badge Card */}
        <div className="hidden lg:flex flex-col items-center justify-center p-8 bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/70 shadow-xl shrink-0 min-w-[240px] text-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-500 via-amber-400 to-teal-400 p-0.5 shadow-lg mb-4">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center text-amber-400 font-bold text-3xl font-serif">
              ZK
            </div>
          </div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Akurat & Teruji</span>
          <span className="text-base font-black text-white mt-1">Kadar 2.5%, 5%, 10%</span>
          <span className="text-xs text-emerald-400 font-semibold mt-1">Sesuai Nisab 85g Emas</span>
        </div>
      </div>
    </div>
  );
};

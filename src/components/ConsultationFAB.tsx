import React from 'react';
import { MessageCircle } from 'lucide-react';

export const ConsultationFAB: React.FC = () => {
  return (
    <a
      href="https://wa.me/6285718780084?text=Halo%20Sahabat%20Kafa,%20saya%20ingin%20konsultasi%20mengenai%20perhitungan%20zakat%20saya."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border border-slate-200/80 dark:border-slate-800 shadow-2xl p-2 pr-4 rounded-full hover:scale-105 hover:-translate-y-1 transition-all duration-300 group"
      title="Konsultasi Zakat WhatsApp Sahabat Kafa"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-75"></div>
        <div className="relative bg-gradient-to-r from-emerald-500 to-emerald-600 text-white w-11 h-11 rounded-full flex items-center justify-center text-xl shadow-lg group-hover:rotate-12 transition-transform">
          <MessageCircle className="w-5 h-5" />
        </div>
      </div>
      <div className="hidden sm:block">
        <p className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-0.5">
          Diskusi bersama
        </p>
        <p className="text-xs font-bold text-slate-900 dark:text-white leading-none group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          Sahabat Kafa
        </p>
      </div>
    </a>
  );
};

import React from 'react';
import { MessageCircle, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 mt-20 py-12 transition-colors">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center justify-center md:justify-start gap-2 font-serif">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Sahabat Kafa
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">
            Menebar manfaat, mempermudah ibadah umat.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://www.instagram.com/sahabatkafa"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-3.5 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-all hover:-translate-y-0.5 shadow-sm"
          >
            <Instagram className="w-4 h-4 text-pink-500 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              @sahabatkafa
            </span>
          </a>

          <a
            href="https://wa.me/6285718780084"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-3.5 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-all hover:-translate-y-0.5 shadow-sm"
          >
            <MessageCircle className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              0857-1878-0084
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

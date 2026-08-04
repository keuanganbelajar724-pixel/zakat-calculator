import React, { useState } from 'react';
import {
  X,
  Users,
  HeartHandshake,
  BookOpen,
  Search,
  Volume2,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ASNAF_RECIPIENTS, FIQIH_FAQS, ZAKAT_DOA_LIST } from '../data/zakatData';

interface FiqihEncyclopediaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FiqihEncyclopediaModal: React.FC<FiqihEncyclopediaModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'asnaf' | 'doa' | 'faq'>('asnaf');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [playingDoaId, setPlayingDoaId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSimulateAudio = (id: string, textToSpeak: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (playingDoaId === id) {
        setPlayingDoaId(null);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.85;

      utterance.onend = () => setPlayingDoaId(null);
      utterance.onerror = () => setPlayingDoaId(null);

      setPlayingDoaId(id);
      window.speechSynthesis.speak(utterance);
    }
  };

  const filteredFaqs = FIQIH_FAQS.filter(
    (f) =>
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-md">
              <BookOpen className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif">Panduan Fiqih & Ensiklopedia Zakat</h2>
              <p className="text-xs text-emerald-100">
                Informasi 8 Asnaf Penerima, Kumpulan Doa Niat, dan FAQ Fiqih Zakat
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 px-6 shrink-0 gap-2 sm:gap-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab('asnaf')}
            className={`py-3.5 px-4 font-bold text-xs sm:text-sm border-b-2 transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
              activeTab === 'asnaf'
                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Users className="w-4 h-4" /> 8 Asnaf Penerima Zakat
          </button>

          <button
            onClick={() => setActiveTab('doa')}
            className={`py-3.5 px-4 font-bold text-xs sm:text-sm border-b-2 transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
              activeTab === 'doa'
                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <HeartHandshake className="w-4 h-4" /> Doa & Niat Zakat
          </button>

          <button
            onClick={() => setActiveTab('faq')}
            className={`py-3.5 px-4 font-bold text-xs sm:text-sm border-b-2 transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
              activeTab === 'faq'
                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4" /> FAQ Tanya Jawab Fiqih
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto flex-grow space-y-6">
          {/* 1. ASNAF TAB */}
          {activeTab === 'asnaf' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/40 text-xs text-amber-900 dark:text-amber-300 leading-relaxed">
                <strong>QS. At-Taubah Ayat 60:</strong> &quot;Sesungguhnya zakat itu hanyalah untuk orang-orang fakir, orang miskin, amil zakat, yang dilunakkan hatinya (mualaf), untuk (memerdekakan) hamba sahaya, untuk (membebaskan) orang yang berutang, untuk jalan Allah, dan untuk orang yang sedang dalam perjalanan...&quot;
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ASNAF_RECIPIENTS.map((asnaf, idx) => (
                  <div
                    key={asnaf.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 hover:border-emerald-500/50 transition-all hover:shadow-md"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-xl bg-emerald-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div>
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                            {asnaf.name}
                          </h4>
                          <span className="font-arabic text-amber-600 dark:text-amber-400 font-bold text-base">
                            {asnaf.arabic}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-2">
                      {asnaf.description}
                    </p>

                    <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/50 dark:border-slate-700/50 text-[11px] text-slate-500 dark:text-slate-400">
                      <strong className="text-emerald-600 dark:text-emerald-400 block mb-0.5">
                        Contoh Penerima:
                      </strong>
                      {asnaf.examples}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. DOA TAB */}
          {activeTab === 'doa' && (
            <div className="space-y-4">
              {ZAKAT_DOA_LIST.map((doa) => (
                <div
                  key={doa.id}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
                      {doa.title}
                    </span>

                    <button
                      onClick={() => handleSimulateAudio(doa.id, doa.arabic)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        playingDoaId === doa.id
                          ? 'bg-amber-500 text-white animate-pulse'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{playingDoaId === doa.id ? 'Memutar...' : 'Audio Doa'}</span>
                    </button>
                  </div>

                  {/* Arabic Text */}
                  <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl text-right font-arabic text-2xl leading-loose text-slate-900 dark:text-amber-300 border border-slate-100 dark:border-slate-800">
                    {doa.arabic}
                  </div>

                  <p className="text-xs italic font-semibold text-emerald-700 dark:text-emerald-400">
                    {doa.latin}
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    &quot;{doa.translation}&quot;
                  </p>

                  <div className="text-[11px] text-slate-400 dark:text-slate-500 border-t border-slate-200/50 dark:border-slate-700/50 pt-2">
                    💡 {doa.explanation}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 3. FAQ TAB */}
          {activeTab === 'faq' && (
            <div className="space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari pertanyaan fiqih zakat (contoh: gaji, emas, nisab)..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-xs sm:text-sm text-slate-800 dark:text-white"
                />
              </div>

              <div className="space-y-3">
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-800/80"
                    >
                      <button
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full p-4 text-left font-bold text-sm text-slate-900 dark:text-white flex justify-between items-center gap-3 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                            {faq.category}
                          </span>
                          {faq.question}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="p-4 pt-0 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/50 dark:border-slate-700/50 bg-white dark:bg-slate-900">
                          <p className="mb-2">{faq.answer}</p>
                          {faq.source && (
                            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 block">
                              📚 Referensi: {faq.source}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  HeartHandshake,
  UserX,
  Users,
  Sparkles,
  Unlock,
  Receipt,
  GraduationCap,
  Compass,
  MessageCircle,
  HelpCircle,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Lightbulb,
  ArrowRight,
  Scale,
} from 'lucide-react';
import { ASNAF_RECIPIENTS, FIQIH_FAQS } from '../data/zakatData';

export const AsnafKnowledgeSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'asnaf' | 'hikmah' | 'faq'>('asnaf');
  const [selectedAsnafId, setSelectedAsnafId] = useState<string | null>('fakir');
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);

  const getAsnafIcon = (id: string) => {
    switch (id) {
      case 'fakir':
        return <HeartHandshake className="w-6 h-6 text-rose-500" />;
      case 'miskin':
        return <UserX className="w-6 h-6 text-amber-500" />;
      case 'amil':
        return <Users className="w-6 h-6 text-blue-500" />;
      case 'mualaf':
        return <Sparkles className="w-6 h-6 text-emerald-500" />;
      case 'riqab':
        return <Unlock className="w-6 h-6 text-purple-500" />;
      case 'gharim':
        return <Receipt className="w-6 h-6 text-orange-500" />;
      case 'fisabilillah':
        return <GraduationCap className="w-6 h-6 text-teal-500" />;
      case 'ibnusabil':
        return <Compass className="w-6 h-6 text-indigo-500" />;
      default:
        return <HeartHandshake className="w-6 h-6 text-emerald-500" />;
    }
  };

  return (
    <section className="mt-12 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/80 dark:border-slate-800 transition-all overflow-hidden relative">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Pusat Pengetahuan & Fiqih Zakat</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-serif tracking-tight">
            Memahami Zakat, 8 Asnaf Penerima, & Syarat Syar'i
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
            Eksplorasi lengkap golongan yang berhak menerima zakat (asnaf) sesuai Al-Qur'an Surah At-Taubah ayat 60 beserta hikmah keberkahan harta.
          </p>

          {/* Section Sub-Nav Tabs */}
          <div className="flex justify-center flex-wrap gap-2 mt-6">
            <button
              onClick={() => setActiveTab('asnaf')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 ${
                activeTab === 'asnaf'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 scale-105'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <HeartHandshake className="w-4 h-4" />
              <span>8 Asnaf Penerima</span>
            </button>

            <button
              onClick={() => setActiveTab('hikmah')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 ${
                activeTab === 'hikmah'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 scale-105'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Lightbulb className="w-4 h-4 text-amber-300" />
              <span>Hikmah & Syarat Wajib</span>
            </button>

            <button
              onClick={() => setActiveTab('faq')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 ${
                activeTab === 'faq'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 scale-105'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Pertanyaan Umum (FAQ)</span>
            </button>
          </div>
        </div>

        {/* TAB 1: 8 ASNAF PENERIMA ZAKAT */}
        {activeTab === 'asnaf' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-emerald-900/10 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/20 text-center max-w-2xl mx-auto mb-6">
              <p className="text-xs sm:text-sm font-serif italic text-emerald-800 dark:text-emerald-300">
                "Sesungguhnya zakat-zakat itu, hanyalah untuk orang-orang fakir, orang-orang miskin, pengurus-pengurus zakat, para mu'allaf yang dibujuk hatinya, untuk (memerdekakan) budak, orang-orang yang berutang, untuk jalan Allah dan untuk mereka yang sedang dalam perjalanan..."
              </p>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mt-1">
                — QS. At-Taubah: 60
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ASNAF_RECIPIENTS.map((item, idx) => {
                const isSelected = selectedAsnafId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedAsnafId(item.id)}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                      isSelected
                        ? 'bg-white dark:bg-slate-900 border-emerald-500 shadow-xl ring-2 ring-emerald-500/20 scale-[1.02]'
                        : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-white dark:hover:bg-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                          {getAsnafIcon(item.id)}
                        </div>
                        <span className="text-xs font-serif font-bold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800">
                          {item.arabic}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[10px] font-extrabold text-slate-400">0{idx + 1}.</span>
                        <h4 className="font-bold text-base text-slate-900 dark:text-white">
                          {item.name}
                        </h4>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                        Contoh Penerima:
                      </span>
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium leading-tight">
                        {item.examples}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: HIKMAH & SYARAT WAJIB ZAKAT */}
        {activeTab === 'hikmah' && (
          <div className="grid md:grid-cols-2 gap-6 animate-fadeIn">
            {/* Syarat Wajib Zakat Card */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md">
              <div className="flex items-center gap-3 mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 rounded-xl">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    5 Syarat Wajib Zakat
                  </h3>
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase">
                    Ketentuan Syariat Islam
                  </span>
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">Beragama Islam:</span> Zakat adalah ibadah mahdhah yang khusus diwajibkan bagi setiap muslim.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">Merdeka:</span> Bukan status hamba sahaya / budak terikat total.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">Kepemilikan Sempurna (Milk at-Tamm):</span> Harta berada sepenuhnya dalam kekuasaan pemilik tanpa ada sengketa.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">Mencapai Nisab:</span> Jumlah harta telah menggenapi batas minimal yang ditetapkan Rasulullah SAW.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">Genap 1 Tahun (Haul):</span> Harta telah mengendap selama 12 bulan qamariyah (kecuali zakat pertanian & rikaz yang langsung dikeluarkan).
                  </div>
                </li>
              </ul>
            </div>

            {/* Hikmah Berzakat Card */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md">
              <div className="flex items-center gap-3 mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="p-2 bg-amber-50 dark:bg-amber-950/60 text-amber-500 rounded-xl">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    Hikmah & Keutamaan Zakat
                  </h3>
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase">
                    Keberkahan Bagi Muzakki & Mustahik
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs mb-1 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Membersihkan Harta & Jiwa
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Menghapus sifat kikir, pamer, serta menyucikan harta dari hak-hak fakir miskin yang terselip.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs mb-1 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    Menumbuhkan Keberkahan Ekonomi
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Harta yang dizakati tidak pernah berkurang, melainkan Allah akan melipatgandakan pahala dan menjaga dari kemudaratan.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs mb-1 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                    Mewujudkan Keadilan Sosial
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Memperkecil jurang kesenjangan sosial, menekan angka kemiskinan, dan mempererat tali persaudaraan sesama umat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FAQ */}
        {activeTab === 'faq' && (
          <div className="max-w-3xl mx-auto space-y-3 animate-fadeIn">
            {FIQIH_FAQS.map((faq, idx) => {
              const isExpanded = expandedFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setExpandedFaqIndex(isExpanded ? null : idx)}
                    className="w-full text-left p-4 sm:p-5 flex justify-between items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                        {faq.question}
                      </h4>
                    </div>

                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold shrink-0">
                      {isExpanded ? '−' : '+'}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="p-4 sm:p-5 pt-0 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/40 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <p>{faq.answer}</p>
                      <div className="mt-3 pt-2 border-t border-slate-200/60 dark:border-slate-800 flex justify-between items-center text-[10px]">
                        <span className="text-slate-400 font-semibold">Rujukan Fiqih:</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-bold">
                          {faq.source}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* BOTTOM DIRECT CONSULTATION BANNER ("Diskusi dengan Sahabat Kafa") */}
        <div className="mt-8 bg-gradient-to-r from-emerald-900 via-slate-900 to-teal-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-6 shadow-xl border border-emerald-800/50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/20 rounded-2xl text-emerald-400 border border-emerald-500/30 shrink-0">
              <MessageCircle className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest block">
                Sahabat Kafa Support
              </span>
              <h3 className="text-lg sm:text-xl font-bold font-serif">
                Bingung Menghitung Zakat Aset Kompleks?
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-xl">
                Dapatkan pendampingan perhitungan fiqih zakat yang presisi dan amanah. Mari diskusi langsung dengan tim Sahabat Kafa via WhatsApp.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/6285718780084?text=Halo%20Sahabat%20Kafa,%20saya%20ingin%20diskusi%20mengenai%20perhitungan%20zakat."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl shadow-lg transition-all hover:scale-105 shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950" />
            <span>Diskusi dengan Sahabat Kafa</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { BookOpen, HelpCircle, HeartHandshake, CheckCircle2, Sparkles } from 'lucide-react';
import { ZakatCategory } from '../types';

interface FiqihGuideSidebarProps {
  activeTab: ZakatCategory;
  onOpenEncyclopedia: () => void;
}

export const FiqihGuideSidebar: React.FC<FiqihGuideSidebarProps> = ({
  activeTab,
  onOpenEncyclopedia,
}) => {
  const getGuideForTab = (tab: ZakatCategory) => {
    switch (tab) {
      case 'penghasilan':
        return {
          title: 'Fiqih Zakat Penghasilan',
          desc: 'Zakat atas gaji/penghasilan bulanan. Dikeluarkan saat menerima gaji atau terakumulasi tahunan.',
          syarat: 'Pendapatan Rutin',
          nisab: 'Setara 85g Emas / Thn (~7.08g/bln)',
          kadar: '2.5%',
          kadarClass: 'text-emerald-500',
        };
      case 'mal':
        return {
          title: 'Fiqih Zakat Mal (Harta)',
          desc: 'Zakat atas seluruh tabungan, deposit, uang tunai, dan simpanan logam mulia yang mengendap selama 1 tahun (haul).',
          syarat: 'Mencapai Haul (1 Thn)',
          nisab: '85g Emas Murni',
          kadar: '2.5%',
          kadarClass: 'text-amber-500',
        };
      case 'emas':
        return {
          title: 'Fiqih Emas & Perak',
          desc: 'Zakat atas kepemilikan batangan atau simpanan logam mulia. Perhiasan murni yang dipakai wajar tidak dikenakan zakat.',
          syarat: 'Bukan Perhiasan Pakai',
          nisab: 'Emas: 85g | Perak: 595g',
          kadar: '2.5%',
          kadarClass: 'text-amber-500',
        };
      case 'perdagangan':
        return {
          title: 'Fiqih Zakat Perdagangan',
          desc: 'Zakat atas aset usaha perniagaan. Dihitung dari modal stok barang dagangan, kas usaha, dan piutang lancar dikurangi hutang.',
          syarat: '1 Tahun Usaha',
          nisab: '85g Emas',
          kadar: '2.5%',
          kadarClass: 'text-emerald-500',
        };
      case 'pertanian':
        return {
          title: 'Fiqih Zakat Pertanian',
          desc: 'Ditunaikan langsung setiap kali panen (tanpa haul). Kadar 10% untuk air alami, 5% jika ada biaya irigasi.',
          syarat: 'Dikeluarkan Saat Panen',
          nisab: '5 Wasaq (653 Kg Gabah)',
          kadar: '5% - 10%',
          kadarClass: 'text-emerald-500',
        };
      case 'peternakan':
        return {
          title: 'Fiqih Zakat Peternakan',
          desc: 'Zakat atas hewan ternak yang digembalakan di padang rumput bebas selama 1 tahun.',
          syarat: '1 Haul (1 Thn)',
          nisab: 'Min: 40 Kambing / 30 Sapi',
          kadar: 'Bervariasi (Ekor)',
          kadarClass: 'text-emerald-500',
        };
      case 'fitrah':
        return {
          title: 'Fiqih Zakat Fitrah',
          desc: 'Zakat jiwa yang wajib dikeluarkan oleh setiap muslim di bulan Ramadhan sebelum shalat Idul Fitri.',
          syarat: 'Awal Ramadhan - Shalat Id',
          nisab: 'Setiap Muslim Hidup',
          kadar: '2.5 Kg Beras',
          kadarClass: 'text-emerald-500',
        };
      case 'investasi':
        return {
          title: 'Fiqih Zakat Investasi',
          desc: 'Zakat atas portofolio saham, obligasi, sukuk, reksadana, dan aset kripto yang diniatkan untuk pertumbuhan harta.',
          syarat: '1 Haul (1 Thn)',
          nisab: '85g Emas',
          kadar: '2.5%',
          kadarClass: 'text-emerald-500',
        };
      case 'rikaz':
        return {
          title: 'Fiqih Zakat Rikaz (Temuan)',
          desc: 'Zakat atas harta karun/terpendam kuno yang ditemukan tanpa biaya eksplorasi besar.',
          syarat: 'Seketika Ditemukan',
          nisab: 'Tanpa Nisab Minimal',
          kadar: '20% (Khumus)',
          kadarClass: 'text-amber-500',
        };
    }
  };

  const guide = getGuideForTab(activeTab);

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-7 text-white shadow-xl border border-slate-800 overflow-hidden relative group">
      {/* Decorative SVG */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3.5 mb-4">
          <div className="bg-emerald-500/20 text-emerald-400 p-2 rounded-xl">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base font-serif">{guide.title}</h3>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest block">
              Pedoman Ringkas
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed mb-4">
          {guide.desc}
        </p>

        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80">
            <span className="text-[10px] text-slate-400 uppercase font-bold block mb-0.5">
              Syarat Utama
            </span>
            <span className="font-bold text-xs text-white">{guide.syarat}</span>
          </div>

          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80">
            <span className="text-[10px] text-slate-400 uppercase font-bold block mb-0.5">
              Batas Nisab
            </span>
            <span className="font-bold text-xs text-white">{guide.nisab}</span>
          </div>
        </div>

        <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/80 flex justify-between items-center mb-5">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Kadar Zakat
          </span>
          <span className={`text-2xl font-black font-sans ${guide.kadarClass}`}>
            {guide.kadar}
          </span>
        </div>

        <button
          onClick={onOpenEncyclopedia}
          className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Buka Ensiklopedia 8 Asnaf & Doa</span>
        </button>
      </div>
    </div>
  );
};

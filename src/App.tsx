import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LiveTimePrayerWidget } from './components/LiveTimePrayerWidget';
import { HeroBanner } from './components/HeroBanner';
import { TabSelector } from './components/TabSelector';
import { PriceReferenceBar } from './components/PriceReferenceBar';
import { HaulCalculator } from './components/HaulCalculator';
import { PenghasilanCalculator } from './components/calculators/PenghasilanCalculator';
import { MalCalculator } from './components/calculators/MalCalculator';
import { EmasPerakCalculator } from './components/calculators/EmasPerakCalculator';
import { PerdaganganCalculator } from './components/calculators/PerdaganganCalculator';
import { PertanianCalculator } from './components/calculators/PertanianCalculator';
import { PeternakanCalculator } from './components/calculators/PeternakanCalculator';
import { FitrahCalculator } from './components/calculators/FitrahCalculator';
import { InvestasiCalculator } from './components/calculators/InvestasiCalculator';
import { RikazCalculator } from './components/calculators/RikazCalculator';
import { ResultCard } from './components/ResultCard';
import { FiqihGuideSidebar } from './components/FiqihGuideSidebar';
import { FiqihEncyclopediaModal } from './components/FiqihEncyclopediaModal';
import { HistoryLogModal } from './components/HistoryLogModal';
import { ReceiptModal } from './components/ReceiptModal';
import { ConsultationFAB } from './components/ConsultationFAB';
import { Footer } from './components/Footer';
import { MagicCursor } from './components/MagicCursor';
import { AsnafKnowledgeSection } from './components/AsnafKnowledgeSection';
import { CalculationResult, HistoryItem, ReferencePrices, ZakatCategory } from './types';
import { DEFAULT_REFERENCE_PRICES } from './data/zakatData';

export default function App() {
  // Dark Mode Theme State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('zakatpro-theme');
      if (savedTheme) return savedTheme === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('zakatpro-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('zakatpro-theme', 'light');
    }
  }, [isDarkMode]);

  // Market Reference Prices
  const [prices, setPrices] = useState<ReferencePrices>(DEFAULT_REFERENCE_PRICES);

  // Active Category Tab
  const [activeTab, setActiveTab] = useState<ZakatCategory>('penghasilan');

  // Calculation Result
  const [activeResult, setActiveResult] = useState<CalculationResult | null>(null);

  // History Log Storage
  const [historyList, setHistoryList] = useState<HistoryItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('zakatpro-history');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return [];
        }
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('zakatpro-history', JSON.stringify(historyList));
  }, [historyList]);

  // Modal States
  const [isEncyclopediaOpen, setIsEncyclopediaOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [receiptResult, setReceiptResult] = useState<CalculationResult | null>(null);

  const handleCalculate = (result: CalculationResult) => {
    setActiveResult(result);
  };

  const handleSelectTab = (tab: ZakatCategory) => {
    setActiveTab(tab);
    setActiveResult(null); // reset result on tab switch
  };

  const handleSaveHistory = (res: CalculationResult) => {
    const newItem: HistoryItem = {
      ...res,
      id: `HIST-${Date.now()}`,
      status: 'Direncanakan',
    };
    setHistoryList((prev) => [newItem, ...prev]);
    alert('✅ Hasil perhitungan berhasil disimpan ke Catatan Riwayat Zakat!');
  };

  const handleToggleHistoryStatus = (id: string) => {
    setHistoryList((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Lunas' ? 'Direncanakan' : 'Lunas' }
          : item
      )
    );
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistoryList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAllHistory = () => {
    if (confirm('Apakah Anda yakin ingin menghapus seluruh catatan riwayat zakat?')) {
      setHistoryList([]);
    }
  };

  const handleOpenReceipt = (res: CalculationResult) => {
    setReceiptResult(res);
    setIsReceiptOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-500 relative">
      {/* Interactive Cursor Trail Effect */}
      <MagicCursor />

      {/* Navbar Header */}
      <Header
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenEncyclopedia={() => setIsEncyclopediaOpen(true)}
        historyCount={historyList.length}
      />

      <main className="flex-grow max-w-[1680px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-8 lg:py-10 space-y-10">
        {/* Live Date, Time, Hijri Calendar & Indonesian Prayer Times Widget */}
        <LiveTimePrayerWidget />

        {/* Hero Banner */}
        <HeroBanner />

        {/* Tab Category Selector */}
        <TabSelector activeTab={activeTab} onSelectTab={handleSelectTab} />

        <div className="grid lg:grid-cols-12 xl:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
          {/* Main Calculation Column */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            {/* Global Market Reference Bar (Shows for prices-sensitive categories) */}
            {['penghasilan', 'mal', 'emas', 'perdagangan', 'investasi', 'pertanian'].includes(
              activeTab
            ) && <PriceReferenceBar prices={prices} onChangePrices={setPrices} />}

            {/* Haul Calculator Widget (Shows for haul-sensitive categories) */}
            {['mal', 'emas', 'perdagangan', 'investasi', 'peternakan'].includes(activeTab) && (
              <HaulCalculator />
            )}

            {/* Calculator Card Wrapper */}
            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200/80 dark:border-slate-800 transition-all">
              {activeTab === 'penghasilan' && (
                <PenghasilanCalculator prices={prices} onCalculate={handleCalculate} />
              )}
              {activeTab === 'mal' && (
                <MalCalculator prices={prices} onCalculate={handleCalculate} />
              )}
              {activeTab === 'emas' && (
                <EmasPerakCalculator prices={prices} onCalculate={handleCalculate} />
              )}
              {activeTab === 'perdagangan' && (
                <PerdaganganCalculator prices={prices} onCalculate={handleCalculate} />
              )}
              {activeTab === 'pertanian' && (
                <PertanianCalculator prices={prices} onCalculate={handleCalculate} />
              )}
              {activeTab === 'peternakan' && (
                <PeternakanCalculator prices={prices} onCalculate={handleCalculate} />
              )}
              {activeTab === 'fitrah' && (
                <FitrahCalculator prices={prices} onCalculate={handleCalculate} />
              )}
              {activeTab === 'investasi' && (
                <InvestasiCalculator prices={prices} onCalculate={handleCalculate} />
              )}
              {activeTab === 'rikaz' && (
                <RikazCalculator prices={prices} onCalculate={handleCalculate} />
              )}
            </div>

            {/* Output Result Display Card */}
            <ResultCard
              result={activeResult}
              onSaveHistory={handleSaveHistory}
              onOpenReceipt={handleOpenReceipt}
            />
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-8">
            <FiqihGuideSidebar
              activeTab={activeTab}
              onOpenEncyclopedia={() => setIsEncyclopediaOpen(true)}
            />
          </div>
        </div>

        {/* 8 Asnaf & Fiqih Knowledge Section */}
        <AsnafKnowledgeSection />
      </main>

      {/* WhatsApp Floating Action Button */}
      <ConsultationFAB />

      {/* Modals */}
      <FiqihEncyclopediaModal
        isOpen={isEncyclopediaOpen}
        onClose={() => setIsEncyclopediaOpen(false)}
      />

      <HistoryLogModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        historyList={historyList}
        onToggleStatus={handleToggleHistoryStatus}
        onDeleteItem={handleDeleteHistoryItem}
        onClearAll={handleClearAllHistory}
        onOpenReceipt={handleOpenReceipt}
      />

      <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        result={receiptResult}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}

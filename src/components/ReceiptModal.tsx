import React, { useRef, useState } from 'react';
import { X, Printer, Scale, CheckCircle2, ShieldCheck, Download, Loader2, Check } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { CalculationResult } from '../types';
import { formatDateIndonesian } from '../utils/formatters';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: CalculationResult | null;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  isOpen,
  onClose,
  result,
}) => {
  const receiptRef = useRef<HTMLDivElement>(null);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen || !result) return null;

  const receiptNo = `ZK-${Math.floor(100000 + Math.random() * 900000)}`;

  // Direct PDF Download Handler via jsPDF & html2canvas with offscreen rendering
  const handleDownloadPdf = async () => {
    if (!receiptRef.current) return;
    setIsDownloadingPdf(true);
    setDownloadSuccess(false);

    let cloneContainer: HTMLDivElement | null = null;

    try {
      const originalElement = receiptRef.current;

      // Create an offscreen wrapper with fixed A4 aspect width for flawless canvas capture
      cloneContainer = document.createElement('div');
      cloneContainer.style.position = 'fixed';
      cloneContainer.style.left = '-9999px';
      cloneContainer.style.top = '0px';
      cloneContainer.style.width = '750px';
      cloneContainer.style.backgroundColor = '#ffffff';
      cloneContainer.style.color = '#0f172a';
      cloneContainer.style.zIndex = '-9999';

      const clonedContent = originalElement.cloneNode(true) as HTMLDivElement;
      // Force light background and dark text for cloned receipt
      clonedContent.style.backgroundColor = '#ffffff';
      clonedContent.style.color = '#000000';
      clonedContent.className = clonedContent.className.replace(/dark:[^\s]+/g, '');

      cloneContainer.appendChild(clonedContent);
      document.body.appendChild(cloneContainer);

      // Short pause to ensure fonts and layout settle in offscreen clone
      await new Promise((resolve) => setTimeout(resolve, 150));

      const canvas = await html2canvas(clonedContent, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: 750,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, Math.min(pdfHeight, 287));
      const fileName = `Kuitansi-ZakatPro-SahabatKafa-${receiptNo}.pdf`;

      // Dual trigger: 1. pdf.save() 2. Explicit Blob URL download anchor tag
      const pdfBlob = pdf.output('blob');
      const blobUrl = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();

      pdf.save(fileName);

      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(blobUrl);
      }, 1000);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 6000);
    } catch (err) {
      console.error('PDF export error, falling back to window print:', err);
      window.print();
    } finally {
      if (cloneContainer && document.body.contains(cloneContainer)) {
        document.body.removeChild(cloneContainer);
      }
      setIsDownloadingPdf(false);
    }
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch {
      handleDownloadPdf();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn no-print-bg overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col print-area my-8">
        {/* Modal Top Bar (Hidden on print) */}
        <div className="p-4 bg-slate-900 text-white flex justify-between items-center shrink-0 no-print">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Laporan & Kuitansi Perhitungan Zakat (PDF)
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Receipt Paper Body */}
        <div
          ref={receiptRef}
          className="p-6 sm:p-10 space-y-6 text-slate-800 dark:text-slate-100 print:text-black print:p-8 bg-white dark:bg-slate-900 print:bg-white relative"
        >
          {/* Watermark for print */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] dark:opacity-[0.05] print:opacity-[0.04]">
            <Scale className="w-96 h-96 text-slate-900 print:text-black" />
          </div>

          {/* Header Branding */}
          <div className="flex justify-between items-start border-b-2 border-emerald-600/30 pb-6 relative z-10">
            <div className="flex items-center gap-3.5">
              <div className="bg-emerald-600 text-white p-3 rounded-2xl shadow-md">
                <Scale className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl font-black font-serif text-slate-900 dark:text-white print:text-black tracking-tight">
                  Zakat<span className="text-emerald-600">Pro</span>
                </h3>
                <p className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest">
                  Laporan Resmi by Sahabat Kafa
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 print:text-slate-600">
                  Menebar Manfaat, Mempermudah Ibadah Umat
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="inline-block px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 print:bg-slate-100 text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300 print:text-slate-800 mb-1 border border-slate-200 dark:border-slate-700">
                NO: {receiptNo}
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Tanggal Perhitungan
              </span>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 print:text-black">
                {formatDateIndonesian(result.dateCalculated)}
              </span>
            </div>
          </div>

          {/* Document Title Bar */}
          <div className="text-center py-2.5 bg-slate-50 dark:bg-slate-950/60 print:bg-slate-50 rounded-xl border border-slate-200/80 dark:border-slate-800 relative z-10">
            <h4 className="font-serif font-bold text-base text-slate-900 dark:text-white print:text-black uppercase tracking-wider">
              SURAT KETERANGAN PERHITUNGAN ZAKAT
            </h4>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 print:text-slate-600">
              Disusun secara matematis sesuai pedoman Fiqih Zakat Kontemporer
            </span>
          </div>

          {/* Category & Status */}
          <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 print:bg-emerald-50 border border-emerald-200 dark:border-emerald-800 flex justify-between items-center relative z-10">
            <div>
              <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400 print:text-emerald-900 uppercase tracking-wider block">
                Kategori Kewajiban Zakat
              </span>
              <h4 className="font-bold text-lg text-slate-900 dark:text-white print:text-slate-900">
                {result.categoryLabel}
              </h4>
            </div>

            <div className="text-right">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                  result.isWajib
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200 text-slate-800 print:bg-slate-200 print:text-slate-800'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {result.isWajib ? 'WAJIB ZAKAT' : 'BELUM WAJIB'}
              </span>
            </div>
          </div>

          {/* Main Amount Callout */}
          <div className="text-center py-5 bg-gradient-to-r from-emerald-900 via-slate-900 to-teal-950 text-white rounded-2xl print:bg-none print:bg-slate-900 print:text-white shadow-md relative z-10">
            <span className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest block mb-1">
              TOTAL NOMINAL KETETAPAN ZAKAT
            </span>
            <div className="text-3xl sm:text-4xl font-black font-serif text-amber-300 print:text-amber-300">
              {result.zakatAmountFormatted}
            </div>
            <span className="text-[11px] text-slate-300 block mt-1">
              {result.isWajib
                ? 'Nominal di atas wajib ditunaikan kepada 8 Asnaf Penerima'
                : 'Status harta belum mencapai batas nisab/haul zakat'}
            </span>
          </div>

          {/* Breakdown Items Table */}
          <div className="space-y-2 relative z-10">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="font-bold text-slate-900 dark:text-slate-100 print:text-black uppercase text-xs tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Rincian Parameter & Matematika Fiqih
              </span>
              <span className="text-[10px] text-slate-400 font-mono">STANDAR FIQIH</span>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 print:border-slate-300 rounded-xl overflow-hidden text-xs">
              {result.mathBreakdown.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex justify-between p-2.5 font-mono ${
                    idx % 2 === 0
                      ? 'bg-slate-50 dark:bg-slate-800/40 print:bg-slate-50'
                      : 'bg-white dark:bg-slate-900 print:bg-white'
                  } border-b border-slate-100 dark:border-slate-800 last:border-none`}
                >
                  <span className="text-slate-600 dark:text-slate-400 print:text-slate-700 font-sans">
                    {item.label}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-slate-100 print:text-black">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Stamp / Verification Footer */}
          <div className="pt-6 border-t-2 border-dashed border-slate-200 dark:border-slate-700 flex justify-between items-end relative z-10">
            <div className="text-[11px] text-slate-500 dark:text-slate-400 print:text-slate-600 leading-relaxed max-w-[260px]">
              <p className="font-bold text-slate-800 dark:text-slate-200 print:text-slate-900">
                Sahabat Kafa Official
              </p>
              <p>Layanan Konsultasi & Literasi Zakat Umat</p>
              <p className="font-mono text-[10px] mt-1">
                WhatsApp: 0857-1878-0084 | Instagram: @sahabatkafa
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 border-2 border-emerald-600 dark:border-emerald-500 rounded-full flex flex-col items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-[9px] uppercase tracking-tighter rotate-[-10deg] opacity-90 mx-auto mb-1 bg-emerald-50/50 dark:bg-emerald-950/50 print:bg-white shadow-sm">
                <span className="font-serif text-[10px] text-emerald-800">Sahabat Kafa</span>
                <span className="text-[8px] text-emerald-600 border-t border-b border-emerald-400 py-0.5 my-0.5">
                  VERIFIED
                </span>
                <span className="text-[7px]">SYSTEM OK</span>
              </div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">
                Sahabat Kafa Verified
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer Controls (Hidden on print) */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3 no-print">
          <div className="text-left text-[11px] text-slate-500 dark:text-slate-400">
            {downloadSuccess ? (
              <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 animate-bounce">
                <Check className="w-4 h-4" /> Dokumen PDF Kuitansi ZakatPro berhasil diunduh!
              </span>
            ) : (
              <span>
                ✨ <strong className="text-slate-700 dark:text-slate-300">Unduh PDF:</strong> Klik tombol untuk langsung menyimpan dokumen PDF resmi ke HP / Komputer Anda.
              </span>
            )}
          </div>

          <div className="flex gap-2.5 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              Tutup
            </button>

            <button
              onClick={handlePrint}
              className="hidden sm:flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition-all cursor-pointer"
              title="Cetak via dialog printer browser"
            >
              <Printer className="w-4 h-4" /> Cetak
            </button>

            <button
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              className={`flex items-center justify-center gap-2 px-5 py-2.5 text-white font-bold text-xs rounded-xl shadow-lg transition-all hover:scale-105 cursor-pointer disabled:opacity-50 ${
                downloadSuccess
                  ? 'bg-emerald-700 shadow-emerald-700/40'
                  : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30'
              }`}
            >
              {isDownloadingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Memproses PDF...
                </>
              ) : downloadSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-200" /> PDF Berhasil Disimpan
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" /> Download PDF Resmi
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


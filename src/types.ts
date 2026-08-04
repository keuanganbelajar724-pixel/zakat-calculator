export type ZakatCategory =
  | 'penghasilan'
  | 'mal'
  | 'emas'
  | 'perdagangan'
  | 'pertanian'
  | 'peternakan'
  | 'fitrah'
  | 'investasi'
  | 'rikaz';

export interface ReferencePrices {
  emasPerGram: number;
  perakPerGram: number;
  berasPerKg: number;
  gabahPerKg: number;
}

export interface CalculationResult {
  category: ZakatCategory;
  categoryLabel: string;
  isWajib: boolean;
  totalHarta: number;
  nisabLimit: number;
  zakatAmount: number;
  zakatAmountFormatted: string;
  mathBreakdown: {
    label: string;
    value: string;
    isSubtract?: boolean;
    isHighlight?: boolean;
  }[];
  summaryText: string;
  unit?: string;
  dateCalculated: string;
}

export interface HistoryItem extends CalculationResult {
  id: string;
  status: 'Lunas' | 'Direncanakan';
  notes?: string;
}

export interface AsnafRecipient {
  id: string;
  name: string;
  arabic: string;
  description: string;
  examples: string;
  iconName: string;
}

export interface ZakatDoa {
  id: string;
  title: string;
  category: 'pembayar' | 'penerima' | 'niat';
  arabic: string;
  latin: string;
  translation: string;
  explanation: string;
}

export interface FiqihFaq {
  question: string;
  answer: string;
  source?: string;
  category: string;
}

/**
 * Formatting and Helper Utilities for ZakatPro
 */

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.max(0, amount));
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('id-ID').format(Math.max(0, num));
};

export const parseRawNumber = (str: string | number): number => {
  if (typeof str === 'number') return isNaN(str) ? 0 : str;
  if (!str) return 0;
  const cleaned = str.toString().replace(/[^0-9]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
};

export const formatInputCurrency = (value: string): string => {
  const digits = value.replace(/[^0-9]/g, '');
  if (!digits) return '';
  return new Intl.NumberFormat('id-ID').format(parseInt(digits, 10));
};

export const formatDateIndonesian = (dateStr: string | Date): string => {
  const d = typeof dateStr === 'string' ? new Date(dateStr) : dateStr;
  if (isNaN(d.getTime())) return '-';
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
};

export const calculateHaulDates = (startDateStr: string) => {
  if (!startDateStr) return null;
  const start = new Date(startDateStr);
  if (isNaN(start.getTime())) return null;

  // 1 Haul = 354 days in lunar Hijri calendar (or 355 in leap years)
  const haulHijriDays = 354;
  const haulExpiry = new Date(start.getTime() + haulHijriDays * 24 * 60 * 60 * 1000);

  // Today progress percentage
  const today = new Date();
  const totalDuration = haulExpiry.getTime() - start.getTime();
  const elapsed = today.getTime() - start.getTime();
  const daysPassed = Math.floor(elapsed / (1000 * 60 * 60 * 24));
  const daysRemaining = Math.max(0, Math.ceil((haulExpiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
  const progressPercent = Math.min(100, Math.max(0, Math.round((elapsed / totalDuration) * 100)));

  let textAwalHijri = '';
  let textAkhirHijri = '';

  try {
    const hijriFormatter = new Intl.DateTimeFormat('id-ID-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    textAwalHijri = hijriFormatter.format(start);
    textAkhirHijri = hijriFormatter.format(haulExpiry);

    if (!textAwalHijri.includes('H') && !textAwalHijri.includes('AH')) textAwalHijri += ' H';
    if (!textAkhirHijri.includes('H') && !textAkhirHijri.includes('AH')) textAkhirHijri += ' H';
  } catch {
    textAwalHijri = formatDateIndonesian(start);
    textAkhirHijri = formatDateIndonesian(haulExpiry);
  }

  return {
    startMasehi: formatDateIndonesian(start),
    startHijri: textAwalHijri,
    expiryMasehi: formatDateIndonesian(haulExpiry),
    expiryHijri: textAkhirHijri,
    daysPassed,
    daysRemaining,
    progressPercent,
    isExpired: daysRemaining === 0,
  };
};

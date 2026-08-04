import React, { useState, useEffect } from 'react';
import { Clock, Calendar, MapPin, Compass, Sun, Moon, Sunrise, Sparkles, ChevronDown } from 'lucide-react';

interface CityPrayerData {
  city: string;
  province: string;
  timezone: string; // 'WIB' | 'WITA' | 'WIT'
  subuh: string;
  terbit: string;
  dzuhur: string;
  ashar: string;
  maghrib: string;
  isya: string;
}

const INDONESIA_CITIES_PRAYER: CityPrayerData[] = [
  {
    city: 'Jakarta',
    province: 'DKI Jakarta',
    timezone: 'WIB',
    subuh: '04:43',
    terbit: '05:58',
    dzuhur: '12:02',
    ashar: '15:23',
    maghrib: '18:00',
    isya: '19:12',
  },
  {
    city: 'Surabaya',
    province: 'Jawa Timur',
    timezone: 'WIB',
    subuh: '04:22',
    terbit: '05:37',
    dzuhur: '11:42',
    ashar: '15:02',
    maghrib: '17:39',
    isya: '18:51',
  },
  {
    city: 'Bandung',
    province: 'Jawa Barat',
    timezone: 'WIB',
    subuh: '04:41',
    terbit: '05:57',
    dzuhur: '12:00',
    ashar: '15:21',
    maghrib: '17:58',
    isya: '19:10',
  },
  {
    city: 'Medan',
    province: 'Sumatera Utara',
    timezone: 'WIB',
    subuh: '05:05',
    terbit: '06:22',
    dzuhur: '12:31',
    ashar: '15:53',
    maghrib: '18:36',
    isya: '19:48',
  },
  {
    city: 'Semarang',
    province: 'Jawa Tengah',
    timezone: 'WIB',
    subuh: '04:31',
    terbit: '05:46',
    dzuhur: '11:51',
    ashar: '15:11',
    maghrib: '17:48',
    isya: '19:00',
  },
  {
    city: 'Yogyakarta',
    province: 'DI Yogyakarta',
    timezone: 'WIB',
    subuh: '04:32',
    terbit: '05:46',
    dzuhur: '11:51',
    ashar: '15:11',
    maghrib: '17:48',
    isya: '19:00',
  },
  {
    city: 'Makassar',
    province: 'Sulawesi Selatan',
    timezone: 'WITA',
    subuh: '04:51',
    terbit: '06:07',
    dzuhur: '12:12',
    ashar: '15:34',
    maghrib: '18:10',
    isya: '19:22',
  },
  {
    city: 'Denpasar',
    province: 'Bali',
    timezone: 'WITA',
    subuh: '05:03',
    terbit: '06:19',
    dzuhur: '12:22',
    ashar: '15:43',
    maghrib: '18:18',
    isya: '19:30',
  },
  {
    city: 'Palembang',
    province: 'Sumatera Selatan',
    timezone: 'WIB',
    subuh: '04:47',
    terbit: '06:03',
    dzuhur: '12:08',
    ashar: '15:29',
    maghrib: '18:09',
    isya: '19:21',
  },
  {
    city: 'Balikpapan',
    province: 'Kalimantan Timur',
    timezone: 'WITA',
    subuh: '04:54',
    terbit: '06:10',
    dzuhur: '12:16',
    ashar: '15:37',
    maghrib: '18:16',
    isya: '19:28',
  },
  {
    city: 'Jayapura',
    province: 'Papua',
    timezone: 'WIT',
    subuh: '04:18',
    terbit: '05:34',
    dzuhur: '11:39',
    ashar: '15:00',
    maghrib: '17:40',
    isya: '18:51',
  },
];

// Hijri month names in Indonesian
const HIJRI_MONTHS = [
  'Muharram',
  'Safar',
  'Rabiul Awwal',
  'Rabiul Akhir',
  'Jumadil Awwal',
  'Jumadil Akhir',
  'Rajab',
  "Sya'ban",
  'Ramadhan',
  'Syawal',
  'Dzulqa\'dah',
  'Dzulhijjah',
];

export const LiveTimePrayerWidget: React.FC = () => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [selectedCity, setSelectedCity] = useState<CityPrayerData>(INDONESIA_CITIES_PRAYER[0]);
  const [hijriDateStr, setHijriDateStr] = useState<string>('');

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Compute Hijri Date format
  useEffect(() => {
    try {
      if (typeof Intl !== 'undefined' && Intl.DateTimeFormat) {
        const formatter = new Intl.DateTimeFormat('id-ID-u-ca-islamic-umalqura', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        });
        const formatted = formatter.format(currentTime);
        setHijriDateStr(`${formatted} H`);
      } else {
        setHijriDateStr('19 Safar 1448 H');
      }
    } catch {
      // Fallback if islamic calendar is not supported in environment
      setHijriDateStr('19 Safar 1448 H');
    }
  }, [currentTime]);

  // Format Gregorian date in Indonesian
  const dayName = currentTime.toLocaleDateString('id-ID', { weekday: 'long' });
  const gregorianDate = currentTime.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const timeString = currentTime.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  // Calculate next prayer
  const getNextPrayer = () => {
    const nowHours = currentTime.getHours();
    const nowMinutes = currentTime.getMinutes();
    const nowTotalMinutes = nowHours * 60 + nowMinutes;

    const parseToMinutes = (timeStr: string) => {
      const [h, m] = timeStr.split(':').map(Number);
      return h * 60 + m;
    };

    const prayers = [
      { name: 'Subuh', time: selectedCity.subuh, mins: parseToMinutes(selectedCity.subuh) },
      { name: 'Terbit', time: selectedCity.terbit, mins: parseToMinutes(selectedCity.terbit) },
      { name: 'Dzuhur', time: selectedCity.dzuhur, mins: parseToMinutes(selectedCity.dzuhur) },
      { name: 'Ashar', time: selectedCity.ashar, mins: parseToMinutes(selectedCity.ashar) },
      { name: 'Maghrib', time: selectedCity.maghrib, mins: parseToMinutes(selectedCity.maghrib) },
      { name: 'Isya', time: selectedCity.isya, mins: parseToMinutes(selectedCity.isya) },
    ];

    for (const p of prayers) {
      if (p.mins > nowTotalMinutes) {
        const diff = p.mins - nowTotalMinutes;
        const h = Math.floor(diff / 60);
        const m = diff % 60;
        return {
          name: p.name,
          time: p.time,
          countdown: h > 0 ? `${h} jam ${m} mnt` : `${m} menit`,
        };
      }
    }

    // If past Isya, next is Subuh tomorrow
    const subuhMins = parseToMinutes(selectedCity.subuh);
    const diff = 24 * 60 - nowTotalMinutes + subuhMins;
    const h = Math.floor(diff / 60);
    const m = diff % 60;
    return {
      name: 'Subuh (Besok)',
      time: selectedCity.subuh,
      countdown: `${h} jam ${m} mnt`,
    };
  };

  const nextPrayer = getNextPrayer();

  return (
    <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-emerald-800/40 relative overflow-hidden transition-all mb-10">
      {/* Decorative background lights */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col xl:flex-row justify-between items-stretch gap-8">
        {/* Left Side: Live Date & Clock */}
        <div className="flex flex-col justify-between space-y-6 xl:w-5/12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Clock className="w-4 h-4 animate-pulse text-emerald-400" />
              <span>Live Time & Kalender Islam</span>
            </div>

            <div className="flex items-baseline gap-4 mt-1">
              <h3 className="text-4xl sm:text-5xl font-black font-mono text-amber-300 tracking-tight">
                {timeString}
              </h3>
              <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-emerald-950 border border-emerald-800 text-emerald-400 uppercase tracking-wide">
                {selectedCity.timezone}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-3">
              <p className="text-base font-bold text-slate-200 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {dayName}, {gregorianDate}
                </span>
              </p>

              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-xl bg-slate-800/90 border border-slate-700 text-amber-300 text-xs font-bold font-serif">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{hijriDateStr}</span>
              </div>
            </div>
          </div>

          {/* City Selector */}
          <div className="flex items-center gap-3 pt-3 border-t border-slate-800/80">
            <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs text-slate-400 font-bold shrink-0">Lokasi Sholat:</span>
            <div className="relative flex-grow">
              <select
                value={selectedCity.city}
                onChange={(e) => {
                  const found = INDONESIA_CITIES_PRAYER.find((c) => c.city === e.target.value);
                  if (found) setSelectedCity(found);
                }}
                className="w-full bg-slate-800 hover:bg-slate-700/90 text-white text-xs font-bold py-2 px-3.5 pr-8 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 appearance-none cursor-pointer transition-colors"
              >
                {INDONESIA_CITIES_PRAYER.map((c) => (
                  <option key={c.city} value={c.city} className="bg-slate-900 text-white">
                    {c.city} ({c.province}) - {c.timezone}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Right Side: Prayer Schedule Cards */}
        <div className="flex flex-col justify-between space-y-4 bg-slate-950/60 p-5 sm:p-6 rounded-2xl border border-slate-800/80 xl:w-7/12">
          <div className="flex flex-wrap justify-between items-center gap-2 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-400 animate-spin-slow" />
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-200">
                Jadwal Sholat Indonesia ({selectedCity.city})
              </h4>
            </div>

            <div className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full font-bold border border-amber-500/30">
              Berikutnya: {nextPrayer.name} ({nextPrayer.time}) ~ {nextPrayer.countdown}
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {/* Subuh */}
            <div
              className={`p-3 rounded-2xl text-center border transition-all ${
                nextPrayer.name.includes('Subuh')
                  ? 'bg-emerald-600/30 border-emerald-400 text-white ring-2 ring-emerald-500/30 scale-105 shadow-lg'
                  : 'bg-slate-900/80 border-slate-800/80 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-center mb-1.5">
                <Sunrise className="w-4 h-4 text-indigo-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Subuh</span>
              <span className="text-xs sm:text-sm font-black font-mono text-emerald-300 mt-0.5 block">{selectedCity.subuh}</span>
            </div>

            {/* Terbit */}
            <div
              className={`p-3 rounded-2xl text-center border transition-all ${
                nextPrayer.name.includes('Terbit')
                  ? 'bg-emerald-600/30 border-emerald-400 text-white ring-2 ring-emerald-500/30 scale-105 shadow-lg'
                  : 'bg-slate-900/80 border-slate-800/80 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-center mb-1.5">
                <Sun className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Terbit</span>
              <span className="text-xs sm:text-sm font-black font-mono text-amber-300 mt-0.5 block">{selectedCity.terbit}</span>
            </div>

            {/* Dzuhur */}
            <div
              className={`p-3 rounded-2xl text-center border transition-all ${
                nextPrayer.name.includes('Dzuhur')
                  ? 'bg-emerald-600/30 border-emerald-400 text-white ring-2 ring-emerald-500/30 scale-105 shadow-lg'
                  : 'bg-slate-900/80 border-slate-800/80 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-center mb-1.5">
                <Sun className="w-4 h-4 text-amber-300" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Dzuhur</span>
              <span className="text-xs sm:text-sm font-black font-mono text-emerald-300 mt-0.5 block">{selectedCity.dzuhur}</span>
            </div>

            {/* Ashar */}
            <div
              className={`p-3 rounded-2xl text-center border transition-all ${
                nextPrayer.name.includes('Ashar')
                  ? 'bg-emerald-600/30 border-emerald-400 text-white ring-2 ring-emerald-500/30 scale-105 shadow-lg'
                  : 'bg-slate-900/80 border-slate-800/80 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-center mb-1.5">
                <Sun className="w-4 h-4 text-orange-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Ashar</span>
              <span className="text-xs sm:text-sm font-black font-mono text-emerald-300 mt-0.5 block">{selectedCity.ashar}</span>
            </div>

            {/* Maghrib */}
            <div
              className={`p-3 rounded-2xl text-center border transition-all ${
                nextPrayer.name.includes('Maghrib')
                  ? 'bg-emerald-600/30 border-emerald-400 text-white ring-2 ring-emerald-500/30 scale-105 shadow-lg'
                  : 'bg-slate-900/80 border-slate-800/80 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-center mb-1.5">
                <Moon className="w-4 h-4 text-rose-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Maghrib</span>
              <span className="text-xs sm:text-sm font-black font-mono text-emerald-300 mt-0.5 block">{selectedCity.maghrib}</span>
            </div>

            {/* Isya */}
            <div
              className={`p-3 rounded-2xl text-center border transition-all ${
                nextPrayer.name.includes('Isya')
                  ? 'bg-emerald-600/30 border-emerald-400 text-white ring-2 ring-emerald-500/30 scale-105 shadow-lg'
                  : 'bg-slate-900/80 border-slate-800/80 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-center mb-1.5">
                <Moon className="w-4 h-4 text-teal-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Isya</span>
              <span className="text-xs sm:text-sm font-black font-mono text-emerald-300 mt-0.5 block">{selectedCity.isya}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

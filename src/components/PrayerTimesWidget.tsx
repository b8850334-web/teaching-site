import React, { useEffect, useState } from 'react';
import { Clock, MapPin, Compass, Sun, Moon, Sunrise, Sunset, RefreshCw } from 'lucide-react';

interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

interface HijriDate {
  day: string;
  month: { en: string; ar: string };
  year: string;
}

const CITIES = [
  { name: 'Lahore', country: 'Pakistan' },
  { name: 'Karachi', country: 'Pakistan' },
  { name: 'Islamabad', country: 'Pakistan' },
  { name: 'Mecca', country: 'Saudi Arabia' },
  { name: 'Medina', country: 'Saudi Arabia' },
  { name: 'Dubai', country: 'United Arab Emirates' },
  { name: 'Riyadh', country: 'Saudi Arabia' },
  { name: 'Istanbul', country: 'Turkey' },
  { name: 'London', country: 'United Kingdom' },
  { name: 'New York', country: 'United States' },
  { name: 'Toronto', country: 'Canada' },
  { name: 'Kuala Lumpur', country: 'Malaysia' },
];

export const PrayerTimesWidget: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [timings, setTimings] = useState<PrayerTimings>({
    Fajr: '04:15',
    Sunrise: '05:35',
    Dhuhr: '12:15',
    Asr: '15:45',
    Maghrib: '19:10',
    Isha: '20:30',
  });
  const [hijriDate, setHijriDate] = useState<HijriDate>({
    day: '12',
    month: { en: 'Safar', ar: 'صفر' },
    year: '1448',
  });
  const [gregorianDate, setGregorianDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Fetch prayer timings from Aladhan API
  useEffect(() => {
    let isMounted = true;
    const fetchPrayerTimes = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(
            selectedCity.name
          )}&country=${encodeURIComponent(selectedCity.country)}&method=2`
        );
        if (!response.ok) throw new Error('API fetch failed');
        const data = await response.json();
        if (data && data.data && isMounted) {
          setTimings(data.data.timings);
          if (data.data.date?.hijri) {
            setHijriDate({
              day: data.data.date.hijri.day,
              month: {
                en: data.data.date.hijri.month.en,
                ar: data.data.date.hijri.month.ar,
              },
              year: data.data.date.hijri.year,
            });
          }
          if (data.data.date?.readable) {
            setGregorianDate(data.data.date.readable);
          }
        }
      } catch (err) {
        console.warn('Using offline prayer time defaults:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchPrayerTimes();
    return () => {
      isMounted = false;
    };
  }, [selectedCity]);

  // Prayer slots definitions with icons
  const prayerList = [
    { name: 'Fajr', time: timings.Fajr, icon: Sunrise, ar: 'الفجر' },
    { name: 'Sunrise', time: timings.Sunrise, icon: Sun, ar: 'الشروق' },
    { name: 'Dhuhr', time: timings.Dhuhr, icon: Sun, ar: 'الظهر' },
    { name: 'Asr', time: timings.Asr, icon: Sun, ar: 'العصر' },
    { name: 'Maghrib', time: timings.Maghrib, icon: Sunset, ar: 'المغرب' },
    { name: 'Isha', time: timings.Isha, icon: Moon, ar: 'العشاء' },
  ];

  return (
    <div className={`bg-gradient-to-br from-[#0D1E19] via-[#0F172A] to-[#12241C] border border-emerald-500/30 rounded-3xl p-6 shadow-2xl space-y-5 text-slate-100 ${className}`}>
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-emerald-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
            <Compass className="w-5 h-5 text-emerald-400 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-serif flex items-center gap-2">
              <span>Prayer Times (Athan)</span>
              {isLoading && <RefreshCw className="w-3.5 h-3.5 text-amber-400 animate-spin" />}
            </h3>
            <p className="text-[11px] text-emerald-400/90 font-medium">
              {hijriDate.day} {hijriDate.month.en} ({hijriDate.month.ar}) {hijriDate.year} AH
            </p>
          </div>
        </div>

        {/* City Select */}
        <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-2xl border border-emerald-500/30 text-xs shrink-0">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <select
            value={selectedCity.name}
            onChange={(e) => {
              const found = CITIES.find((c) => c.name === e.target.value);
              if (found) setSelectedCity(found);
            }}
            className="bg-transparent text-white font-bold focus:outline-none cursor-pointer text-xs"
          >
            {CITIES.map((c) => (
              <option key={c.name} value={c.name} className="bg-slate-900 text-white">
                {c.name}, {c.country}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Prayer Slots */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {prayerList.map((prayer) => {
          const IconComp = prayer.icon;
          return (
            <div
              key={prayer.name}
              className="p-3.5 rounded-2xl bg-slate-950/60 border border-emerald-500/20 text-center space-y-1 hover:border-amber-400/50 transition-colors shadow-sm"
            >
              <div className="flex items-center justify-center gap-1.5 text-emerald-400 text-xs font-bold">
                <IconComp className="w-3.5 h-3.5 text-amber-400" />
                <span>{prayer.name}</span>
              </div>
              <p className="text-lg font-black text-white tracking-wider">{prayer.time}</p>
              <span className="font-arabic text-[11px] text-slate-400 block">{prayer.ar}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

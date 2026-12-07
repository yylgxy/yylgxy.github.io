import { useEffect, useState } from 'react';
import { Cloud, CloudRain, MapPin, Moon, Sun } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/profile';
import { LiquidCard } from './LiquidCard';

interface WeatherState {
  temp: number | null;
  label: string;
  kind: 'sun' | 'cloud' | 'rain';
}

function mapWeatherCode(code: number): Omit<WeatherState, 'temp'> {
  if (code === 0 || code === 1) return { label: '晴朗通透', kind: 'sun' };
  if (code >= 51 && code <= 82) return { label: '微雨绵绵', kind: 'rain' };
  return { label: '多云微风', kind: 'cloud' };
}

export function CampusClockCard() {
  const [now, setNow] = useState(() => new Date());
  const [weather, setWeather] = useState<WeatherState>({
    temp: null,
    label: '校园日常中',
    kind: 'sun',
  });

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const { latitude, longitude } = PROFILE_CONFIG.location;
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=Asia%2FShanghai`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.current) return;
        const mapped = mapWeatherCode(Number(data.current.weather_code));
        setWeather({
          temp: Math.round(Number(data.current.temperature_2m)),
          ...mapped,
        });
      })
      .catch(() => {
        // Silently keep graceful default label when offline
      });
    return () => controller.abort();
  }, []);

  const timeParts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const dateLabel = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(now);

  const hour = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Shanghai',
      hour: 'numeric',
      hour12: false,
    }).format(now)
  );
  const isNight = hour >= 19 || hour < 6;

  return (
    <LiquidCard delay={0.12} className="h-full p-6 sm:p-7 flex flex-col justify-between">
      {/* Top Row: Location & Sky Orb */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/8 px-2.5 py-1 text-[11px] font-medium text-blue-700 ring-1 ring-blue-500/15">
            <MapPin className="h-3 w-3" />
            <span>
              {PROFILE_CONFIG.location.city} · {PROFILE_CONFIG.location.campus}
            </span>
          </div>
          <p className="mt-2.5 font-mono text-[11px] tracking-wider text-slate-400">
            {PROFILE_CONFIG.location.coordsLabel}
          </p>
        </div>

        {/* Dynamic Sky Orb */}
        <div
          aria-hidden="true"
          className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-inner ring-1 ring-white/80 ${
            isNight
              ? 'bg-gradient-to-br from-indigo-500/15 to-slate-800/15 text-indigo-600'
              : 'bg-gradient-to-br from-amber-300/35 via-sky-200/40 to-blue-300/35 text-amber-500'
          }`}
        >
          {isNight ? (
            <Moon className="h-5 w-5" />
          ) : weather.kind === 'rain' ? (
            <CloudRain className="h-5 w-5 text-sky-600" />
          ) : weather.kind === 'cloud' ? (
            <Cloud className="h-5 w-5 text-sky-600" />
          ) : (
            <Sun className="h-5 w-5" />
          )}
        </div>
      </div>

      {/* Live Digital Clock */}
      <div className="my-5 sm:my-6">
        <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 tabular-nums">
          {timeParts}
        </div>
        <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
          <span>{dateLabel} · GMT+8</span>
          <span className="inline-flex items-center gap-1 font-medium text-slate-700">
            {weather.temp !== null ? `${weather.temp}°C · ` : ''}
            {weather.label}
          </span>
        </div>
      </div>

      {/* Bottom Current Status Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 border-t border-slate-900/[0.06] pt-4">
        {PROFILE_CONFIG.currently.map((item) => (
          <div key={item.label} className="min-w-0 flex items-center justify-between sm:block">
            <div className="text-[11px] sm:text-[10px] font-medium uppercase tracking-wider text-slate-400">
              {item.label}
            </div>
            <div className="sm:mt-0.5 text-xs font-medium text-slate-700 leading-snug">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </LiquidCard>
  );
}

import { ArrowDownRight, GraduationCap, Sparkles, User } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/profile';
import { LiquidCard } from './LiquidCard';

interface HeroCardProps {
  onOpenAbout: () => void;
}

export function HeroCard({ onOpenAbout }: HeroCardProps) {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <LiquidCard
      id="overview"
      delay={0.05}
      className="h-full p-6 sm:p-9 flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle decorative glass highlight arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-sky-400/20 via-indigo-300/15 to-transparent blur-2xl"
      />

      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/[0.05] px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-900/8">
            <GraduationCap className="h-3.5 w-3.5 text-blue-600" />
            <span>{PROFILE_CONFIG.roleBadge}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/10 px-2.5 py-1 text-[11px] font-medium text-sky-700 ring-1 ring-sky-500/15">
            <Sparkles className="h-3 w-3" />
            <span>Digital Bento · 2026</span>
          </span>
        </div>

        <h1 className="mt-5 sm:mt-6 text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
          你好，我是{' '}
          <span className="bg-gradient-to-r from-slate-900 via-blue-700 to-indigo-600 bg-clip-text text-transparent">
            {PROFILE_CONFIG.name}
          </span>
          <span className="ml-2.5 inline-block font-mono text-lg sm:text-2xl font-medium text-slate-400">
            /{PROFILE_CONFIG.handle}
          </span>
        </h1>

        <p className="mt-3 text-base sm:text-lg font-medium text-slate-700">
          {PROFILE_CONFIG.headline}
        </p>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
          {PROFILE_CONFIG.bio}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onOpenAbout}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-slate-900 px-5 text-xs sm:text-sm font-medium text-white shadow-sm transition-all hover:bg-slate-800 hover:shadow-md active:scale-95 cursor-pointer"
        >
          <User className="h-4 w-4" />
          <span>关于我</span>
        </button>

        <button
          type="button"
          onClick={scrollToProjects}
          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white/85 px-5 text-xs sm:text-sm font-medium text-slate-800 ring-1 ring-slate-900/10 transition-all hover:bg-white hover:ring-slate-900/20 active:scale-95 cursor-pointer"
        >
          <span>浏览代表项目</span>
          <ArrowDownRight className="h-4 w-4 text-slate-500" />
        </button>
      </div>
    </LiquidCard>
  );
}

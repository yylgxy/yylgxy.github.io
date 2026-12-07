import { Sparkles } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/profile';
import { LiquidCard } from './LiquidCard';

export function TechStackCard() {
  const rowA = [...PROFILE_CONFIG.skills, ...PROFILE_CONFIG.skills];
  const rowB = [
    ...PROFILE_CONFIG.skills.slice().reverse(),
    ...PROFILE_CONFIG.skills.slice().reverse(),
  ];

  return (
    <LiquidCard delay={0.22} className="h-full p-6 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
          <span>技术栈与工具</span>
        </div>
        <span className="font-mono text-[10px] text-slate-400">STACK</span>
      </div>

      <div className="my-4 -mx-6 space-y-2.5 overflow-hidden">
        {/* Track 1 */}
        <div className="flex w-max animate-marquee gap-2 px-3">
          {rowA.map((skill, idx) => (
            <span
              key={`a-${skill.name}-${idx}`}
              className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs ring-1 ring-slate-900/6 whitespace-nowrap"
            >
              <span className={`h-2 w-2 rounded-full ${skill.tone}`} />
              <span>{skill.name}</span>
            </span>
          ))}
        </div>

        {/* Track 2 */}
        <div
          className="flex w-max animate-marquee gap-2 px-3"
          style={{ animationDirection: 'reverse', animationDuration: '32s' }}
        >
          {rowB.map((skill, idx) => (
            <span
              key={`b-${skill.name}-${idx}`}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900/[0.04] px-3 py-1.5 text-xs font-medium text-slate-600 ring-1 ring-slate-900/5 whitespace-nowrap"
            >
              <span className="font-mono text-[10px] text-slate-400">{skill.category}</span>
              <span>{skill.name}</span>
            </span>
          ))}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">
        注重界面微交互、响应式体验与现代前端工程化实践。
      </p>
    </LiquidCard>
  );
}

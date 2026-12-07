import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/profile';

interface NavbarProps {
  onCopyEmail: () => void;
}

const NAV_ITEMS = [
  { id: 'overview', label: '概览' },
  { id: 'projects', label: '作品' },
  { id: 'notes', label: '手记' },
  { id: 'contact', label: '联系' },
];

export function Navbar({ onCopyEmail }: NavbarProps) {
  const [activeId, setActiveId] = useState('overview');
  const [imgError, setImgError] = useState(false);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-3 sm:top-5 z-40 mx-auto w-full max-w-6xl px-3 sm:px-6"
    >
      <div className="liquid-glass-pill flex items-center justify-between gap-2 rounded-full px-2.5 py-2 sm:px-4 sm:py-2.5">
        {/* Identity */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('overview');
          }}
          className="flex min-w-0 items-center gap-2.5 rounded-full pl-0.5 pr-2 py-0.5 transition-opacity hover:opacity-85"
        >
          <div className="relative flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 text-xs font-semibold text-white shadow-sm ring-1 ring-black/5">
            {!imgError ? (
              <img
                src={PROFILE_CONFIG.avatarUrl}
                alt={PROFILE_CONFIG.name}
                className="h-full w-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <span>杨</span>
            )}
          </div>
          <div className="flex min-w-0 flex-col">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-sm font-semibold tracking-tight text-slate-900">
                {PROFILE_CONFIG.name}
              </span>
              <span className="hidden sm:inline-block font-mono text-[11px] text-slate-400">
                @{PROFILE_CONFIG.handle}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">{PROFILE_CONFIG.availability}</span>
            </div>
          </div>
        </a>

        {/* Desktop navigation pills */}
        <nav
          aria-label="页面导航"
          className="hidden md:flex items-center gap-1 rounded-full bg-slate-900/[0.04] p-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-slate-900/5"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-slate-900 px-3.5 text-xs font-medium text-white shadow-sm transition-all hover:bg-slate-800 active:scale-95 cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" />
            <span className="hidden xs:inline sm:inline">复制邮箱</span>
          </button>
          <a
            href={PROFILE_CONFIG.contact.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="访问 GitHub 主页"
            className="inline-flex h-9 w-9 sm:w-auto sm:px-3 items-center justify-center gap-1 rounded-full bg-white/80 text-xs font-medium text-slate-700 ring-1 ring-slate-900/8 transition-all hover:bg-white hover:text-slate-900 active:scale-95"
          >
            <span className="hidden sm:inline">GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Mobile quick anchor bar */}
      <nav
        aria-label="移动端快捷导航"
        className="mt-2 flex md:hidden items-center justify-center gap-1.5"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-white/90 text-slate-900 shadow-sm ring-1 ring-slate-900/8'
                  : 'bg-white/50 text-slate-500 backdrop-blur-md'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </motion.header>
  );
}

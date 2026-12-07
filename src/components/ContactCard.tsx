import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Eye,
  EyeOff,
  Github,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE_CONFIG } from '../data/profile';
import { LiquidCard } from './LiquidCard';

interface ContactCardProps {
  onCopy: (label: string, value: string) => void;
}

export function ContactCard({ onCopy }: ContactCardProps) {
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (key: 'email' | 'phone', label: string, value: string) => {
    onCopy(label, value);
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  return (
    <LiquidCard id="contact" delay={0.36} tilt={false} className="h-full p-6 sm:p-7 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Send className="h-3.5 w-3.5 text-blue-600" />
            <span>保持联系</span>
          </div>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-500/20">
            欢迎交流合作
          </span>
        </div>

        <h2 className="mt-3 text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          随时与我取得联系
        </h2>
        <p className="mt-1.5 text-sm text-slate-500">
          无论是技术探讨、校园项目协作，还是单纯打个招呼，都欢迎随时发消息给我。
        </p>
      </div>

      <div className="mt-5 space-y-2.5">
        {/* QQ Email Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/80 p-3.5 ring-1 ring-slate-900/6 transition-colors hover:bg-white">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-slate-400">QQ 邮箱</div>
              <div className="truncate font-mono text-xs sm:text-sm font-medium text-slate-800">
                {PROFILE_CONFIG.contact.email}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleCopy('email', 'QQ 邮箱', PROFILE_CONFIG.contact.email)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-slate-900 px-3 text-xs font-medium text-white transition-all hover:bg-slate-800 active:scale-95 cursor-pointer"
            >
              {copiedKey === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>已复制</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>复制</span>
                </>
              )}
            </button>
            <a
              href={`mailto:${PROFILE_CONFIG.contact.email}`}
              aria-label="发送邮件"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/5 text-slate-700 transition-colors hover:bg-slate-900/10"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Phone Row with privacy mask */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/80 p-3.5 ring-1 ring-slate-900/6 transition-colors hover:bg-white">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
              <Phone className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                <span>手机号码</span>
                <span className="rounded bg-slate-900/5 px-1.5 py-0.2 text-[9px] text-slate-500">
                  防爬虫脱敏
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={phoneRevealed ? 'full' : 'masked'}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="truncate font-mono text-xs sm:text-sm font-medium text-slate-800"
                >
                  {phoneRevealed
                    ? PROFILE_CONFIG.contact.phoneFormatted
                    : PROFILE_CONFIG.contact.phoneMasked}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPhoneRevealed((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1 rounded-xl bg-slate-900/5 px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-900/10 active:scale-95 cursor-pointer"
            >
              {phoneRevealed ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>隐藏</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>显示</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleCopy('phone', '手机号码', PROFILE_CONFIG.contact.phoneRaw)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-slate-900 px-3 text-xs font-medium text-white transition-all hover:bg-slate-800 active:scale-95 cursor-pointer"
            >
              {copiedKey === 'phone' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>已复制</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>复制</span>
                </>
              )}
            </button>
            {phoneRevealed && (
              <a
                href={`tel:${PROFILE_CONFIG.contact.phoneRaw}`}
                aria-label="拨打电话"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-700 transition-colors hover:bg-emerald-500/20"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* GitHub Row */}
        <a
          href={PROFILE_CONFIG.contact.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="group/gh flex items-center justify-between rounded-2xl bg-slate-900/[0.035] p-3.5 ring-1 ring-slate-900/6 transition-all hover:bg-white hover:shadow-xs"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Github className="h-4 w-4" />
            </div>
            <div>
              <div className="text-[11px] font-medium text-slate-400">GitHub</div>
              <div className="font-mono text-xs sm:text-sm font-medium text-slate-800">
                {PROFILE_CONFIG.contact.githubLabel}
              </div>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5 group-hover/gh:text-slate-900" />
        </a>
      </div>
    </LiquidCard>
  );
}

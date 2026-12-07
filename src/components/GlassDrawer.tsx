import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Calendar, CheckCircle2, Clock, Github, User, X } from 'lucide-react';
import { NoteItem, PROFILE_CONFIG, ProjectItem } from '../data/profile';

export type DrawerPayload =
  | { type: 'about' }
  | { type: 'project'; data: ProjectItem }
  | { type: 'note'; data: NoteItem }
  | null;

interface GlassDrawerProps {
  payload: DrawerPayload;
  onClose: () => void;
}

export function GlassDrawer({ payload, onClose }: GlassDrawerProps) {
  useEffect(() => {
    if (!payload) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [payload, onClose]);

  return (
    <AnimatePresence>
      {payload && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/25 backdrop-blur-md"
          />

          {/* Monet Frosted Glass Panel: bottom sheet on mobile, centered modal on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative z-10 flex max-h-[88dvh] w-full sm:max-w-2xl flex-col overflow-hidden rounded-t-[30px] sm:rounded-[32px] bg-white/88 backdrop-blur-2xl shadow-[0_24px_80px_-16px_rgba(15,23,42,0.28)] ring-1 ring-white/90"
          >
            {/* Mobile Drag Handle Indicator */}
            <div className="flex sm:hidden justify-center pt-3 pb-1">
              <span className="h-1.5 w-11 rounded-full bg-slate-900/15" />
            </div>

            {/* Sticky Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-900/[0.06] px-6 py-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                {payload.type === 'about' && (
                  <>
                    <User className="h-3.5 w-3.5 text-blue-600" />
                    <span>关于 {PROFILE_CONFIG.name}</span>
                  </>
                )}
                {payload.type === 'project' && (
                  <>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        background: `linear-gradient(135deg, ${payload.data.accentFrom}, ${payload.data.accentTo})`,
                      }}
                    />
                    <span>{payload.data.tag} · {payload.data.year}</span>
                  </>
                )}
                {payload.type === 'note' && (
                  <>
                    <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
                    <span>{payload.data.category}</span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="关闭弹窗"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/6 text-slate-600 transition-colors hover:bg-slate-900/12 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
              {payload.type === 'about' && (
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-700">
                    {PROFILE_CONFIG.roleBadge}
                  </div>
                  <h3 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                    {PROFILE_CONFIG.name} ·{' '}
                    <span className="font-mono text-slate-400">@{PROFILE_CONFIG.handle}</span>
                  </h3>
                  <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
                    {PROFILE_CONFIG.aboutParagraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                  <div className="mt-6 rounded-2xl bg-slate-900/[0.035] p-4 ring-1 ring-slate-900/5">
                    <div className="text-xs font-medium text-slate-500">如何自定义此站点内容？</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      只需编辑仓库中的 <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-800 ring-1 ring-slate-900/8">src/data/profile.ts</code>，即可随时更新你的个人简介、代表项目、学习手记与联系方式。
                    </p>
                  </div>
                </div>
              )}

              {payload.type === 'project' && (
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-900/6 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {payload.data.status}
                    </span>
                    {payload.data.isTemplate && (
                      <span className="rounded-full bg-amber-500/12 px-2.5 py-1 text-xs font-medium text-amber-700">
                        示例占位 · 待替换为真实项目
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
                    {payload.data.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-500">
                    {payload.data.subtitle}
                  </p>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                    {payload.data.summary}
                  </p>

                  <div className="mt-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      核心亮点
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {payload.data.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {payload.data.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-slate-900/[0.045] px-3 py-1 font-mono text-xs text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(payload.data.repoUrl || payload.data.demoUrl) && (
                    <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-900/[0.06] pt-5">
                      {payload.data.repoUrl && (
                        <a
                          href={payload.data.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center gap-2 rounded-full bg-slate-900 px-4 text-xs font-medium text-white transition-all hover:bg-slate-800"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>查看 GitHub 仓库</span>
                        </a>
                      )}
                      {payload.data.demoUrl && (
                        <a
                          href={payload.data.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-medium text-slate-800 ring-1 ring-slate-900/10 transition-all hover:bg-slate-50"
                        >
                          <span>访问在线页面</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}

              {payload.type === 'note' && (
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {payload.data.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {payload.data.readTime} read
                    </span>
                    {payload.data.isTemplate && (
                      <span className="rounded-full bg-amber-500/12 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
                        随笔示例
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl sm:text-2xl font-semibold leading-snug tracking-tight text-slate-900">
                    {payload.data.title}
                  </h3>

                  <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
                    {payload.data.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

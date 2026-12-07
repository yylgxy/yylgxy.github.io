import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { PROFILE_CONFIG, ProjectItem } from '../data/profile';
import { LiquidCard } from './LiquidCard';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [featured, ...others] = PROFILE_CONFIG.projects;

  return (
    <section id="projects" className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <FolderGit2 className="h-4 w-4 text-blue-600" />
          <h2 className="text-sm font-semibold tracking-tight text-slate-800">
            精选项目 · Projects
          </h2>
        </div>
        <span className="text-xs text-slate-400">点击卡片查看详情</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* Flagship Card */}
        {featured && (
          <LiquidCard
            delay={0.18}
            onClick={() => onSelectProject(featured)}
            className="md:col-span-2 p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-500/10 px-2.5 py-1 text-[11px] font-medium text-blue-700">
                    {featured.tag}
                  </span>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                    {featured.status}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">{featured.year}</span>
                </div>

                <h3 className="mt-3.5 text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
                  {featured.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  {featured.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {featured.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  {featured.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-900/[0.045] px-2.5 py-1 font-mono text-[11px] text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Miniature Porcelain Glass UI Preview Artwork */}
              <div className="lg:col-span-5">
                <div
                  className="relative overflow-hidden rounded-2xl p-4 ring-1 ring-slate-900/8 shadow-inner"
                  style={{
                    background: `linear-gradient(135deg, ${featured.accentFrom}1c, ${featured.accentTo}18)`,
                  }}
                >
                  <div className="flex items-center justify-between pb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="rounded-full bg-white/80 px-2 py-0.5 font-mono text-[10px] text-slate-500">
                      yylgxy.github.io
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2 h-16 rounded-xl bg-white/85 p-2.5 shadow-xs ring-1 ring-white">
                      <div className="h-2 w-12 rounded-full bg-slate-800/80" />
                      <div className="mt-2 h-1.5 w-20 rounded-full bg-slate-300" />
                      <div className="mt-1.5 h-1.5 w-14 rounded-full bg-slate-200" />
                    </div>
                    <div className="h-16 rounded-xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 p-2.5 ring-1 ring-white/80">
                      <div className="h-4 w-4 rounded-lg bg-white/90" />
                      <div className="mt-3 h-1.5 w-8 rounded-full bg-slate-700/40" />
                    </div>
                    <div className="h-10 rounded-xl bg-white/75 ring-1 ring-white" />
                    <div className="col-span-2 h-10 rounded-xl bg-white/85 px-2.5 flex items-center justify-between ring-1 ring-white">
                      <span className="h-1.5 w-16 rounded-full bg-blue-500/60" />
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </LiquidCard>
        )}

        {/* Secondary Project Cards */}
        {others.map((project, index) => (
          <LiquidCard
            key={project.id}
            delay={0.24 + index * 0.06}
            onClick={() => onSelectProject(project)}
            className="p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-xl text-white shadow-xs"
                    style={{
                      background: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})`,
                    }}
                  >
                    <Layers className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-medium text-slate-400">
                      {project.tag} · {project.year}
                    </div>
                  </div>
                </div>

                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900" />
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500">{project.subtitle}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 line-clamp-3">
                {project.summary}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/[0.06] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-slate-900/[0.045] px-2.5 py-0.5 font-mono text-[10px] text-slate-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="text-[11px] font-medium text-slate-400">{project.status}</span>
            </div>
          </LiquidCard>
        ))}
      </div>
    </section>
  );
}

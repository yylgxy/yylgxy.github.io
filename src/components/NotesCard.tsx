import { ArrowRight, BookOpen } from 'lucide-react';
import { NoteItem, PROFILE_CONFIG } from '../data/profile';
import { LiquidCard } from './LiquidCard';

interface NotesCardProps {
  onSelectNote: (note: NoteItem) => void;
}

export function NotesCard({ onSelectNote }: NotesCardProps) {
  return (
    <LiquidCard id="notes" delay={0.32} tilt={false} className="h-full p-6 sm:p-7 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
            <span>手记与思考</span>
          </div>
          <span className="font-mono text-[10px] text-slate-400">WRITING</span>
        </div>

        <h2 className="mt-3 text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          文字与日常片段
        </h2>
        <p className="mt-1.5 text-sm text-slate-500">
          记录设计思路、校园日常与前端探索笔记，点击任意一篇展开阅读。
        </p>
      </div>

      <div className="mt-5 divide-y divide-slate-900/[0.06]">
        {PROFILE_CONFIG.notes.map((note) => (
          <button
            key={note.id}
            type="button"
            onClick={() => onSelectNote(note)}
            className="group/note flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors hover:bg-white/50 -mx-2 px-2 rounded-xl cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span className="font-medium text-indigo-600">{note.category}</span>
                <span>·</span>
                <span className="font-mono">{note.date}</span>
                <span>·</span>
                <span>{note.readTime}</span>
              </div>
              <h3 className="mt-1 truncate text-sm font-semibold text-slate-800 group-hover/note:text-blue-700 transition-colors">
                {note.title}
              </h3>
              <p className="mt-0.5 truncate text-xs text-slate-500">{note.excerpt}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-all group-hover/note:translate-x-1 group-hover/note:text-slate-800" />
          </button>
        ))}
      </div>
    </LiquidCard>
  );
}

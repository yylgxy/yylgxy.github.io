import { useCallback, useRef, useState } from 'react';
import { AmbientSoundCard } from './components/AmbientSoundCard';
import { CampusClockCard } from './components/CampusClockCard';
import { ContactCard } from './components/ContactCard';
import { CopyToast } from './components/CopyToast';
import { DrawerPayload, GlassDrawer } from './components/GlassDrawer';
import { HeroCard } from './components/HeroCard';
import { Navbar } from './components/Navbar';
import { NotesCard } from './components/NotesCard';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackCard } from './components/TechStackCard';
import { PROFILE_CONFIG } from './data/profile';

export function App() {
  const [drawer, setDrawer] = useState<DrawerPayload>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2400);
  }, []);

  const copyToClipboard = useCallback(
    async (label: string, value: string) => {
      try {
        await navigator.clipboard.writeText(value);
        showToast(`已复制 ${label}：${value}`);
      } catch {
        // Fallback for restricted clipboard contexts
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`已复制 ${label}：${value}`);
      }
    },
    [showToast]
  );

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-[#f6f7fb] text-slate-900">
      {/* Porcelain Ambient Mesh Background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="porcelain-grid absolute inset-0" />
        <div className="animate-orb-1 absolute -top-28 -left-24 h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] rounded-full bg-sky-300/30 blur-[90px]" />
        <div className="animate-orb-2 absolute top-[22%] -right-24 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full bg-indigo-200/35 blur-[95px]" />
        <div className="animate-orb-1 absolute -bottom-32 left-[24%] h-[360px] w-[360px] sm:h-[500px] sm:w-[500px] rounded-full bg-emerald-200/25 blur-[95px]" />
      </div>

      {/* Floating Glass Navbar */}
      <Navbar
        onCopyEmail={() => copyToClipboard('QQ 邮箱', PROFILE_CONFIG.contact.email)}
      />

      {/* Main Bento Grid */}
      <main className="relative z-10 mx-auto max-w-6xl px-3 sm:px-6 pt-5 sm:pt-8 pb-16 sm:pb-24 space-y-5 sm:space-y-6">
        {/* Row 1: Hero Identity + Live Campus Clock */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          <div className="lg:col-span-7">
            <HeroCard onOpenAbout={() => setDrawer({ type: 'about' })} />
          </div>
          <div className="lg:col-span-5">
            <CampusClockCard />
          </div>
        </section>

        {/* Row 2: Tech Stack + Ambient Focus Sound */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          <div className="lg:col-span-7">
            <TechStackCard />
          </div>
          <div className="lg:col-span-5">
            <AmbientSoundCard />
          </div>
        </section>

        {/* Row 3: Projects Bento Section */}
        <ProjectsSection
          onSelectProject={(project) => setDrawer({ type: 'project', data: project })}
        />

        {/* Row 4: Writing Notes + Contact */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          <div className="lg:col-span-6">
            <NotesCard onSelectNote={(note) => setDrawer({ type: 'note', data: note })} />
          </div>
          <div className="lg:col-span-6">
            <ContactCard onCopy={copyToClipboard} />
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 px-2 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {PROFILE_CONFIG.name} ({PROFILE_CONFIG.handle}) ·{' '}
            {PROFILE_CONFIG.location.campus}
          </p>
          <p className="font-mono text-[11px]">
            Built with Porcelain Liquid Glass · Mobile Ready
          </p>
        </footer>
      </main>

      {/* Monet Frosted Glass Detail Drawer / Bottom Sheet */}
      <GlassDrawer payload={drawer} onClose={() => setDrawer(null)} />

      {/* Dynamic Island Copy Toast */}
      <CopyToast message={toastMsg} />
    </div>
  );
}

export default App;

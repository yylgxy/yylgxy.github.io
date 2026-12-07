import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface CopyToastProps {
  message: string | null;
}

export function CopyToast({ message }: CopyToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 pb-[env(safe-area-inset-bottom)]"
        >
          <div className="flex items-center gap-2 rounded-full bg-slate-900/92 px-4 py-2.5 text-xs font-medium text-white shadow-xl backdrop-blur-xl ring-1 ring-white/15">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="whitespace-nowrap">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

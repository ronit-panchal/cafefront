import { AnimatePresence, motion } from 'framer-motion';
import { CircleCheckBig, X } from 'lucide-react';
import type { ReactNode } from 'react';

type BookingModalProps = {
  isOpen: boolean;
  title: string;
  message: string;
  summary?: ReactNode;
  onClose: () => void;
};

export function BookingModal({ isOpen, title, message, summary, onClose }: BookingModalProps) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-6 backdrop-blur-md sm:py-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="glass-panel relative w-full max-w-xl overflow-hidden p-6 sm:p-8"
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.35 }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full border border-white/10 p-2 text-muted transition hover:border-accent/50 hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
              <CircleCheckBig className="h-7 w-7" />
            </div>
            <h3 className="pr-10 font-display text-[2.2rem] leading-tight text-ink sm:text-4xl">{title}</h3>
            <p className="mt-4 body-copy">{message}</p>
            {summary ? <div className="mt-6 rounded-3xl border border-line bg-white/5 p-5">{summary}</div> : null}
            <button
              type="button"
              onClick={onClose}
              className="mt-8 w-full rounded-full bg-gradient-to-r from-accent to-[#9e7841] px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#1a140d] sm:w-auto"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

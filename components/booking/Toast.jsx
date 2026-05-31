"use client";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] glass-strong card-border rounded-2xl px-5 py-3.5 flex items-center gap-3 shadow-[0_20px_60px_-20px_rgba(168,85,247,0.6)]"
        >
          <CheckCircle2 className="h-5 w-5 text-brand-cyan" />
          <span className="text-sm">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, Code2, FlaskConical, Briefcase, X, Sparkles } from "lucide-react";

const KEY = "lektech.intent.v1";

const intents = [
  {
    id: "learn",
    icon: GraduationCap,
    label: "Learn",
    desc: "Master a skill from scratch.",
    targets: ["education", "internship"],
    color: "from-brand-blue to-brand-cyan",
  },
  {
    id: "build",
    icon: Code2,
    label: "Build",
    desc: "Get a website or app built.",
    targets: ["development"],
    color: "from-brand-purple to-brand-pink",
  },
  {
    id: "project",
    icon: FlaskConical,
    label: "Get a Project",
    desc: "Mini, main, or paper-grade.",
    targets: ["research", "marketplace"],
    color: "from-brand-cyan to-brand-purple",
  },
  {
    id: "hire",
    icon: Briefcase,
    label: "Hire Services",
    desc: "Design, dev, branding.",
    targets: ["design", "portfolio"],
    color: "from-brand-orange to-brand-pink",
  },
];

export function getStoredIntent() {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
}

export default function PersonalizationModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!getStoredIntent()) setOpen(true);
    }, 1400);
    return () => clearTimeout(t);
  }, []);

  const choose = (intent) => {
    const stored = { id: intent.id, targets: intent.targets, at: Date.now() };
    localStorage.setItem(KEY, JSON.stringify(stored));
    window.dispatchEvent(new CustomEvent("lektech:intent", { detail: stored }));
    setOpen(false);
    // smooth scroll to first relevant target
    const target = document.getElementById(intent.targets[0]);
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
    }
  };

  const dismiss = () => {
    localStorage.setItem(KEY, JSON.stringify({ id: "skip", at: Date.now() }));
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"
            onClick={dismiss}
          />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative w-full max-w-2xl glass-strong card-border rounded-3xl p-6 md:p-10"
          >
            <button
              onClick={dismiss}
              className="absolute top-4 right-4 h-9 w-9 rounded-full glass flex items-center justify-center hover:bg-white/10 transition"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-white/80">
              <Sparkles className="h-3.5 w-3.5 text-brand-orange" />
              Personalize your journey
            </div>

            <h3 className="font-display text-3xl md:text-5xl mt-4 leading-tight">
              What do you want <span className="gradient-text">to do?</span>
            </h3>
            <p className="text-white/65 mt-3 max-w-md">
              Pick one — we'll highlight the parts of LekTech that matter to you.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              {intents.map((it, i) => (
                <motion.button
                  key={it.id}
                  type="button"
                  onClick={() => choose(it)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className="text-left group relative overflow-hidden rounded-2xl glass card-border p-4 md:p-5 hover:bg-white/5 transition focus:outline-none focus:ring-2 focus:ring-brand-purple/50"
                >
                  <div className={`absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${it.color} opacity-20 blur-3xl group-hover:opacity-40 transition`} />
                  <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${it.color} flex items-center justify-center`}>
                    <it.icon className="h-5 w-5 text-white" />
                  </div>
                  <p className="font-display text-lg md:text-xl mt-4">{it.label}</p>
                  <p className="text-xs text-white/55 mt-1">{it.desc}</p>
                </motion.button>
              ))}
            </div>

            <button
              onClick={dismiss}
              className="mt-6 text-xs text-white/45 hover:text-white transition"
            >
              I'll explore on my own →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, Send, Sparkles, X, Bot, ArrowDown } from "lucide-react";

const SUGGESTIONS = [
  "I want to learn web development",
  "Which internship is best for me?",
  "I need a project",
  "Recommend a course",
];

function scrollToTarget(target) {
  const el = document.getElementById(target);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function LekBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hey 👋 I'm LekBot. Tell me what you want to do — learn, build, get a project, or hire — and I'll guide you.",
      actions: [
        { type: "scroll", target: "career", label: "Build my path" },
        { type: "scroll", target: "internship", label: "See internships" },
      ],
      followups: SUGGESTIONS,
    },
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, busy]);

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || busy) return;
    setInput("");
    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setBusy(true);

    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await r.json();
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: data.reply || "Hmm, I didn't catch that. Try again?",
          actions: data.actions || [],
          followups: data.followups || [],
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: "Network error — please try again in a moment.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 z-[55] h-14 w-14 rounded-full bg-gradient-to-br from-brand-blue via-brand-purple to-brand-orange shadow-[0_20px_60px_-10px_rgba(168,85,247,0.7)] flex items-center justify-center group"
        aria-label="Open LekBot"
      >
        <span className="absolute inset-0 rounded-full animate-pulseGlow bg-brand-purple/30 blur-xl" />
        <span className="relative flex items-center justify-center">
          <AnimatePresence mode="wait">
            {open ? (
              <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <X className="h-6 w-6 text-white" />
              </motion.span>
            ) : (
              <motion.span key="b" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                <MessageSquare className="h-6 w-6 text-white" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed bottom-24 right-5 z-[55] w-[calc(100%-2.5rem)] sm:w-[400px] md:w-[440px] h-[min(620px,80vh)] glass-strong card-border rounded-3xl flex flex-col overflow-hidden shadow-[0_30px_80px_-20px_rgba(168,85,247,0.6)]"
          >
            {/* header */}
            <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3 relative">
              <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-brand-blue via-brand-purple to-brand-orange flex items-center justify-center">
                <Bot className="h-4 w-4 text-white" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-brand-cyan ring-2 ring-ink-900 animate-pulseGlow" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-base leading-tight">LekBot</p>
                <p className="text-[11px] text-white/55">Your guide across LekTech</p>
              </div>
              <span className="text-[10px] glass rounded-full px-2 py-1 text-white/70">
                <Sparkles className="h-3 w-3 inline mr-1 -mt-0.5 text-brand-orange" />
                AI
              </span>
            </div>

            {/* messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((m, i) => (
                <Message key={i} m={m} onQuick={send} />
              ))}
              {busy && <Typing />}
            </div>

            {/* input */}
            <div className="border-t border-white/10 p-3">
              <div className="flex items-end gap-2">
                <textarea
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKey}
                  placeholder="Ask anything — courses, tiers, projects..."
                  className="flex-1 resize-none bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-brand-purple/60 focus:ring-2 focus:ring-brand-purple/30 transition max-h-32"
                />
                <button
                  onClick={() => send()}
                  disabled={busy || !input.trim()}
                  className="h-11 w-11 rounded-2xl bg-gradient-to-br from-brand-blue via-brand-purple to-brand-orange flex items-center justify-center disabled:opacity-50 transition shadow-[0_0_30px_-10px_rgba(168,85,247,0.6)]"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4 text-white" />
                </button>
              </div>
              <p className="text-[10px] text-white/40 mt-2 text-center">
                LekBot uses AI — verify recommendations.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Message({ m, onQuick }) {
  const isUser = m.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${isUser ? "bg-gradient-to-br from-brand-blue/30 to-brand-purple/30 border border-white/10" : "bg-white/[0.05] border border-white/10"}`}>
        <p className="whitespace-pre-wrap">{m.content}</p>
        {!!m.actions?.length && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {m.actions.map((a, i) => (
              <button
                key={i}
                onClick={() => scrollToTarget(a.target)}
                className="text-[11px] rounded-full px-2.5 py-1 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange text-white shadow-[0_0_24px_-10px_rgba(168,85,247,0.6)] hover:shadow-[0_0_32px_-5px_rgba(168,85,247,0.9)] transition inline-flex items-center gap-1"
              >
                {a.label}
                <ArrowDown className="h-3 w-3" />
              </button>
            ))}
          </div>
        )}
        {!!m.followups?.length && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {m.followups.map((f, i) => (
              <button
                key={i}
                onClick={() => onQuick?.(f)}
                className="text-[11px] rounded-full px-2.5 py-1 glass hover:bg-white/10 transition"
              >
                {f}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex justify-start">
      <div className="bg-white/[0.05] border border-white/10 rounded-2xl px-4 py-3 inline-flex gap-1.5">
        {[0, 0.15, 0.3].map((d, i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-white/70"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: d }}
          />
        ))}
      </div>
    </div>
  );
}

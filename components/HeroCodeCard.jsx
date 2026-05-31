"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const SNIPPETS = [
  [
    { t: "comment", v: "// 30-second roadmap" },
    { t: "kw", v: "const ", c: "" }, { t: "var", v: "path " }, { t: "op", v: "= " },
    { t: "fn", v: "await lektech.", c: "" }, { t: "method", v: "recommend", c: "" }, { t: "p", v: "({" },
    { t: "br", v: "" },
    { t: "indent", v: "  " }, { t: "key", v: "goal" }, { t: "p", v: ": " }, { t: "str", v: "\"build\"," },
    { t: "br", v: "" },
    { t: "indent", v: "  " }, { t: "key", v: "level" }, { t: "p", v: ": " }, { t: "str", v: "\"beginner\"" },
    { t: "br", v: "" },
    { t: "p", v: "});" },
  ],
  [
    { t: "comment", v: "// ship a real internship" },
    { t: "kw", v: "POST " }, { t: "str", v: "/api/applications" },
    { t: "br", v: "" },
    { t: "key", v: "tier" }, { t: "p", v: ": " }, { t: "str", v: "\"Tier 2\"" }, { t: "p", v: "," },
    { t: "br", v: "" },
    { t: "key", v: "domain" }, { t: "p", v: ": " }, { t: "str", v: "\"MERN\"" },
    { t: "br", v: "" },
    { t: "comment", v: "// → mentor in 48h ✓" },
  ],
  [
    { t: "comment", v: "// pick your path" },
    { t: "kw", v: "if " }, { t: "p", v: "(" }, { t: "var", v: "you" }, { t: "p", v: "." },
    { t: "method", v: "want" }, { t: "p", v: "(" }, { t: "str", v: "\"to build\"" }, { t: "p", v: ")) {" },
    { t: "br", v: "" },
    { t: "indent", v: "  " }, { t: "kw", v: "return " }, { t: "method", v: "lektech", c: "" }, { t: "p", v: "();" },
    { t: "br", v: "" },
    { t: "p", v: "}" },
  ],
];

const COLORS = {
  comment: "text-white/35",
  kw: "text-[#c084fc]",       // brand-purple-ish
  fn: "text-[#60a5fa]",       // brand-blue
  method: "text-[#22d3ee]",   // brand-cyan
  var: "text-white",
  key: "text-[#f97316]",      // brand-orange
  str: "text-[#34d399]",      // emerald (string)
  op: "text-white/60",
  p: "text-white/70",
  indent: "text-white/40",
};

function flatten(snippet) {
  // Convert tokens into a flat per-character stream so we can typewriter.
  const out = [];
  snippet.forEach((tok) => {
    const text = tok.v ?? "";
    if (tok.t === "br") {
      out.push({ type: "br" });
    } else {
      [...text].forEach((ch) =>
        out.push({ type: "ch", ch, cls: COLORS[tok.t] || "text-white" })
      );
    }
  });
  return out;
}

export default function HeroCodeCard() {
  const [snippetIdx, setSnippetIdx] = useState(0);
  const [tokenIdx, setTokenIdx] = useState(0);

  const tokens = flatten(SNIPPETS[snippetIdx]);

  // typewriter
  useEffect(() => {
    if (tokenIdx >= tokens.length) {
      const t = setTimeout(() => {
        setSnippetIdx((i) => (i + 1) % SNIPPETS.length);
        setTokenIdx(0);
      }, 2200);
      return () => clearTimeout(t);
    }
    const isBr = tokens[tokenIdx]?.type === "br";
    const delay = isBr ? 80 : 26 + Math.random() * 32;
    const t = setTimeout(() => setTokenIdx((i) => i + 1), delay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tokenIdx, snippetIdx]);

  // Mouse parallax (subtle)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.5 });
  const tx = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const ty = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const rx = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const ry = useTransform(sx, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const visible = tokens.slice(0, tokenIdx);

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, y: 30, rotate: -3 }}
      animate={{ opacity: 1, y: 0, rotate: -3 }}
      transition={{ delay: 0.6, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      style={{
        x: tx,
        y: ty,
        rotateX: rx,
        rotateY: ry,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      className="hidden lg:block absolute right-6 xl:right-10 top-32 w-[360px] xl:w-[400px] z-[5] pointer-events-none animate-floaty"
    >
      <div className="relative rounded-2xl glass-strong card-border overflow-hidden shadow-[0_30px_80px_-20px_rgba(168,85,247,0.55)]">
        {/* glow halo */}
        <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-brand-blue/30 via-brand-purple/30 to-brand-orange/30 blur-3xl opacity-60 -z-10" />

        {/* terminal chrome */}
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          <span className="ml-3 text-[10px] uppercase tracking-[0.25em] text-white/45">
            ~/lektech/path.ts
          </span>
        </div>

        {/* code body */}
        <div className="p-4 font-mono text-[12.5px] leading-[1.7] min-h-[170px]">
          {visible.map((t, i) =>
            t.type === "br" ? (
              <br key={i} />
            ) : (
              <span key={i} className={t.cls}>
                {t.ch}
              </span>
            )
          )}
          <span className="inline-block w-[7px] h-[14px] -mb-0.5 ml-0.5 bg-white/80 align-middle animate-pulseGlow" />
        </div>
      </div>
    </motion.div>
  );
}

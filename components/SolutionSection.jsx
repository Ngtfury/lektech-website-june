"use client";
import { motion } from "framer-motion";

export default function SolutionSection() {
  return (
    <section className="section py-32 md:py-44 border-y border-white/5">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=70)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage:
            "radial-gradient(ellipse at center, #000 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, #000 20%, transparent 75%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
      <div className="container-x relative text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          02 — The Reveal
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-8 inline-flex items-center gap-3"
        >
          <div className="relative h-16 w-16 rounded-2xl bg-gradient-to-br from-brand-blue via-brand-purple to-brand-orange shadow-[0_0_80px_-10px_rgba(168,85,247,0.8)]">
            <div className="absolute inset-[3px] rounded-[14px] bg-ink-950 flex items-center justify-center">
              <span className="font-display font-bold text-2xl gradient-text">L</span>
            </div>
          </div>
          <span className="font-display text-4xl md:text-5xl font-semibold tracking-tight">
            LekTech
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="h-display mt-10 text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl mx-auto"
        >
          One ecosystem.{" "}
          <span className="gradient-text">Every step of your journey.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 max-w-2xl mx-auto text-white/65 text-lg"
        >
          Learn. Build. Research. Ship. From first course to first paycheck —
          LekTech is the infrastructure behind your career.
        </motion.p>

        {/* subtle animated line */}
        <div className="relative mt-16 h-px max-w-3xl mx-auto">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            style={{ transformOrigin: "center" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}

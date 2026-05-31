"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Compass, Ghost } from "lucide-react";

const pains = [
  {
    icon: AlertTriangle,
    title: "Overwhelming noise.",
    desc: "Thousands of tutorials, zero clarity. You bounce between courses, never finishing.",
  },
  {
    icon: Ghost,
    title: "No real experience.",
    desc: "Certificates don't ship products. Recruiters ask for what you've built — not watched.",
  },
  {
    icon: Compass,
    title: "No clear path.",
    desc: "You know the destination. You just don't know the next step. Nobody told you.",
  },
];

export default function ProblemSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="section py-32 md:py-40">
      <div className="container-x relative">
        <motion.p style={{ y }} className="eyebrow">01 — The Problem</motion.p>
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="h-display mt-4 text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl"
        >
          Learning tech today feels like{" "}
          <span className="text-white/40">running</span>{" "}
          <span className="gradient-text">without a map.</span>
        </motion.h2>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {pains.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass rounded-3xl p-7 relative card-border overflow-hidden group"
            >
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-brand-orange/20 blur-3xl opacity-0 group-hover:opacity-100 transition" />
              <p.icon className="h-7 w-7 text-brand-orange" />
              <h3 className="mt-5 text-2xl font-display font-semibold">{p.title}</h3>
              <p className="mt-2 text-white/60 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

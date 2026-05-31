"use client";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Compass } from "lucide-react";
import { useEffect, useRef } from "react";
import Particles from "@/components/ui/Particles";
import GlowBackground from "@/components/ui/GlowBackground";
import MagneticButton from "@/components/ui/MagneticButton";
import BackgroundVideo from "@/components/ui/BackgroundVideo";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import HeroCodeCard from "@/components/HeroCodeCard";

// Per-word reveal data for the cinematic headline.
const HEADLINE = [
  { text: "You", grad: false },
  { text: "don't", grad: false },
  { text: "just", grad: false },
  { text: "learn", grad: true },
  { text: "technology.", grad: false, lineBreak: true },
  { text: "You", grad: false },
  { text: "build", grad: true },
  { text: "the", grad: true },
  { text: "future.", grad: true, underline: true },
];

const wordVar = {
  hidden: { y: "115%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.85, ease: [0.2, 0.8, 0.2, 1] },
  },
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  // Mouse parallax for foreground glow halos behind CTAs / pill.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 50, damping: 20 });
  const smy = useSpring(my, { stiffness: 50, damping: 20 });
  const px = useTransform(smx, [-0.5, 0.5], [-20, 20]);
  const py = useTransform(smy, [-0.5, 0.5], [-12, 12]);

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section ref={ref} className="section min-h-[100svh] pt-28 md:pt-36 noise">
      <BackgroundVideo
        src="https://videos.pexels.com/video-files/3163534/3163534-hd_1920_1080_30fps.mp4"
        poster="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=70"
        overlay="linear-gradient(180deg, rgba(5,6,10,0.55), rgba(5,6,10,0.85) 60%, rgba(5,6,10,0.95))"
      />
      <GlowBackground />
      <Particles density={80} />

      {/* Cinematic vignette top + bottom */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent z-[2]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 via-ink-950/80 to-transparent z-[2]" />

      {/* Floating code terminal — premium decorative element */}
      <HeroCodeCard />

      <motion.div style={{ y, scale, opacity }} className="container-x relative z-10">
        {/* Eyebrow pill with mouse-parallax glow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-white/80"
        >
          <motion.span
            aria-hidden
            style={{ x: px, y: py }}
            className="absolute -inset-2 rounded-full bg-gradient-to-r from-brand-blue/30 via-brand-purple/30 to-brand-orange/30 blur-xl -z-10"
          />
          <Sparkles className="h-3.5 w-3.5 text-brand-orange animate-pulseGlow" />
          IT Services · EdTech · Internships
        </motion.div>

        {/* Headline — word-by-word cinematic reveal */}
        <motion.h1
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
          }}
          className="h-display mt-6 text-[44px] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[84px] max-w-5xl"
        >
          {HEADLINE.map((w, i) => (
            <span key={i} className="inline-block">
              {w.lineBreak && <br className="hidden md:block" />}
              <span className="inline-block overflow-hidden align-baseline pb-1">
                <motion.span
                  variants={wordVar}
                  className={`inline-block will-change-transform ${w.grad ? "gradient-text" : ""}`}
                >
                  {w.underline ? (
                    <span className="relative inline-block">
                      {w.text}
                      <motion.span
                        aria-hidden
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1.05, duration: 0.9, ease: "easeOut" }}
                        style={{ transformOrigin: "left" }}
                        className="absolute left-0 -bottom-2 h-[3px] w-full rounded-full bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange"
                      />
                    </span>
                  ) : (
                    w.text
                  )}
                </motion.span>
              </span>
              {i < HEADLINE.length - 1 && !HEADLINE[i + 1].lineBreak && "\u00A0"}
            </span>
          ))}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-6 max-w-2xl text-white/70 text-lg md:text-xl"
        >
          An ecosystem for builders. Learn cyber, cloud, MERN, data & networking.
          Ship real products. Publish research. Launch brands. All from one place.
        </motion.p>

        {/* CTAs with glow halo + magnetic + hover scale */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <div className="relative group">
            <span
              aria-hidden
              className="absolute -inset-1 rounded-full bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange opacity-60 blur-xl transition-opacity duration-300 group-hover:opacity-100"
            />
            <MagneticButton
              as="a"
              href="/internship"
              data-magnetic
              className="btn-primary relative transition-transform duration-300 hover:scale-[1.04]"
            >
              Start Your Journey <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
          <MagneticButton
            as="a"
            href="#ecosystem"
            data-magnetic
            className="btn-ghost transition-transform duration-300 hover:scale-[1.04]"
          >
            <Compass className="h-4 w-4" /> Explore Programs
          </MagneticButton>
        </motion.div>

        {/* Live stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl"
        >
          {[
            { to: 1240, suffix: "+", v: "Students trained" },
            { to: 380, suffix: "+", v: "Projects completed" },
            { to: 220, suffix: "+", v: "Internships provided" },
            { to: 96, suffix: "%", v: "Satisfaction" },
          ].map((s) => (
            <div key={s.v} className="glass rounded-2xl p-4">
              <AnimatedCounter
                to={s.to}
                suffix={s.suffix}
                className="text-2xl md:text-3xl font-display font-semibold gradient-text"
              />
              <p className="text-xs text-white/60 mt-1">{s.v}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Premium scroll indicator */}
      <motion.a
        href="#ecosystem"
        aria-label="Scroll to next section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-white/55 hover:text-white transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <span className="relative h-9 w-5 rounded-full border border-white/30 flex items-start justify-center p-1 overflow-hidden">
          <motion.span
            className="block h-1.5 w-1 rounded-full bg-gradient-to-b from-brand-blue via-brand-purple to-brand-orange"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <span className="h-6 w-px bg-gradient-to-b from-white/50 to-transparent" />
      </motion.a>
    </section>
  );
}

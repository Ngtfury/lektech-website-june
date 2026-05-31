"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function FinalCTA() {
  return (
    <section className="section py-28 md:py-40 relative">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-70" />
      <div className="container-x relative text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          11 — The Moment
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-display mt-6 text-5xl md:text-7xl lg:text-8xl leading-[1.02] max-w-4xl mx-auto"
        >
          Your future{" "}
          <span className="gradient-text">doesn't wait.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-white/65 max-w-xl mx-auto"
        >
          One decision separates watchers from builders. Make it now.
        </motion.p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <MagneticButton as={Link} href="/internship" className="btn-primary">
            Apply Now <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton as="a" href="#contact" className="btn-ghost">
            <MessageCircle className="h-4 w-4" /> Contact Us
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

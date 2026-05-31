"use client";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { Eye, Target } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="section py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="09 — About"
          title={<>We exist so <span className="gradient-text">you don't have to figure it out alone.</span></>}
        />

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {[
            {
              icon: Eye,
              label: "Vision",
              text: "A world where every curious mind has a clear, supported path from first line of code to first launch.",
              img: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1400&q=70",
            },
            {
              icon: Target,
              label: "Mission",
              text: "To build the most practical, most cinematic, most human learning + building ecosystem in tech.",
              img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1400&q=70",
            },
          ].map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative rounded-3xl glass card-border p-8 overflow-hidden"
            >
              <img
                src={b.img}
                alt=""
                loading="lazy"
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-ink-950/80 via-ink-950/70 to-ink-950/90" />
              <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-brand-purple/20 blur-3xl" />
              <div className="relative">
                <b.icon className="h-6 w-6 text-brand-cyan" />
                <p className="eyebrow mt-4">{b.label}</p>
                <p className="mt-3 font-display text-2xl md:text-3xl leading-snug">{b.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

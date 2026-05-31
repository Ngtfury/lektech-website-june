"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { GraduationCap, Code2, FlaskConical, Palette, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const pillars = [
  {
    id: "edu",
    icon: GraduationCap,
    title: "Education",
    tag: "Learn",
    color: "from-brand-blue to-brand-cyan",
    blurb: "Courses, mentorship and internships designed for real output.",
    items: ["Cyber Security", "Networking", "Cloud Computing", "MERN Stack", "Data Science", "Internship Tiers 1–3"],
  },
  {
    id: "dev",
    icon: Code2,
    title: "Development",
    tag: "Build",
    color: "from-brand-purple to-brand-pink",
    blurb: "Websites and mobile apps engineered with care and velocity.",
    items: ["Web Apps", "Mobile Apps", "APIs & Backend", "DevOps"],
  },
  {
    id: "res",
    icon: FlaskConical,
    title: "Research",
    tag: "Publish",
    color: "from-brand-cyan to-brand-blue",
    blurb: "From mini projects to IEEE-grade paper submissions.",
    items: ["Mini Projects", "Main Projects", "Paper Submission"],
  },
  {
    id: "design",
    icon: Palette,
    title: "Design",
    tag: "Brand",
    color: "from-brand-orange to-brand-pink",
    blurb: "Identities, posters and systems that make brands unforgettable.",
    items: ["Logo Design", "Posters", "Brand Systems"],
  },
];

export default function EcosystemSection() {
  const [active, setActive] = useState(null);

  return (
    <section id="ecosystem" className="section py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="03 — The Ecosystem"
          title={<>Four pillars. <span className="gradient-text">One infinite loop.</span></>}
          subtitle="Every pillar feeds the next. Learn cloud, build a SaaS, publish the paper, brand the launch."
        />

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => {
            const isActive = active === p.id;
            return (
              <motion.div
                key={p.id}
                onMouseEnter={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className={`group relative rounded-3xl glass card-border overflow-hidden p-6 md:p-7 transition-all duration-500 ${
                  isActive ? "md:row-span-2 lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br ${p.color} opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40`}
                />
                <div className="flex items-center justify-between relative">
                  <div
                    className={`h-12 w-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center shadow-[0_0_40px_-8px_rgba(168,85,247,0.6)]`}
                  >
                    <p.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="eyebrow">{p.tag}</span>
                </div>

                <h3 className="mt-6 font-display text-2xl md:text-3xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-white/65 text-sm md:text-base">{p.blurb}</p>

                <motion.ul
                  initial={false}
                  animate={{
                    height: isActive ? "auto" : 0,
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-5 space-y-2 overflow-hidden"
                >
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-white/80 text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple" />
                      {it}
                    </li>
                  ))}
                </motion.ul>

                <div className="mt-6 inline-flex items-center gap-1 text-sm text-white/70 group-hover:text-white transition">
                  Learn more <ArrowUpRight className="h-4 w-4" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Flame, Rocket, Trophy, ShieldCheck, Cloud, Code, LineChart, Network, Sparkles, Users, Briefcase, Award, Zap } from "lucide-react";
import GlowBackground from "@/components/ui/GlowBackground";
import Particles from "@/components/ui/Particles";
import MagneticButton from "@/components/ui/MagneticButton";
import ApplicationForm from "@/components/ApplicationForm";

const tiers = [
  {
    name: "Tier 1", level: "Beginner", icon: Flame, color: "from-brand-blue to-brand-cyan",
    price: "₹1,999", duration: "4 weeks",
    features: ["Foundations + guided labs", "1 mini project", "Mentor office hours", "Completion certificate", "Discord community"],
  },
  {
    name: "Tier 2", level: "Intermediate", icon: Rocket, featured: true, color: "from-brand-purple to-brand-pink",
    price: "₹4,999", duration: "8 weeks",
    features: ["Team project with real stack", "Code reviews + 1:1 mentoring", "Portfolio case study", "LOR on completion", "Mock interviews"],
  },
  {
    name: "Tier 3", level: "Advanced", icon: Trophy, color: "from-brand-orange to-brand-pink",
    price: "₹9,999", duration: "12 weeks",
    features: ["Client / research-grade project", "Paper submission support", "Deployment & DevOps", "Referral + hiring pipeline", "Stipend-eligible"],
  },
];

const comparison = [
  { feat: "Live sessions", t1: true, t2: true, t3: true },
  { feat: "Mini project", t1: true, t2: true, t3: true },
  { feat: "Team project", t1: false, t2: true, t3: true },
  { feat: "1:1 mentoring", t1: false, t2: true, t3: true },
  { feat: "LOR / Certificate", t1: "Cert", t2: "LOR", t3: "LOR + Ref" },
  { feat: "Paper submission", t1: false, t2: false, t3: true },
  { feat: "Hiring pipeline", t1: false, t2: false, t3: true },
];

const domains = [
  { icon: ShieldCheck, name: "Cyber Security", desc: "Offensive & defensive ops." },
  { icon: Cloud, name: "Cloud Computing", desc: "AWS, GCP, K8s, serverless." },
  { icon: Code, name: "MERN Stack", desc: "Full-stack SaaS builds." },
  { icon: LineChart, name: "Data Science", desc: "ML, analytics, storytelling." },
  { icon: Network, name: "Networking", desc: "From packets to production." },
];

const benefits = [
  { icon: Briefcase, title: "Real Portfolio", desc: "Not toys. Shippable case studies." },
  { icon: Users, title: "Mentor Network", desc: "Builders, engineers, researchers." },
  { icon: Award, title: "LOR & Referrals", desc: "Weight where it matters." },
  { icon: Zap, title: "Velocity Culture", desc: "Ship fast. Think deeply. Repeat." },
];

export default function InternshipPage() {
  return (
    <main className="relative">
      {/* HERO */}
      <section className="section min-h-[90svh] pt-28 md:pt-36 noise">
        <GlowBackground />
        <Particles density={60} />
        <div className="container-x relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-white/80"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-orange" />
            LekTech Internship Program
          </motion.div>
          <h1 className="h-display mt-6 text-5xl md:text-7xl lg:text-[88px] leading-[1.02] max-w-5xl">
            Stop watching.{" "}
            <span className="gradient-text">Start shipping.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-white/70 text-lg md:text-xl">
            Three tiers. Five domains. One goal: turn curious learners into
            working engineers, researchers, and designers.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton as="a" href="#apply" className="btn-primary">
              Apply Now <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton as="a" href="#tiers" className="btn-ghost">
              Compare Tiers
            </MagneticButton>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            {[
              { k: "3", v: "Tiers" },
              { k: "5", v: "Domains" },
              { k: "4–12 wks", v: "Duration" },
              { k: "LOR", v: "On completion" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-2xl p-4">
                <p className="text-2xl md:text-3xl font-display font-semibold gradient-text">{s.k}</p>
                <p className="text-xs text-white/60 mt-1">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIERS */}
      <section id="tiers" className="section py-24">
        <div className="container-x">
          <p className="eyebrow">Tiers</p>
          <h2 className="h-display mt-3 text-4xl md:text-6xl leading-tight max-w-3xl">
            Pick your level. <span className="gradient-text">Or level up.</span>
          </h2>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {tiers.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-3xl glass card-border p-7 overflow-hidden ${t.featured ? "md:-translate-y-4" : ""}`}
              >
                {t.featured && (
                  <span className="absolute top-4 right-4 text-[10px] uppercase tracking-widest rounded-full px-2 py-1 bg-gradient-to-r from-brand-blue to-brand-purple">
                    Most Popular
                  </span>
                )}
                <div className={`absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br ${t.color} opacity-20 blur-3xl`} />
                <div className="flex items-center gap-3">
                  <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center`}>
                    <t.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="eyebrow">{t.level}</p>
                    <p className="font-display text-xl">{t.name}</p>
                  </div>
                </div>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-semibold">{t.price}</span>
                  <span className="text-white/50 text-sm">/ {t.duration}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-white/80">
                      <Check className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="#apply" className={`mt-7 inline-flex w-full justify-center items-center gap-2 rounded-full px-5 py-3 font-medium transition ${t.featured ? "bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange text-white" : "border border-white/15 hover:bg-white/5"}`}>
                  Apply Now
                </a>
              </motion.div>
            ))}
          </div>

          {/* comparison table */}
          <div className="mt-16 glass card-border rounded-3xl overflow-hidden">
            <div className="grid grid-cols-4 text-sm">
              <div className="p-5 border-b border-white/10 eyebrow">Feature</div>
              <div className="p-5 border-b border-white/10 eyebrow text-center">Tier 1</div>
              <div className="p-5 border-b border-white/10 eyebrow text-center">Tier 2</div>
              <div className="p-5 border-b border-white/10 eyebrow text-center">Tier 3</div>
              {comparison.map((r, i) => (
                <Row key={r.feat} row={r} last={i === comparison.length - 1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DOMAINS */}
      <section className="section py-24">
        <div className="container-x">
          <p className="eyebrow">Domains</p>
          <h2 className="h-display mt-3 text-4xl md:text-6xl max-w-3xl leading-tight">
            Deep tracks. <span className="gradient-text">Real outcomes.</span>
          </h2>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {domains.map((d, i) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl glass card-border p-6"
              >
                <d.icon className="h-6 w-6 text-brand-purple" />
                <h3 className="mt-4 font-display text-xl">{d.name}</h3>
                <p className="mt-1 text-white/60 text-sm">{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section py-24">
        <div className="container-x">
          <p className="eyebrow">Benefits</p>
          <h2 className="h-display mt-3 text-4xl md:text-6xl max-w-3xl leading-tight">
            What you walk away <span className="gradient-text">actually owning.</span>
          </h2>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-3xl glass p-6 card-border"
              >
                <b.icon className="h-6 w-6 text-brand-cyan" />
                <h3 className="mt-4 font-display text-lg">{b.title}</h3>
                <p className="mt-1 text-white/60 text-sm">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION */}
      <section id="apply" className="section py-24">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="eyebrow">Application</p>
              <h2 className="h-display mt-3 text-4xl md:text-6xl leading-tight">
                Your <span className="gradient-text">first move.</span>
              </h2>
              <p className="mt-5 text-white/65 max-w-lg">
                A mentor will review your application and reach out within 48 hours with your tier-fit and next kickoff date.
              </p>
              <div className="mt-6 space-y-3 text-sm text-white/70">
                <div className="glass rounded-xl px-4 py-3">🚀 Monthly rolling cohorts</div>
                <div className="glass rounded-xl px-4 py-3">💬 1:1 mentor matching</div>
                <div className="glass rounded-xl px-4 py-3">🎯 Hiring partners & referrals</div>
              </div>
              <Link href="/" className="mt-8 inline-flex items-center gap-2 text-white/60 hover:text-white transition text-sm">
                ← Back to home
              </Link>
            </div>
            <ApplicationForm />
          </div>
        </div>
      </section>
    </main>
  );
}

function Row({ row, last }) {
  const cell = (v) => {
    if (v === true) return <Check className="h-4 w-4 text-brand-cyan mx-auto" />;
    if (v === false) return <span className="text-white/25">—</span>;
    return <span className="text-white/85">{v}</span>;
  };
  return (
    <>
      <div className={`p-5 text-sm ${!last ? "border-b border-white/10" : ""}`}>{row.feat}</div>
      <div className={`p-5 text-center text-sm ${!last ? "border-b border-white/10" : ""}`}>{cell(row.t1)}</div>
      <div className={`p-5 text-center text-sm ${!last ? "border-b border-white/10" : ""}`}>{cell(row.t2)}</div>
      <div className={`p-5 text-center text-sm ${!last ? "border-b border-white/10" : ""}`}>{cell(row.t3)}</div>
    </>
  );
}

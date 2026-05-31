"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Compass, RotateCcw, ShieldCheck, Cloud, Code, LineChart, Network } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { useBooking } from "@/components/booking/BookingProvider";

const interests = [
  { id: "cyber", name: "Cyber Security", icon: ShieldCheck, color: "from-red-400 to-brand-orange" },
  { id: "cloud", name: "Cloud Computing", icon: Cloud, color: "from-brand-cyan to-brand-purple" },
  { id: "mern", name: "MERN Stack", icon: Code, color: "from-brand-purple to-brand-pink" },
  { id: "data", name: "Data Science", icon: LineChart, color: "from-brand-orange to-brand-pink" },
  { id: "net", name: "Networking", icon: Network, color: "from-brand-blue to-brand-cyan" },
];

const levels = [
  { id: "beginner", label: "Beginner", desc: "Just starting out." },
  { id: "intermediate", label: "Intermediate", desc: "Built a few things." },
  { id: "advanced", label: "Advanced", desc: "Ready to ship and publish." },
];

const goals = [
  { id: "job", label: "Get a job" },
  { id: "skill", label: "Master a skill" },
  { id: "build", label: "Build a product" },
  { id: "publish", label: "Publish research" },
];

const COURSE_MAP = {
  cyber: "Cyber Security",
  cloud: "Cloud Computing",
  mern: "MERN Stack",
  data: "Data Science",
  net: "Networking",
};

function recommend({ interest, level, goal }) {
  const course = COURSE_MAP[interest];
  let tier;
  if (level === "beginner") tier = { name: "Tier 1", level: "Beginner", duration: "4 weeks", price: "₹1,999" };
  else if (level === "intermediate") tier = { name: "Tier 2", level: "Intermediate", duration: "8 weeks", price: "₹4,999" };
  else tier = { name: "Tier 3", level: "Advanced", duration: "12 weeks", price: "₹9,999" };

  // goal nudges
  if (goal === "publish" && level !== "beginner") tier = { name: "Tier 3", level: "Advanced", duration: "12 weeks", price: "₹9,999" };
  if (goal === "job" && level === "beginner") tier = { name: "Tier 2", level: "Intermediate", duration: "8 weeks", price: "₹4,999" };

  const totalWeeks = (level === "beginner" ? 12 : level === "intermediate" ? 14 : 16);
  const phases = [
    { label: "Foundations", weeks: Math.ceil(totalWeeks * 0.3) },
    { label: `${course} deep-dive`, weeks: Math.ceil(totalWeeks * 0.35) },
    { label: `${tier.name} internship`, weeks: tier.duration === "4 weeks" ? 4 : tier.duration === "8 weeks" ? 8 : 12 },
    { label: goal === "publish" ? "Paper submission" : goal === "build" ? "Launch & ship" : goal === "job" ? "Hiring sprint" : "Capstone", weeks: 2 },
  ];

  return { course, tier, totalWeeks: phases.reduce((a, p) => a + p.weeks, 0), phases };
}

export default function CareerPathBuilder() {
  const [step, setStep] = useState(0);
  const [interest, setInterest] = useState(null);
  const [level, setLevel] = useState(null);
  const [goal, setGoal] = useState(null);
  const { openBooking } = useBooking();

  const result = useMemo(() => {
    if (!interest || !level || !goal) return null;
    return recommend({ interest, level, goal });
  }, [interest, level, goal]);

  const reset = () => {
    setInterest(null);
    setLevel(null);
    setGoal(null);
    setStep(0);
  };

  const apply = () => {
    if (!result) return;
    openBooking({
      title: `Apply — ${result.tier.name} (${COURSE_MAP[interest]})`,
      subtitle: "Your personalized roadmap is ready. We'll align your kickoff dates.",
      successMessage: "Roadmap accepted. We'll be in touch within 48 hours.",
      submitLabel: "Lock my path",
      prefill: {
        tier: `${result.tier.name} — ${result.tier.level}`,
        domain: COURSE_MAP[interest],
      },
      fields: [
        { name: "name", label: "Full name", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "phone", label: "Phone", type: "tel", required: true },
        { name: "tier", label: "Tier", type: "text", readOnly: true },
        { name: "domain", label: "Domain", type: "text", readOnly: true },
        { name: "goal", label: "Primary goal", type: "select", options: goals.map((g) => g.label) },
        { name: "message", label: "Anything else?", type: "textarea", full: true },
      ],
    });
  };

  return (
    <section id="career" className="section py-28 md:py-36 relative">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-30" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Career Path Builder"
          title={<>30-second <span className="gradient-text">personalized roadmap.</span></>}
          subtitle="Pick your interest, your level, and what you're chasing. We'll generate a course + internship + timeline."
        />

        <div className="mt-12 grid lg:grid-cols-5 gap-6">
          {/* Steps panel */}
          <div className="lg:col-span-3 glass card-border rounded-3xl p-6 md:p-8 relative overflow-hidden">
            <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-brand-purple/20 blur-3xl pointer-events-none" />

            {/* Step indicator */}
            <div className="flex items-center gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-all ${
                    i <= step ? "bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange" : "bg-white/10"
                  }`}
                />
              ))}
            </div>
            <p className="eyebrow mt-4">Step {step + 1} of 3</p>

            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h3 className="font-display text-2xl md:text-3xl mt-3">Pick your interest.</h3>
                  <div className="mt-5 grid grid-cols-2 md:grid-cols-3 gap-3">
                    {interests.map((it) => {
                      const active = interest === it.id;
                      return (
                        <button
                          key={it.id}
                          onClick={() => { setInterest(it.id); setStep(1); }}
                          className={`text-left rounded-2xl p-4 border transition group ${active ? "border-white/30 bg-white/[0.06]" : "border-white/10 hover:bg-white/[0.05]"}`}
                        >
                          <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${it.color} flex items-center justify-center`}>
                            <it.icon className="h-4 w-4 text-white" />
                          </div>
                          <p className="font-display text-base mt-3">{it.name}</p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h3 className="font-display text-2xl md:text-3xl mt-3">What's your level?</h3>
                  <div className="mt-5 grid md:grid-cols-3 gap-3">
                    {levels.map((l) => {
                      const active = level === l.id;
                      return (
                        <button
                          key={l.id}
                          onClick={() => { setLevel(l.id); setStep(2); }}
                          className={`text-left rounded-2xl p-4 border transition ${active ? "border-white/30 bg-white/[0.06]" : "border-white/10 hover:bg-white/[0.05]"}`}
                        >
                          <p className="font-display text-lg">{l.label}</p>
                          <p className="text-xs text-white/55 mt-1">{l.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                  <button onClick={() => setStep(0)} className="text-xs text-white/45 hover:text-white mt-5 transition">← back</button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h3 className="font-display text-2xl md:text-3xl mt-3">What's the goal?</h3>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {goals.map((g) => {
                      const active = goal === g.id;
                      return (
                        <button
                          key={g.id}
                          onClick={() => setGoal(g.id)}
                          className={`text-left rounded-2xl p-4 border transition ${active ? "border-white/30 bg-white/[0.06]" : "border-white/10 hover:bg-white/[0.05]"}`}
                        >
                          <p className="font-display text-base">{g.label}</p>
                        </button>
                      );
                    })}
                  </div>
                  <button onClick={() => setStep(1)} className="text-xs text-white/45 hover:text-white mt-5 transition">← back</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Result panel */}
          <div className="lg:col-span-2 glass card-border rounded-3xl p-6 md:p-8 relative overflow-hidden min-h-[360px] flex flex-col">
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-brand-orange/20 blur-3xl pointer-events-none" />
            <div className="flex items-center gap-2 relative">
              <Compass className="h-5 w-5 text-brand-cyan" />
              <p className="eyebrow">Your roadmap</p>
            </div>

            {!result ? (
              <div className="mt-6 flex-1 grid place-content-center text-center text-white/55 text-sm">
                <p>Answer the questions →<br/>your roadmap appears here.</p>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex-1 flex flex-col">
                <h3 className="font-display text-2xl">{result.course}</h3>
                <p className="text-white/65 text-sm mt-1">+ {result.tier.name} ({result.tier.level}) · {result.tier.duration}</p>

                <div className="mt-5 space-y-2">
                  {result.phases.map((p, i) => (
                    <div key={p.label} className="glass rounded-xl p-3 flex items-center gap-3">
                      <span className="h-7 w-7 rounded-full bg-gradient-to-br from-brand-blue via-brand-purple to-brand-orange flex items-center justify-center text-xs font-display">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">{p.label}</p>
                      </div>
                      <span className="text-xs text-white/50">{p.weeks}w</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-white/45 mt-4">Total: ~{result.totalWeeks} weeks · {result.tier.price}</p>

                <div className="mt-5 flex items-center gap-2">
                  <button onClick={apply} className="btn-primary text-sm py-2.5">
                    Lock my path <ArrowRight className="h-4 w-4" />
                  </button>
                  <button onClick={reset} className="btn-ghost text-sm py-2.5">
                    <RotateCcw className="h-4 w-4" /> Reset
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

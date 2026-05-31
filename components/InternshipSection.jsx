"use client";
import { motion } from "framer-motion";
import { Check, Flame, Rocket, Trophy, ShieldCheck, Cloud, Code, LineChart, Network } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ApplicationForm from "@/components/ApplicationForm";
import BackgroundVideo from "@/components/ui/BackgroundVideo";
import { useBooking } from "@/components/booking/BookingProvider";

const tiers = [
  {
    name: "Tier 1",
    level: "Beginner",
    icon: Flame,
    color: "from-brand-blue to-brand-cyan",
    price: "₹1,999",
    duration: "4 weeks",
    features: [
      "Foundations + guided labs",
      "1 mini project",
      "Mentor office hours",
      "Completion certificate",
    ],
    benefits: ["Discord community access", "Curated learning path", "Resume review"],
  },
  {
    name: "Tier 2",
    level: "Intermediate",
    icon: Rocket,
    featured: true,
    color: "from-brand-purple to-brand-pink",
    price: "₹4,999",
    duration: "8 weeks",
    features: [
      "Team project with real stack",
      "Code reviews + 1:1 mentoring",
      "Portfolio-ready case study",
      "LOR on completion",
    ],
    benefits: ["Mock interview rounds", "Real client exposure", "Linkedin & portfolio polish"],
  },
  {
    name: "Tier 3",
    level: "Advanced",
    icon: Trophy,
    color: "from-brand-orange to-brand-pink",
    price: "₹9,999",
    duration: "12 weeks",
    features: [
      "Client / research-grade project",
      "Paper submission support",
      "Deployment & DevOps",
      "Referral + hiring pipeline",
    ],
    benefits: ["Stipend-eligible", "Hiring partner referrals", "IEEE-grade paper support"],
  },
];

const domains = [
  { icon: ShieldCheck, name: "Cyber Security" },
  { icon: Cloud, name: "Cloud Computing" },
  { icon: Code, name: "MERN Stack" },
  { icon: LineChart, name: "Data Science" },
  { icon: Network, name: "Networking" },
];

export default function InternshipSection() {
  const { openDetails, openBooking, selectedDomain, setSelectedDomain } = useBooking();
  const domainNames = domains.map((d) => d.name);

  const applyForTier = (tier) =>
    openBooking({
      title: `Apply to ${tier.name} — ${tier.level}`,
      subtitle: "A mentor will reach out within 48 hours with kickoff dates.",
      successMessage: `Application received for ${tier.name}.`,
      submitLabel: "Apply Now",
      prefill: {
        tier: `${tier.name} — ${tier.level}`,
        domain: selectedDomain || domainNames[0],
      },
      fields: [
        { name: "name", label: "Full name", type: "text", required: true, placeholder: "Your full name" },
        { name: "email", label: "Email", type: "email", required: true, placeholder: "you@email.com" },
        { name: "phone", label: "Phone", type: "tel", required: true, placeholder: "+91 00000 00000" },
        { name: "tier", label: "Tier", type: "text", readOnly: true },
        { name: "domain", label: "Domain", type: "select", options: domainNames, required: true },
        { name: "message", label: "Message", type: "textarea", placeholder: "Tell us what you want to build.", full: true },
      ],
    });

  const showTierDetails = (tier) =>
    openDetails({
      eyebrow: `${tier.level} · Internship`,
      title: tier.name,
      description: `${tier.duration} of mentor-led, project-based work designed for ${tier.level.toLowerCase()} builders.`,
      meta: [
        { label: "Duration", value: tier.duration },
        { label: "Level", value: tier.level },
        { label: "Format", value: "Remote + live" },
      ],
      topics: tier.features,
      benefits: tier.benefits,
      price: tier.price,
      priceSuffix: tier.duration,
      ctaLabel: "Apply Now",
      onCta: () => applyForTier(tier),
    });

  return (
    <section id="internship" className="section py-28 md:py-40 relative">
      <BackgroundVideo
        src="https://videos.pexels.com/video-files/853874/853874-hd_1280_720_25fps.mp4"
        poster="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=70"
        overlay="linear-gradient(180deg, rgba(5,6,10,0.85), rgba(5,6,10,0.92) 50%, rgba(5,6,10,0.97))"
      />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-40" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="05 — Internship Program"
          title={<>Build real things. <span className="gradient-text">Get hired for it.</span></>}
          subtitle="Three tiers engineered for every stage of your career. Pick your level. We handle the rest."
        />

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              onClick={() => showTierDetails(t)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && showTierDetails(t)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className={`cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-purple/50 relative rounded-3xl glass card-border p-7 overflow-hidden ${
                t.featured ? "md:-translate-y-4 ring-1 ring-white/10" : ""
              }`}
            >
              {t.featured && (
                <span className="absolute top-4 right-4 text-[10px] uppercase tracking-widest rounded-full px-2 py-1 bg-gradient-to-r from-brand-blue to-brand-purple text-white">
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

              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); applyForTier(t); }}
                className={`mt-7 inline-flex w-full justify-center items-center gap-2 rounded-full px-5 py-3 font-medium transition ${
                  t.featured
                    ? "bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange text-white shadow-[0_0_40px_-10px_rgba(168,85,247,0.6)] hover:shadow-[0_0_60px_-5px_rgba(168,85,247,0.9)]"
                    : "border border-white/15 hover:bg-white/5"
                }`}
              >
                Apply Now
              </button>
            </motion.div>
          ))}
        </div>

        {/* Domains */}
        <div className="mt-20">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <p className="eyebrow">Available domains — click to select</p>
            {selectedDomain && (
              <button onClick={() => setSelectedDomain(null)} className="text-xs text-white/50 hover:text-white transition">
                Clear selection
              </button>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-3">
            {domains.map((d, i) => {
              const active = selectedDomain === d.name;
              return (
                <motion.button
                  type="button"
                  key={d.name}
                  onClick={() => setSelectedDomain(active ? null : d.name)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  aria-pressed={active}
                  className={`relative rounded-2xl px-4 py-4 flex items-center gap-3 transition focus:outline-none focus:ring-2 focus:ring-brand-purple/50 ${
                    active
                      ? "bg-gradient-to-br from-brand-blue/30 via-brand-purple/30 to-brand-orange/30 border border-white/20 shadow-[0_0_30px_-10px_rgba(168,85,247,0.7)]"
                      : "glass hover:bg-white/10"
                  }`}
                >
                  <d.icon className={`h-5 w-5 ${active ? "text-white" : "text-brand-purple"}`} />
                  <span className="text-sm">{d.name}</span>
                  {active && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-brand-cyan animate-pulseGlow" />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Application form */}
        <div id="apply" className="mt-20 grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="eyebrow">Application</p>
            <h3 className="h-display mt-3 text-3xl md:text-5xl leading-tight">
              Ready to stop watching <span className="gradient-text">and start shipping?</span>
            </h3>
            <p className="mt-4 text-white/65">
              Fill out the form. A mentor will reach out within 48 hours with next steps, your tier-fit, and kickoff dates.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <div className="glass rounded-xl px-4 py-3">
                <p className="eyebrow">Cohort</p>
                <p className="mt-1">Monthly rolling</p>
              </div>
              <div className="glass rounded-xl px-4 py-3">
                <p className="eyebrow">Format</p>
                <p className="mt-1">Remote + live sessions</p>
              </div>
              <div className="glass rounded-xl px-4 py-3">
                <p className="eyebrow">Outcome</p>
                <p className="mt-1">Portfolio · LOR · Referrals</p>
              </div>
            </div>
          </div>

          <ApplicationForm />
        </div>
      </div>
    </section>
  );
}

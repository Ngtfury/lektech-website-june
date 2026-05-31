"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Network, Cloud, Code, LineChart, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { useBooking } from "@/components/booking/BookingProvider";

const courses = [
  {
    icon: ShieldCheck, title: "Cyber Security", desc: "Offensive & defensive, labs-first.",
    color: "from-red-400 to-brand-orange",
    level: "Beginner → Advanced", duration: "12 weeks", price: "₹12,999",
    topics: ["Threat modeling", "Network security", "Pen-testing labs", "OWASP Top 10", "Incident response", "Cloud security"],
    longDesc: "A labs-first program covering offensive and defensive security. Build real CTF muscle, write reports, and walk away with portfolio-ready engagements.",
  },
  {
    icon: Network, title: "Networking", desc: "From packets to production.",
    color: "from-brand-blue to-brand-cyan",
    level: "Beginner → Intermediate", duration: "10 weeks", price: "₹9,999",
    topics: ["OSI deep dive", "Routing & switching", "VPN & firewalls", "Wireshark labs", "Cloud networking", "SDN basics"],
    longDesc: "Master the protocols and tools that move every byte on the internet. Hands-on labs with real network captures, simulators, and cloud VPCs.",
  },
  {
    icon: Cloud, title: "Cloud Computing", desc: "AWS, GCP, Docker, K8s.",
    color: "from-brand-cyan to-brand-purple",
    level: "Intermediate", duration: "12 weeks", price: "₹14,999",
    topics: ["AWS core services", "GCP fundamentals", "Docker & Compose", "Kubernetes", "CI/CD pipelines", "IaC with Terraform"],
    longDesc: "Go from VMs to multi-region orchestration. Ship a real production-grade architecture by week 8.",
  },
  {
    icon: Code, title: "MERN Stack", desc: "Ship full-stack products.",
    color: "from-brand-purple to-brand-pink",
    level: "Beginner → Advanced", duration: "14 weeks", price: "₹13,999",
    topics: ["React + Next.js", "Node + Express", "MongoDB & Mongoose", "Auth & sessions", "REST + WebSockets", "Deployment"],
    longDesc: "Build, deploy, and iterate on three full-stack apps. End-to-end engineering with modern best practices.",
  },
  {
    icon: LineChart, title: "Data Science", desc: "ML, analytics, storytelling.",
    color: "from-brand-orange to-brand-pink",
    level: "Beginner → Intermediate", duration: "12 weeks", price: "₹13,999",
    topics: ["Python + Pandas", "Statistics", "ML models", "Visualization", "SQL deep dive", "Capstone project"],
    longDesc: "Turn raw data into clear stories. Build models, visualize insights, and present results like a senior analyst.",
  },
];

const stages = ["Learn", "Build", "Intern", "Launch"];

export default function EducationSection() {
  const { openDetails, openBooking } = useBooking();

  const enrollFor = (course) =>
    openBooking({
      title: `Enroll in ${course.title}`,
      subtitle: "Reserve your seat. A mentor will reach out within 48 hours.",
      successMessage: `Enrollment received for ${course.title}.`,
      submitLabel: "Enroll Now",
      prefill: { course: course.title },
      fields: [
        { name: "name", label: "Full name", type: "text", required: true, placeholder: "Your full name" },
        { name: "email", label: "Email", type: "email", required: true, placeholder: "you@email.com" },
        { name: "phone", label: "Phone", type: "tel", required: true, placeholder: "+91 00000 00000" },
        { name: "course", label: "Course", type: "text", readOnly: true, full: true },
      ],
    });

  const showDetails = (course) =>
    openDetails({
      eyebrow: "Course",
      title: course.title,
      description: course.longDesc,
      meta: [
        { label: "Duration", value: course.duration },
        { label: "Level", value: course.level },
        { label: "Format", value: "Cohort + mentor" },
      ],
      topics: course.topics,
      price: course.price,
      priceSuffix: "cohort",
      ctaLabel: "Enroll Now",
      onCta: () => enrollFor(course),
    });

  return (
    <section id="education" className="section py-28 md:py-36 relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1920&q=70)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage:
            "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
        }}
      />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="04 — Education"
          title={<>A transformation, not a <span className="gradient-text">tutorial.</span></>}
          subtitle="Every learner walks four stages. You don't just finish — you graduate into a builder."
        />

        {/* journey bar */}
        <div className="mt-10 relative">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div className="grid grid-cols-4 gap-4 mt-6">
            {stages.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col items-start"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple animate-pulseGlow" />
                  <span className="eyebrow">Stage {i + 1}</span>
                </div>
                <p className="font-display text-xl md:text-2xl mt-2">{s}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((c, i) => (
            <motion.button
              type="button"
              key={c.title}
              onClick={() => showDetails(c)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="text-left relative rounded-3xl glass card-border p-6 group overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-purple/50"
            >
              <div className={`absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br ${c.color} opacity-20 blur-3xl group-hover:opacity-40 transition`} />
              <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center`}>
                <c.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{c.title}</h3>
              <p className="mt-1 text-white/60 text-sm">{c.desc}</p>
              <div className="mt-5 flex items-center gap-2 text-sm">
                <span
                  onClick={(e) => { e.stopPropagation(); showDetails(c); }}
                  className="glass rounded-full px-3 py-1.5 text-xs hover:bg-white/10 transition"
                >
                  View Details
                </span>
                <span
                  onClick={(e) => { e.stopPropagation(); enrollFor(c); }}
                  className="rounded-full px-3 py-1.5 text-xs bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange text-white shadow-[0_0_30px_-10px_rgba(168,85,247,0.6)] hover:shadow-[0_0_40px_-5px_rgba(168,85,247,0.9)] transition"
                >
                  Enroll Now
                </span>
                <ArrowRight className="h-4 w-4 text-white/60 ml-auto" />
              </div>
            </motion.button>
          ))}

          {/* Internship highlight card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative rounded-3xl p-6 overflow-hidden md:col-span-2 lg:col-span-1 bg-gradient-to-br from-brand-blue/30 via-brand-purple/30 to-brand-orange/30 border border-white/10"
          >
            <div className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm" />
            <div className="relative">
              <span className="eyebrow text-white/80">Flagship</span>
              <h3 className="mt-2 font-display text-2xl font-semibold">
                The LekTech Internship
              </h3>
              <p className="mt-2 text-white/75 text-sm">
                3 tiers. Real projects. Real clients. Real portfolios.
              </p>
              <Link href="/internship" className="btn-primary mt-5 text-sm py-2.5">
                Explore Internship <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

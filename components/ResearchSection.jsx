"use client";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { FlaskConical, Layers, FileText, ArrowRight } from "lucide-react";
import { useBooking } from "@/components/booking/BookingProvider";

const steps = [
  {
    icon: FlaskConical,
    title: "Mini Projects",
    desc: "Scope small. Ship fast. Build intuition and a habit of execution.",
    tag: "Weeks 1–4",
    timeline: "2–4 weeks",
    suitableFor: "Beginners, students starting out, side-quest learners.",
    includes: [
      "Scoped problem statement",
      "1 mentor check-in/week",
      "GitHub repo + README",
      "Demo video",
      "Completion certificate",
    ],
  },
  {
    icon: Layers,
    title: "Main Projects",
    desc: "Tackle a real, ambitious problem. Architect, collaborate, deploy.",
    tag: "Weeks 5–10",
    timeline: "6–10 weeks",
    suitableFor: "Final-year students, intermediate builders, capstones.",
    includes: [
      "Architecture & design doc",
      "Weekly mentor reviews",
      "Production deployment",
      "Portfolio case study",
      "LOR on completion",
    ],
  },
  {
    icon: FileText,
    title: "Paper Submission",
    desc: "Document, cite, submit. Conferences, journals, IEEE-grade.",
    tag: "Weeks 11–12",
    timeline: "4–8 weeks",
    suitableFor: "Researchers, postgrads, publication-bound builders.",
    includes: [
      "Literature review",
      "LaTeX paper drafting",
      "Plagiarism + grammar pass",
      "Journal/conference selection",
      "Submission + revision support",
    ],
  },
];

const domains = ["Cyber Security", "Cloud Computing", "MERN Stack", "Data Science", "Networking", "AI / ML", "IoT", "Other"];

export default function ResearchSection() {
  const { openDetails, openBooking } = useBooking();

  const requestFor = (step) =>
    openBooking({
      title: `Request a ${step.title.replace(/s$/, "")} project`,
      subtitle: "Share your idea — we'll match a mentor and timeline within 48 hours.",
      successMessage: `Project request received — ${step.title}.`,
      submitLabel: "Get Project",
      prefill: { projectType: step.title },
      fields: [
        { name: "name", label: "Full name", type: "text", required: true, placeholder: "Your full name" },
        { name: "email", label: "Email", type: "email", required: true, placeholder: "you@email.com" },
        { name: "projectType", label: "Project type", type: "text", readOnly: true },
        { name: "domain", label: "Domain", type: "select", options: domains, required: true },
        { name: "requirements", label: "Requirements / idea", type: "textarea", required: true, placeholder: "What do you want to build / publish? Any references or constraints?", full: true },
      ],
    });

  const showStepDetails = (step) =>
    openDetails({
      eyebrow: step.tag,
      title: step.title,
      description: step.desc,
      meta: [
        { label: "Timeline", value: step.timeline },
        { label: "Format", value: "Mentor-led" },
        { label: "Output", value: "Portfolio + cert" },
      ],
      topics: step.includes,
      benefits: [step.suitableFor],
      ctaLabel: "Get Project",
      onCta: () => requestFor(step),
    });

  return (
    <section id="research" className="section py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="07 — Research"
          title={<>From first experiment to <span className="gradient-text">published paper.</span></>}
          subtitle="A structured progression that turns curiosity into credibility."
        />

        <div className="mt-16 relative">
          <div className="absolute left-0 right-0 top-12 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent hidden md:block" />
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-blue via-brand-purple to-brand-orange flex items-center justify-center font-display">
                    {i + 1}
                  </div>
                  <span className="eyebrow">{s.tag}</span>
                </div>
                <motion.div
                  onClick={() => showStepDetails(s)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && showStepDetails(s)}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.99 }}
                  className="cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-purple/50 mt-5 rounded-3xl glass card-border p-6"
                >
                  <s.icon className="h-6 w-6 text-brand-cyan" />
                  <h3 className="mt-4 font-display text-2xl">{s.title}</h3>
                  <p className="mt-2 text-white/65 text-sm">{s.desc}</p>
                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); requestFor(s); }}
                      className="text-xs rounded-full px-3 py-1.5 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange text-white shadow-[0_0_30px_-10px_rgba(168,85,247,0.6)] hover:shadow-[0_0_40px_-5px_rgba(168,85,247,0.9)] transition"
                    >
                      Get Project
                    </button>
                    <span className="text-xs glass rounded-full px-3 py-1.5 hover:bg-white/10 transition">View Details</span>
                    <ArrowRight className="h-4 w-4 text-white/60 ml-auto" />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

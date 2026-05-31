"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

const NAMES = ["Aanya", "Rohit", "Mehul", "Karthik", "Sara", "Devansh", "Priya", "Ishaan", "Vikram", "Anjali", "Tanvi", "Aditya", "Riya", "Kabir"];
const CITIES = ["Bengaluru", "Hyderabad", "Mumbai", "Delhi", "Pune", "Chennai", "Kolkata", "Jaipur"];
const EVENTS = [
  (n) => `${n} just enrolled in MERN Internship`,
  (n) => `${n} applied to Tier 2 — Cyber Security`,
  (n) => `${n} bought the Cloud Starter Kit`,
  (n) => `${n} requested a Web Development project`,
  (n) => `${n} booked a Logo design slot`,
  (n) => `${n} started Data Science cohort`,
  (n) => `${n} got a referral via Tier 3`,
  (n) => `${n} submitted a research paper draft`,
];

function nextEvent() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const city = CITIES[Math.floor(Math.random() * CITIES.length)];
  const builder = EVENTS[Math.floor(Math.random() * EVENTS.length)];
  return {
    id: `${Date.now()}-${Math.random()}`,
    text: builder(name),
    city,
    when: "just now",
  };
}

export default function ActivityFeed() {
  const [event, setEvent] = useState(null);

  useEffect(() => {
    setEvent(nextEvent());
    const t = setInterval(() => setEvent(nextEvent()), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="fixed left-4 bottom-4 z-40 max-w-[280px] hidden md:block pointer-events-none">
      <AnimatePresence mode="wait">
        {event && (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="glass-strong card-border rounded-2xl px-4 py-3 flex items-start gap-3 shadow-[0_20px_60px_-20px_rgba(168,85,247,0.5)]"
          >
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-blue via-brand-purple to-brand-orange flex items-center justify-center shrink-0">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div className="text-xs leading-snug">
              <p className="text-white/90">{event.text}</p>
              <p className="text-white/40 mt-0.5">{event.city} · {event.when}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
